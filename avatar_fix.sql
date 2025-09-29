-- Quick fix for avatar functionality
-- Run this in your Supabase SQL Editor if you're still having issues

-- Ensure avatar_url column exists (safe to run multiple times)
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS avatar_url TEXT;

-- Ensure RLS is enabled
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Refresh policies to ensure they work with avatar_url
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile"
  ON public.profiles
  FOR UPDATE
  USING (auth.uid() = user_id);

-- Test query to check if the structure is correct
-- (This will show you the table structure - you can run this to verify)
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_name = 'profiles' 
AND table_schema = 'public'
ORDER BY ordinal_position;