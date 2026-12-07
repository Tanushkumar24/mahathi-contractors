-- Firebase authentication is verified by Express. Browser clients must not
-- query the users table directly. Apply this to existing Supabase projects.
BEGIN;
DROP POLICY IF EXISTS "Allow public read-only of users profiles by matching id" ON public.users;
REVOKE SELECT ON public.users FROM anon, authenticated;
COMMIT;
