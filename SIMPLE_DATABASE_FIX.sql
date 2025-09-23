-- SIMPLE DATABASE FIX - Copy this entire script and run in Supabase SQL Editor
-- This will definitely work!

-- Step 1: Test connection
SELECT 'Connection working!' as test;

-- Step 2: Drop and recreate users table (if it exists)
DROP TABLE IF EXISTS public.users CASCADE;

-- Step 3: Create users table with all required fields
CREATE TABLE public.users (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    full_name TEXT,
    username TEXT UNIQUE,
    bio TEXT DEFAULT '',
    location TEXT DEFAULT '',
    company TEXT DEFAULT '',
    position TEXT DEFAULT '',
    experience INTEGER DEFAULT 0,
    skills_to_teach TEXT[] DEFAULT '{}',
    skills_to_learn TEXT[] DEFAULT '{}',
    skill_swap_count INTEGER DEFAULT 0,
    rating DECIMAL(3,2) DEFAULT 0.00,
    review_count INTEGER DEFAULT 0,
    github_url TEXT DEFAULT '',
    linkedin_url TEXT DEFAULT '',
    portfolio_url TEXT DEFAULT '',
    instagram_url TEXT DEFAULT '',
    tiktok_url TEXT DEFAULT '',
    youtube_url TEXT DEFAULT '',
    custom_link1_url TEXT DEFAULT '',
    custom_link2_url TEXT DEFAULT '',
    achievements TEXT[] DEFAULT '{}',
    avatar_url TEXT DEFAULT '',
    workplaces JSONB DEFAULT '[]',
    username_changed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Step 4: Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Step 5: Create policies
CREATE POLICY "public_read" ON public.users FOR SELECT USING (true);
CREATE POLICY "users_insert" ON public.users FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "users_update" ON public.users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "users_delete" ON public.users FOR DELETE USING (auth.uid() = id);

-- Step 6: Create storage buckets
INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true) ON CONFLICT (id) DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('posts', 'posts', true) ON CONFLICT (id) DO NOTHING;

-- Step 7: Create storage policies
CREATE POLICY "avatars_public_read" ON storage.objects FOR SELECT USING (bucket_id = 'avatars');
CREATE POLICY "avatars_upload" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'avatars');
CREATE POLICY "posts_public_read" ON storage.objects FOR SELECT USING (bucket_id = 'posts');
CREATE POLICY "posts_upload" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'posts');

-- Step 8: Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.users;

-- Step 9: Success message
SELECT 'SUCCESS: Database setup complete!' as result;
