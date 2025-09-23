# 🚨 URGENT: Manual Database Setup Required

## **Current Error:** 
"Users table creation failed: Error checking tables: Could not find the table 'public.information_schema.tables' in the schema cache"

This indicates a database connection or permissions issue. Let's fix this manually.

## **🔧 Manual Fix Steps:**

### **Step 1: Go to Supabase Dashboard**
1. Open [supabase.com](https://supabase.com)
2. Sign in to your account
3. Select your project: `mdujcqjpaeszotahmpcb`

### **Step 2: Open SQL Editor**
1. Click "SQL Editor" in the left sidebar
2. Click "New Query"

### **Step 3: Run This Simple Script First**
Copy and paste this **simple script** to test the connection:

```sql
-- Test connection and create basic users table
SELECT 'Database connection working!' as status;

-- Create users table with minimal fields first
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

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Create basic policies
CREATE POLICY IF NOT EXISTS "Users can view all profiles" ON public.users FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Users can insert their own profile" ON public.users FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY IF NOT EXISTS "Users can update their own profile" ON public.users FOR UPDATE USING (auth.uid() = id);

-- Create storage buckets
INSERT INTO storage.buckets (id, name, public) 
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public) 
VALUES ('posts', 'posts', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage policies
CREATE POLICY IF NOT EXISTS "Avatar images are publicly accessible" ON storage.objects FOR SELECT USING (bucket_id = 'avatars');
CREATE POLICY IF NOT EXISTS "Users can upload their own avatar" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY IF NOT EXISTS "Post images are publicly accessible" ON storage.objects FOR SELECT USING (bucket_id = 'posts');
CREATE POLICY IF NOT EXISTS "Users can upload post images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'posts' AND auth.uid()::text = (storage.foldername(name))[1]);

SELECT 'Setup complete!' as result;
```

### **Step 4: Click "Run"**
- Execute the script
- You should see "Database connection working!" and "Setup complete!" messages

### **Step 5: Verify Tables Created**
1. Go to "Table Editor" in the left sidebar
2. You should see the `users` table
3. Go to "Storage" in the left sidebar  
4. You should see `avatars` and `posts` buckets

### **Step 6: Test the App**
1. Go back to your app
2. Try editing your profile again
3. The "Save Changes" should work now

## **🔍 If Still Having Issues:**

### **Check Project Settings:**
1. Go to "Settings" → "Database" in Supabase
2. Make sure your project is active
3. Check if there are any connection issues

### **Alternative: Use Supabase CLI**
If the web interface isn't working, you can use the Supabase CLI:

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref mdujcqjpaeszotahmpcb

# Run the SQL script
supabase db reset
```

## **📞 Need Help?**
If you're still having issues, please share:
1. Any error messages from the Supabase SQL Editor
2. Whether you can see the `users` table in Table Editor
3. Whether the storage buckets are created

---

**This manual approach should definitely work!** 🚀
