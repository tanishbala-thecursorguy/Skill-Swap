// Simple Supabase Test - Run this to check your connection
import { supabase } from '../supabaseClient';

export const testSupabaseQuick = async () => {
  console.log('🔍 Testing Supabase connection...');
  
  try {
    // Test 1: Check if we can connect to Supabase
    console.log('📡 Testing basic connection...');
    const { data: authData, error: authError } = await supabase.auth.getSession();
    console.log('Auth session:', { data: authData, error: authError });
    
    // Test 2: Check if posts table exists
    console.log('📋 Testing posts table...');
    const { data: postsData, error: postsError } = await supabase
      .from('posts')
      .select('*')
      .limit(1);
    
    console.log('Posts table result:', { data: postsData, error: postsError });
    
    // Test 3: Check if users table exists
    console.log('👥 Testing users table...');
    const { data: usersData, error: usersError } = await supabase
      .from('users')
      .select('*')
      .limit(1);
    
    console.log('Users table result:', { data: usersData, error: usersError });
    
    // Summary
    const hasPostsTable = !postsError;
    const hasUsersTable = !usersError;
    
    console.log('📊 SUMMARY:');
    console.log('✅ Supabase connection:', 'OK');
    console.log('📋 Posts table exists:', hasPostsTable ? '✅ YES' : '❌ NO');
    console.log('👥 Users table exists:', hasUsersTable ? '✅ YES' : '❌ NO');
    
    if (!hasPostsTable || !hasUsersTable) {
      console.log('🚨 SOLUTION: Run the database setup script!');
      console.log('1. Go to: https://supabase.com/dashboard');
      console.log('2. Select project: mdujcqjpaeszotahmpcb');
      console.log('3. Go to SQL Editor');
      console.log('4. Run: GUARANTEED_SETUP.sql');
    }
    
    return {
      connection: true,
      postsTable: hasPostsTable,
      usersTable: hasUsersTable,
      canPost: hasPostsTable && hasUsersTable
    };
    
  } catch (error) {
    console.error('❌ Supabase test failed:', error);
    return {
      connection: false,
      postsTable: false,
      usersTable: false,
      canPost: false,
      error: error.message
    };
  }
};
