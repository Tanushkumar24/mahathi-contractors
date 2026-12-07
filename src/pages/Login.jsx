import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Eye, EyeOff, HardHat, Loader2, Mail, ShieldCheck, UserPlus } from 'lucide-react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '@/firebase';
import { useAuth } from '@/lib/AuthContext';
import AuthLayout from '@/components/AuthLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const friendlyError = error => ({
  'auth/invalid-credential': 'The email or password is incorrect. Please try again.',
  'auth/user-not-found': 'The email or password is incorrect. Please try again.',
  'auth/wrong-password': 'The email or password is incorrect. Please try again.',
  'auth/email-already-in-use': 'This email already has an account. Sign in or reset your password.',
  'auth/weak-password': 'Choose a stronger password with at least 8 characters.',
  'auth/too-many-requests': 'Please wait a little before trying again.',
  'auth/network-request-failed': 'Check your internet connection and try again.',
  'auth/popup-closed-by-user': 'Google sign-in was closed. You can try again.',
  'auth/popup-blocked': 'Allow the sign-in popup, or use your email and password.',
  'auth/unauthorized-domain': 'Sign-in is still being configured for this website. Please book as a guest or contact us.',
}[error.code] || error.message || 'Something went wrong. Please try again.');

function PasswordField({ id, label, value, onChange, isNew = false }) {
  const [visible, setVisible] = useState(false);
  return <div className="space-y-2"><Label htmlFor={id}>{label}</Label><div className="auth-password-field"><Input id={id} type={visible ? 'text' : 'password'} autoComplete={isNew ? 'new-password' : 'current-password'} minLength={isNew ? 8 : undefined} placeholder={isNew ? 'At least 8 characters' : 'Enter your password'} value={value} onChange={onChange} required /><button type="button" aria-label={(visible ? 'Hide ' : 'Show ') + label.toLowerCase()} aria-pressed={visible} onClick={() => setVisible(current => !current)}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></div>;
}

