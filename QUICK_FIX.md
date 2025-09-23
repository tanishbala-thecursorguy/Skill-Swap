# 🚨 URGENT: Fix "Failed to create post" Error

## 🎯 The Problem
Your app says "Failed to create post" because the Supabase database tables don't exist yet.

## ⚡ QUICK FIX (2 minutes):

### 1. Go to Supabase Dashboard
- **Open**: https://supabase.com/dashboard
- **Sign in** with your account
- **Click**: `mdujcqjpaeszotahmpcb` project

### 2. Open SQL Editor
- **Click**: "SQL Editor" in left sidebar
- **Click**: "New Query"

### 3. Run Database Setup
- **Open**: `MINIMAL_FIX.sql` file in your project
- **Copy ALL text** from the file
- **Paste** into SQL Editor
- **Click**: "Run" button

### 4. Test
- **Go back** to your app (localhost:3000)
- **Click**: "Test DB" button in Create Post modal
- **Should show**: "✅ Database ready!"

## 🎉 That's It!

After running the script, posting will work perfectly!

## 🆘 Need Help?

1. **Click "Test DB"** button in your app
2. **Open browser console** (F12)
3. **Look for error messages** - they will tell you exactly what's wrong

**This is a one-time setup. After this, everything works permanently!**
