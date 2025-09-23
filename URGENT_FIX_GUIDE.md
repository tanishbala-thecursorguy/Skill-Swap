# 🚀 URGENT: Fix Supabase Posting Issue

## 🚨 The Problem
Posting is failing because the Supabase database tables don't exist yet.

## ⚡ QUICK FIX (2 minutes)

### Step 1: Go to Supabase Dashboard
1. Open: **https://supabase.com/dashboard**
2. Sign in to your account
3. Click on your project: **`mdujcqjpaeszotahmpcb`**

### Step 2: Open SQL Editor
1. In the left sidebar, click **"SQL Editor"**
2. Click **"New Query"**

### Step 3: Run the Minimal Setup Script
1. Copy the **ENTIRE** contents of `MINIMAL_SETUP.sql`
2. Paste it into the SQL Editor
3. Click **"Run"** button (or press Ctrl+Enter)
4. Wait for it to complete

### Step 4: Test the Connection
1. Go back to your app (localhost:3000)
2. Try to create a post
3. Click the **"Test DB"** button in the Create Post modal
4. Check the browser console (F12) for results

## 🔍 Debugging Steps

### If posting still fails:
1. **Click "Test DB" button** in the Create Post modal
2. **Open browser console** (F12 → Console tab)
3. **Look for error messages** - they will tell us exactly what's wrong

### Common Issues:
- **"Could not find the table"** = Tables don't exist (run MINIMAL_SETUP.sql)
- **"Permission denied"** = Wrong Supabase account/project
- **"Invalid API key"** = Supabase credentials are wrong

## 📋 What the Script Does

The `MINIMAL_SETUP.sql` script creates:
- ✅ **users table** - For user profiles
- ✅ **posts table** - For posts (this is what's missing!)
- ✅ **Storage buckets** - For images/videos
- ✅ **Security policies** - So everything works properly
- ✅ **Real-time updates** - So posts appear immediately

## 🎯 Expected Result

After running the script:
- ✅ **Posting will work** - No more "Failed to create post" errors
- ✅ **Posts visible to all users** - Real-time updates
- ✅ **Profile editing works** - Permanent storage
- ✅ **Test DB button shows success** - All tables exist

## 🆘 If Still Not Working

1. **Check Supabase project URL**: Should be `https://mdujcqjpaeszotahmpcb.supabase.co`
2. **Check API key**: Should start with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
3. **Run the script again**: Sometimes it needs to be run twice
4. **Check console errors**: They will tell us exactly what's wrong

## 🎉 Success!

Once the script runs successfully, your Skill-Swap app will be fully functional with permanent database storage and real-time updates!