export default function Login() {
  const navigate = useNavigate();
  const { loginWithEmail, loginWithGoogle, createAccount, resendVerification, finishVerification } = useAuth();
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [verificationEmail, setVerificationEmail] = useState('');
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '', mobileNumber: '' });
  const update = (key, value) => {
    setError('');
    setNotice('');
    setForm(current => ({ ...current, [key]: key === 'mobileNumber' ? value.replace(/\D/g, '').slice(0, 10) : value }));
  };
  const changeMode = next => { setMode(next); setError(''); setNotice(''); };
  const finish = user => navigate(user?.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
  const showVerification = () => {
    setVerificationEmail(form.email.trim());
    setForm(current => ({ ...current, password: '', confirmPassword: '' }));
    setMode('verify');
  };
  const signIn = async event => {
    event.preventDefault();
    setError('');
    setLoading('login');
    try { finish(await loginWithEmail(form.email, form.password)); }
    catch (failure) {
      if (failure.code === 'EMAIL_NOT_VERIFIED') showVerification();
      else setError(friendlyError(failure));
    } finally { setLoading(''); }
  };
  const signInGoogle = async () => {
    setError('');
    setLoading('google');
    try { finish(await loginWithGoogle()); }
    catch (failure) { setError(friendlyError(failure)); }
    finally { setLoading(''); }
  };
  const register = async event => {
    event.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) return setError('Your passwords do not match.');
    if (form.mobileNumber.length !== 10) return setError('Enter a 10-digit Indian mobile number.');
    setLoading('create');
    try {
      await createAccount({ fullName: form.fullName.trim(), email: form.email, password: form.password, mobileNumber: '+91' + form.mobileNumber });
      showVerification();
      setNotice('A verification link is on its way. Check your inbox and spam folder.');
    } catch (failure) {
      if (failure.code === 'VERIFICATION_EMAIL_NOT_SENT') {
        showVerification();
        setError('Your account was created, but the email could not be sent. Use Resend verification link below.');
      } else setError(friendlyError(failure));
    } finally { setLoading(''); }
  };
  const resetPassword = async event => {
    event.preventDefault();
    setError('');
    setLoading('reset');
    try {
      await sendPasswordResetEmail(auth, form.email.trim());
      setNotice('If an account exists for this email, a reset link is on its way. Check your inbox and spam folder.');
    } catch (failure) { setError(friendlyError(failure)); }
    finally { setLoading(''); }
  };
  const verify = async () => {
    setError('');
    setLoading('verify');
    try { finish(await finishVerification()); }
    catch (failure) { setError(friendlyError(failure)); }
    finally { setLoading(''); }
  };
  const resend = async () => {
    setError('');
    setLoading('resend');
    try {
      const result = await resendVerification();
      setNotice(result.alreadyVerified ? 'Your email is verified. Choose Continue to finish signing in.' : 'A fresh verification link has been sent. Check your inbox and spam folder.');
    } catch (failure) { setError(friendlyError(failure)); }
    finally { setLoading(''); }
  };

  const title = { login: 'Welcome back.', create: 'Make yourself at home.', verify: 'Check your inbox.', reset: 'A fresh start.' }[mode];
  const subtitle = { login: 'Your projects, bookings, and next steps. All in one place.', create: 'Create an account to keep your projects and bookings together.', verify: 'Open the verification link in your email, then return here.', reset: 'We’ll send a password reset link to your email.' }[mode];
  const busy = Boolean(loading);
  return <AuthLayout icon={HardHat} title={title} subtitle={subtitle} footer={<Link to="/book" className="auth-guest-link">Just planning a visit? Book as a guest <ArrowRight size={14} /></Link>}>
    {(mode === 'login' || mode === 'create') && <div className="auth-mode-tabs" role="group" aria-label="Account options"><button type="button" aria-pressed={mode === 'login'} disabled={busy} onClick={() => changeMode('login')}>Sign in</button><button type="button" aria-pressed={mode === 'create'} disabled={busy} onClick={() => changeMode('create')}>Create account</button></div>}
    {error && <div role="alert" className="auth-error">{error}</div>}
    {notice && <div role="status" className="auth-notice">{notice}</div>}
    {mode === 'login' && <>
      <form onSubmit={signIn} className="space-y-4" aria-busy={busy}>
        <div className="space-y-2"><Label htmlFor="email">Email address</Label><Input id="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" placeholder="you@example.com" value={form.email} onChange={event => update('email', event.target.value)} required /></div>
        <PasswordField id="password" label="Password" value={form.password} onChange={event => update('password', event.target.value)} />
        <button type="button" disabled={busy} className="auth-forgot" onClick={() => changeMode('reset')}>Forgot password?</button>
        <Button type="submit" disabled={busy} className="w-full h-12 font-semibold">{loading === 'login' ? <Loader2 className="animate-spin" /> : <ArrowRight />}Sign in</Button>
      </form>
      <div className="my-6 flex items-center gap-3"><span className="h-px flex-1 bg-border" /><span className="text-xs text-muted-foreground">or continue with</span><span className="h-px flex-1 bg-border" /></div>
      <Button type="button" onClick={signInGoogle} disabled={busy} className="w-full h-12 bg-white text-slate-950 hover:bg-white/90 font-semibold">{loading === 'google' ? <Loader2 className="animate-spin" /> : <Mail />}Continue with Google</Button>
    </>}
    {mode === 'create' && <form onSubmit={register} className="space-y-4" aria-busy={busy}>
      <div className="space-y-2"><Label htmlFor="fullName">Full name</Label><Input id="fullName" autoComplete="name" placeholder="Your full name" value={form.fullName} onChange={event => update('fullName', event.target.value)} required /></div>
      <div className="space-y-2"><Label htmlFor="createEmail">Email address</Label><Input id="createEmail" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" placeholder="you@example.com" value={form.email} onChange={event => update('email', event.target.value)} required /></div>
      <div className="space-y-2"><Label htmlFor="mobileNumber">Mobile number</Label><div className="auth-phone-field"><span>+91</span><Input id="mobileNumber" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} pattern="[0-9]{10}" placeholder="10-digit mobile number" value={form.mobileNumber} onChange={event => update('mobileNumber', event.target.value)} required /></div></div>
      <PasswordField id="createPassword" label="Password" isNew value={form.password} onChange={event => update('password', event.target.value)} />
      <PasswordField id="confirmPassword" label="Confirm password" isNew value={form.confirmPassword} onChange={event => update('confirmPassword', event.target.value)} />
      <p className="auth-form-hint">We’ll email you a link to verify your account.</p>
      <Button type="submit" disabled={busy} className="w-full h-12 font-semibold">{loading === 'create' ? <Loader2 className="animate-spin" /> : <UserPlus />}Create account</Button>
    </form>}
    {mode === 'reset' && <form onSubmit={resetPassword} className="space-y-5" aria-busy={busy}>
      <div className="space-y-2"><Label htmlFor="resetEmail">Email address</Label><Input id="resetEmail" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" placeholder="you@example.com" value={form.email} onChange={event => update('email', event.target.value)} required /></div>
      <Button type="submit" disabled={busy} className="w-full h-12">{loading === 'reset' ? <Loader2 className="animate-spin" /> : <Mail />}Send reset link</Button>
      <Button type="button" variant="ghost" disabled={busy} onClick={() => changeMode('login')} className="w-full h-11"><ArrowLeft />Back to sign in</Button>
    </form>}
    {mode === 'verify' && <div className="auth-verification">
      <span className="auth-verification-icon"><Mail size={28} /></span><p>Verification email</p><strong>{verificationEmail}</strong><p>Once you’ve opened the link in your email, continue below. If you need to sign in on another device, use the same email and password.</p>
      <Button type="button" onClick={verify} disabled={busy} className="w-full h-12">{loading === 'verify' ? <Loader2 className="animate-spin" /> : <ShieldCheck />}I’ve verified — continue</Button>
      <Button type="button" variant="outline" onClick={resend} disabled={busy} className="w-full h-12">{loading === 'resend' ? <Loader2 className="animate-spin" /> : <Mail />}Resend verification link</Button>
      <Button type="button" variant="ghost" onClick={() => changeMode('login')} disabled={busy} className="w-full h-11"><ArrowLeft />Back to sign in</Button>
    </div>}
  </AuthLayout>;
}
