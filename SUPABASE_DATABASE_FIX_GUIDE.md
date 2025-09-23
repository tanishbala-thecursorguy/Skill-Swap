# 🔧 Supabase Database Fix Guide

## 🚨 **Issue:** "Users table does not exist" Error

### **📋 Quick Fix Steps:**

1. **Go to your Supabase Dashboard**
   - Open [supabase.com](https://supabase.com)
   - Sign in to your account
   - Select your project: `mdujcqjpaeszotahmpcb`

2. **Open SQL Editor**
   - Click on "SQL Editor" in the left sidebar
   - Click "New Query"

3. **Run the Complete Database Setup Script**
   - Copy the entire contents of `COMPLETE_DATABASE_SETUP.sql`
   - Paste it into the SQL Editor
   - Click "Run" to execute the script

4. **Verify Setup**
   - Go to "Table Editor" in the left sidebar
   - You should see these tables:
     - `users` ✅
     - `posts` ✅
     - `post_likes` ✅
     - `comments` ✅
     - `skill_swap_requests` ✅
     - `connections` ✅
     - `teams` ✅
     - `events` ✅
     - `notifications` ✅

5. **Check Storage Buckets**
   - Go to "Storage" in the left sidebar
   - You should see these buckets:
     - `avatars` ✅
     - `posts` ✅

### **🎯 What the Script Does:**

✅ **Creates Users Table** with all social links:
- `github_url`, `linkedin_url`, `portfolio_url`
- `instagram_url`, `tiktok_url`, `youtube_url`
- `custom_link1_url`, `custom_link2_url`
- All other profile fields

✅ **Creates All Required Tables:**
- Posts, likes, comments
- Skill swap requests, connections
- Teams, events, notifications

✅ **Sets Up Storage Buckets:**
- `avatars` for profile pictures
- `posts` for post images/videos

✅ **Configures Security:**
- Row Level Security (RLS) policies
- Storage policies for file uploads

✅ **Enables Real-time:**
- All tables support real-time updates

### **🔧 Alternative: Use the Debug Buttons**

If you prefer to use the app's built-in debug buttons:

1. **Open Profile Edit Modal**
   - Go to your profile
   - Click "Edit Profile"

2. **Use Debug Buttons** (in the modal footer):
   - Click "Test DB" - should show "Database connection successful"
   - Click "Test Table" - should show "Users table exists"
   - If table doesn't exist, click "Create Table"
   - Click "Create Buckets" to create storage buckets

### **🚀 After Setup:**

Once the database is set up:

1. **Profile editing will work** ✅
2. **Social links will save** ✅
3. **Posts will work** ✅
4. **All features will function** ✅

### **🔄 Authentication Fix:**

I've also fixed the authentication flow so that:
- Users won't go through onboarding again after logout/login
- Their profile data persists across sessions
- Social links and all data remain intact

### **📝 Files Updated:**

- `COMPLETE_DATABASE_SETUP.sql` - Complete database setup script
- `src/App.tsx` - Fixed logout to preserve user data

---

**The database setup script will fix all the issues you're experiencing!** 🎉
