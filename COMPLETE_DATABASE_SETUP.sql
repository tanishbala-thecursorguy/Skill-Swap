-- Complete Supabase Database Setup Script
-- Run this script in your Supabase SQL Editor to fix all database issues

-- ==============================================
-- 1. CREATE USERS TABLE WITH ALL SOCIAL LINKS
-- ==============================================

-- Create users table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.users (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    full_name TEXT,
    username TEXT UNIQUE,
    bio TEXT,
    location TEXT,
    company TEXT,
    position TEXT,
    experience INTEGER DEFAULT 0,
    skills_to_teach TEXT[] DEFAULT '{}',
    skills_to_learn TEXT[] DEFAULT '{}',
    skill_swap_count INTEGER DEFAULT 0,
    rating DECIMAL(3,2) DEFAULT 0.00,
    review_count INTEGER DEFAULT 0,
    github_url TEXT,
    linkedin_url TEXT,
    portfolio_url TEXT,
    instagram_url TEXT,
    tiktok_url TEXT,
    youtube_url TEXT,
    custom_link1_url TEXT,
    custom_link2_url TEXT,
    achievements TEXT[] DEFAULT '{}',
    avatar_url TEXT,
    workplaces JSONB DEFAULT '[]',
    username_changed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Create policies for users table
CREATE POLICY IF NOT EXISTS "Users can view all profiles" ON public.users FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Users can insert their own profile" ON public.users FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY IF NOT EXISTS "Users can update their own profile" ON public.users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY IF NOT EXISTS "Users can delete their own profile" ON public.users FOR DELETE USING (auth.uid() = id);

-- ==============================================
-- 2. CREATE STORAGE BUCKETS
-- ==============================================

-- Create avatars storage bucket
INSERT INTO storage.buckets (id, name, public) 
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

-- Create posts storage bucket
INSERT INTO storage.buckets (id, name, public) 
VALUES ('posts', 'posts', true)
ON CONFLICT (id) DO NOTHING;

-- ==============================================
-- 3. CREATE STORAGE POLICIES
-- ==============================================

-- Avatar storage policies
CREATE POLICY IF NOT EXISTS "Avatar images are publicly accessible" ON storage.objects FOR SELECT USING (bucket_id = 'avatars');
CREATE POLICY IF NOT EXISTS "Users can upload their own avatar" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY IF NOT EXISTS "Users can update their own avatar" ON storage.objects FOR UPDATE USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY IF NOT EXISTS "Users can delete their own avatar" ON storage.objects FOR DELETE USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Post storage policies
CREATE POLICY IF NOT EXISTS "Post images are publicly accessible" ON storage.objects FOR SELECT USING (bucket_id = 'posts');
CREATE POLICY IF NOT EXISTS "Users can upload post images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'posts' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY IF NOT EXISTS "Users can update their own post images" ON storage.objects FOR UPDATE USING (bucket_id = 'posts' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY IF NOT EXISTS "Users can delete their own post images" ON storage.objects FOR DELETE USING (bucket_id = 'posts' AND auth.uid()::text = (storage.foldername(name))[1]);

-- ==============================================
-- 4. CREATE POSTS TABLE
-- ==============================================

CREATE TABLE IF NOT EXISTS public.posts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    content TEXT NOT NULL,
    post_type TEXT DEFAULT 'general' CHECK (post_type IN ('general', 'teaching', 'question', 'achievement', 'event')),
    images TEXT[] DEFAULT '{}',
    video_url TEXT,
    skills TEXT[] DEFAULT '{}',
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for posts
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;

-- Posts policies
CREATE POLICY IF NOT EXISTS "Posts are publicly readable" ON public.posts FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Users can create posts" ON public.posts FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY IF NOT EXISTS "Users can update their own posts" ON public.posts FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY IF NOT EXISTS "Users can delete their own posts" ON public.posts FOR DELETE USING (auth.uid() = user_id);

-- ==============================================
-- 5. CREATE POST LIKES TABLE
-- ==============================================

CREATE TABLE IF NOT EXISTS public.post_likes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    post_id UUID REFERENCES public.posts(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(post_id, user_id)
);

-- Enable RLS for post_likes
ALTER TABLE public.post_likes ENABLE ROW LEVEL SECURITY;

-- Post likes policies
CREATE POLICY IF NOT EXISTS "Post likes are publicly readable" ON public.post_likes FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Users can like posts" ON public.post_likes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY IF NOT EXISTS "Users can unlike their own likes" ON public.post_likes FOR DELETE USING (auth.uid() = user_id);

-- ==============================================
-- 6. CREATE COMMENTS TABLE
-- ==============================================

CREATE TABLE IF NOT EXISTS public.comments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    post_id UUID REFERENCES public.posts(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for comments
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

-- Comments policies
CREATE POLICY IF NOT EXISTS "Comments are publicly readable" ON public.comments FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Users can create comments" ON public.comments FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY IF NOT EXISTS "Users can update their own comments" ON public.comments FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY IF NOT EXISTS "Users can delete their own comments" ON public.comments FOR DELETE USING (auth.uid() = user_id);

-- ==============================================
-- 7. CREATE SKILL SWAP REQUESTS TABLE
-- ==============================================

CREATE TABLE IF NOT EXISTS public.skill_swap_requests (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    requester_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    target_user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
    skills_to_teach TEXT[] DEFAULT '{}',
    skills_to_learn TEXT[] DEFAULT '{}',
    message TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for skill_swap_requests
ALTER TABLE public.skill_swap_requests ENABLE ROW LEVEL SECURITY;

-- Skill swap requests policies
CREATE POLICY IF NOT EXISTS "Users can view requests they sent or received" ON public.skill_swap_requests FOR SELECT USING (auth.uid() = requester_id OR auth.uid() = target_user_id);
CREATE POLICY IF NOT EXISTS "Users can create skill swap requests" ON public.skill_swap_requests FOR INSERT WITH CHECK (auth.uid() = requester_id);
CREATE POLICY IF NOT EXISTS "Users can update requests they received" ON public.skill_swap_requests FOR UPDATE USING (auth.uid() = target_user_id);

-- ==============================================
-- 8. CREATE CONNECTIONS TABLE
-- ==============================================

CREATE TABLE IF NOT EXISTS public.connections (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user1_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    user2_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    skill_swap_request_id UUID REFERENCES public.skill_swap_requests(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user1_id, user2_id)
);

-- Enable RLS for connections
ALTER TABLE public.connections ENABLE ROW LEVEL SECURITY;

-- Connections policies
CREATE POLICY IF NOT EXISTS "Users can view their connections" ON public.connections FOR SELECT USING (auth.uid() = user1_id OR auth.uid() = user2_id);
CREATE POLICY IF NOT EXISTS "Users can create connections" ON public.connections FOR INSERT WITH CHECK (auth.uid() = user1_id OR auth.uid() = user2_id);

-- ==============================================
-- 9. CREATE TEAMS TABLE
-- ==============================================

CREATE TABLE IF NOT EXISTS public.teams (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    mentor_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    members TEXT[] DEFAULT '{}',
    skills TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for teams
ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;

-- Teams policies
CREATE POLICY IF NOT EXISTS "Teams are publicly readable" ON public.teams FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Users can create teams" ON public.teams FOR INSERT WITH CHECK (auth.uid() = mentor_id);
CREATE POLICY IF NOT EXISTS "Users can update teams they mentor" ON public.teams FOR UPDATE USING (auth.uid() = mentor_id);
CREATE POLICY IF NOT EXISTS "Users can delete teams they mentor" ON public.teams FOR DELETE USING (auth.uid() = mentor_id);

-- ==============================================
-- 10. CREATE EVENTS TABLE
-- ==============================================

CREATE TABLE IF NOT EXISTS public.events (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    event_date TIMESTAMP WITH TIME ZONE NOT NULL,
    location TEXT,
    organizer_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    attendees TEXT[] DEFAULT '{}',
    skills TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for events
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

-- Events policies
CREATE POLICY IF NOT EXISTS "Events are publicly readable" ON public.events FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Users can create events" ON public.events FOR INSERT WITH CHECK (auth.uid() = organizer_id);
CREATE POLICY IF NOT EXISTS "Users can update events they organize" ON public.events FOR UPDATE USING (auth.uid() = organizer_id);
CREATE POLICY IF NOT EXISTS "Users can delete events they organize" ON public.events FOR DELETE USING (auth.uid() = organizer_id);

-- ==============================================
-- 11. CREATE NOTIFICATIONS TABLE
-- ==============================================

CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('message', 'message_request', 'new_post', 'skill_swap_request', 'event_reminder')),
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    data JSONB DEFAULT '{}',
    read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for notifications
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Notifications policies
CREATE POLICY IF NOT EXISTS "Users can view their own notifications" ON public.notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY IF NOT EXISTS "Users can update their own notifications" ON public.notifications FOR UPDATE USING (auth.uid() = user_id);

-- ==============================================
-- 12. ENABLE REAL-TIME FOR ALL TABLES
-- ==============================================

-- Enable real-time for all tables
ALTER PUBLICATION supabase_realtime ADD TABLE public.users;
ALTER PUBLICATION supabase_realtime ADD TABLE public.posts;
ALTER PUBLICATION supabase_realtime ADD TABLE public.teams;
ALTER PUBLICATION supabase_realtime ADD TABLE public.events;
ALTER PUBLICATION supabase_realtime ADD TABLE public.skill_swap_requests;
ALTER PUBLICATION supabase_realtime ADD TABLE public.connections;
ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;

-- ==============================================
-- 13. CREATE HELPER FUNCTIONS
-- ==============================================

-- Function to update post counts
CREATE OR REPLACE FUNCTION public.update_post_counts()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' OR TG_OP = 'DELETE' THEN
        IF TG_TABLE_NAME = 'post_likes' THEN
            UPDATE public.posts 
            SET likes_count = (
                SELECT COUNT(*) 
                FROM public.post_likes 
                WHERE post_id = COALESCE(NEW.post_id, OLD.post_id)
            )
            WHERE id = COALESCE(NEW.post_id, OLD.post_id);
        ELSIF TG_TABLE_NAME = 'comments' THEN
            UPDATE public.posts 
            SET comments_count = (
                SELECT COUNT(*) 
                FROM public.comments 
                WHERE post_id = COALESCE(NEW.post_id, OLD.post_id)
            )
            WHERE id = COALESCE(NEW.post_id, OLD.post_id);
        END IF;
    END IF;
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Create triggers for post counts
DROP TRIGGER IF EXISTS update_post_likes_count ON public.post_likes;
CREATE TRIGGER update_post_likes_count
    AFTER INSERT OR DELETE ON public.post_likes
    FOR EACH ROW EXECUTE FUNCTION public.update_post_counts();

DROP TRIGGER IF EXISTS update_post_comments_count ON public.comments;
CREATE TRIGGER update_post_comments_count
    AFTER INSERT OR DELETE ON public.comments
    FOR EACH ROW EXECUTE FUNCTION public.update_post_counts();

-- ==============================================
-- SUCCESS MESSAGE
-- ==============================================

-- This script has successfully created all required tables and policies!
-- Your Skill-Swap app should now work properly.
