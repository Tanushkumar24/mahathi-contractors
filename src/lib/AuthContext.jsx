import React, { createContext, useState, useContext, useEffect } from 'react';
import { createUserWithEmailAndPassword, GoogleAuthProvider, sendEmailVerification, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../firebase';
import api from './api';

const AuthContext = createContext();
const pendingProfileKey = 'mbc_pending_profile';
const verificationError = () => Object.assign(new Error('Open the verification link in your email, then return here to continue.'), { code: 'EMAIL_NOT_VERIFIED' });
function readPendingProfile(email) {
  try {
    const profile = JSON.parse(sessionStorage.getItem(pendingProfileKey) || '{}');
    return profile.email === email ? profile : {};
  } catch {
    return {};
  }
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    // Remove credentials saved by the previous signup implementation.
    Object.keys(localStorage).filter(key => key.startsWith('mbc_pending_signup_')).forEach(key => localStorage.removeItem(key));
    checkAppState();
  }, []);

  const checkAppState = async () => {
    const token = localStorage.getItem('mbc_jwt_token');
    if (!token) {
      setIsLoadingAuth(false);
      setAuthChecked(true);
      return;
    }
    try {
      const response = await api.get('/api/auth/me');
      setUser(response.data);
      setIsAuthenticated(true);
      localStorage.setItem('mbc_user_session', JSON.stringify(response.data));
      setAuthError(null);
    } catch {
      localStorage.removeItem('mbc_jwt_token');
      localStorage.removeItem('mbc_user_session');
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setIsLoadingAuth(false);
      setAuthChecked(true);
    }
  };

  const completeFirebaseLogin = async (firebaseUser, profile = {}) => {
    if (!firebaseUser.emailVerified) throw verificationError();
    try {
      const firebaseToken = await firebaseUser.getIdToken(true);
      const { data } = await api.post('/api/auth/firebase-login', { firebaseToken, profile });
      if (!data.token || !data.user) throw new Error('The sign-in response was incomplete. Please try again.');
      localStorage.setItem('mbc_jwt_token', data.token);
      localStorage.setItem('mbc_user_session', JSON.stringify(data.user));
      sessionStorage.removeItem(pendingProfileKey);
      setUser(data.user);
      setIsAuthenticated(true);
      setAuthChecked(true);
      setAuthError(null);
      return data.user;
    } catch (error) {
      if (!error.response) throw error;
      throw Object.assign(new Error(error.response.data?.error || 'Could not finish signing in. Please try again.'), { code: error.response.data?.code });
    }
  };

  const loginWithEmail = async (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const result = await signInWithEmailAndPassword(auth, normalizedEmail, password);
    return completeFirebaseLogin(result.user, readPendingProfile(normalizedEmail));
  };

  const loginWithGoogle = async () => {
    const result = await signInWithPopup(auth, new GoogleAuthProvider());
    return completeFirebaseLogin(result.user, readPendingProfile(result.user.email));
  };

  const createAccount = async ({ fullName, email, password, mobileNumber }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const result = await createUserWithEmailAndPassword(auth, normalizedEmail, password);
    await updateProfile(result.user, { displayName: fullName });
    // Only non-credential profile fields survive a refresh in this tab.
    sessionStorage.setItem(pendingProfileKey, JSON.stringify({ name: fullName, email: normalizedEmail, mobileNumber }));
    try {
      await sendEmailVerification(result.user);
    } catch (error) {
      throw Object.assign(error, { code: 'VERIFICATION_EMAIL_NOT_SENT' });
    }
    return { email: normalizedEmail };
  };

  const resendVerification = async () => {
    if (!auth.currentUser) throw new Error('Sign in with your email and password to request another verification link.');
    await auth.currentUser.reload();
    if (auth.currentUser.emailVerified) return { alreadyVerified: true };
    await sendEmailVerification(auth.currentUser);
    return { sent: true };
  };

  const finishVerification = async () => {
    if (!auth.currentUser) throw new Error('Please sign in again to finish email verification.');
    await auth.currentUser.reload();
    if (!auth.currentUser.emailVerified) throw verificationError();
    return completeFirebaseLogin(auth.currentUser, readPendingProfile(auth.currentUser.email));
  };

  const logout = async () => {
    try { await api.post('/api/auth/logout'); } catch { /* Clear the local session even if the API is temporarily unavailable. */ }
    localStorage.removeItem('mbc_jwt_token');
    localStorage.removeItem('mbc_user_session');
    sessionStorage.removeItem(pendingProfileKey);
    await signOut(auth).catch(() => {});
    setUser(null);
    setIsAuthenticated(false);
    setAuthChecked(true);
    window.location.href = '/login';
  };

  return <AuthContext.Provider value={{ user, isAuthenticated, isLoadingAuth, authChecked, authError, isLoadingPublicSettings: false, loginWithEmail, loginWithGoogle, createAccount, resendVerification, finishVerification, logout, checkAppState, checkUserAuth: checkAppState, navigateToLogin: () => { window.location.href = '/login'; } }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
