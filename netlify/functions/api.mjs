import serverless from 'serverless-http';

let appHandler;

export const handler = async (event, context) => {
  const required = ['JWT_SECRET', 'SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY', 'FIREBASE_PROJECT_ID', 'FIREBASE_CLIENT_EMAIL', 'FIREBASE_PRIVATE_KEY'];
  const missing = required.filter(name => !process.env[name]);
  if (missing.length) {
    console.error('[api] Missing backend configuration:', missing.join(', '));
    return {
      statusCode: 503,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      body: JSON.stringify({ code: 'BACKEND_NOT_CONFIGURED', error: 'The service is being set up. Please call +91 86880 74469 for assistance.' }),
    };
  }

  try {
    appHandler ||= import('../../server/app.js').then(({ default: app }) => serverless(app));
    const routePrefix = '/.netlify/functions/api';
    const normalizePath = path => path?.startsWith(routePrefix) ? '/api' + path.slice(routePrefix.length) : path;
    const request = { ...event, path: normalizePath(event.path), rawPath: normalizePath(event.rawPath) };
    return await (await appHandler)(request, context);
  } catch (error) {
    appHandler = undefined;
    console.error('[api] Initialization or request failure:', error.message);
    return { statusCode: 503, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ error: 'Service temporarily unavailable. Please try again shortly.' }) };
  }
};
