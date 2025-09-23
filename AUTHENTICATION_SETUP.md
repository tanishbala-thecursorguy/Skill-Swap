# Skill-Swap Authentication Setup

## Supabase Database Setup

To complete the authentication setup, you need to run the SQL commands in your Supabase project:

### 1. Access Supabase Dashboard
- Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
- Select your project: `mdujcqjpaeszotahmpcb`

### 2. Run SQL Commands
- Navigate to the SQL Editor in your Supabase dashboard
- Copy and paste the contents of `supabase-setup.sql` 
- Execute the SQL commands

### 3. Configure OAuth Providers

#### GitHub OAuth Setup:
1. Go to GitHub Settings > Developer settings > OAuth Apps
2. Create a new OAuth App with:
   - Authorization callback URL: `https://mdujcqjpaeszotahmpcb.supabase.co/auth/v1/callback`
3. Copy Client ID and Client Secret to Supabase Auth settings

#### Google OAuth Setup:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create OAuth 2.0 credentials
3. Add authorized redirect URI: `https://mdujcqjpaeszotahmpcb.supabase.co/auth/v1/callback`
4. Copy Client ID and Client Secret to Supabase Auth settings

### 4. Features Implemented

✅ **Email Authentication**
- Sign up with email and password
- Sign in with email and password
- Email verification (if enabled in Supabase)

✅ **GitHub OAuth**
- One-click GitHub login
- Automatic profile data sync
- Proper GitHub logo integration

✅ **Google OAuth**
- One-click Google login
- Automatic profile data sync
- Proper Google logo integration

✅ **Complete Onboarding Flow**
- **Step 1**: Username and Full Name
- **Step 2**: Company/Organization and Position/Title
- **Step 3**: Bio and Profile Picture (with skip option)
- **Step 4**: Enhanced Skills Selection with search functionality
  - **300+ Skills** across all categories (Music, Art, Tech, AI, Business, etc.)
  - **Search/Type functionality** with autocomplete suggestions
  - **Custom skills** - add any skill not in the list
  - **Up to 15 skills** to teach and learn each
- All data automatically saved to Supabase

✅ **User Management**
- Automatic user profile creation
- Session persistence
- Secure logout functionality
- Profile data validation and storage

✅ **UI Enhancements**
- Loading states during authentication
- Toast notifications for success/error messages
- Proper error handling
- Disabled states during loading
- Progress bar for onboarding steps

### 5. Database Schema

The `users` table includes:
- Basic profile information (username, full_name, bio, location)
- Professional details (company, position, experience)
- Skills management (skills_to_teach, skills_to_learn arrays)
- Social links (github_url, linkedin_url, portfolio_url)
- Statistics (skill_swap_count, rating, review_count)
- Achievements array and timestamps
- Profile picture storage (avatar_url)

**Storage Bucket**: `avatars` bucket for profile pictures with proper security policies.

All authentication data is automatically synced with Supabase Auth, and user profiles are created automatically upon signup. The onboarding flow ensures all required profile information is collected before users can access the main app.

### 6. User Flow

1. **Authentication**: Users sign up/in via email, GitHub, or Google
2. **Onboarding**: New users must complete 4-step profile setup
3. **Profile Creation**: All data saved to Supabase with proper validation
4. **Main App Access**: Only after completing onboarding
5. **Session Management**: Automatic login/logout with persistent sessions
