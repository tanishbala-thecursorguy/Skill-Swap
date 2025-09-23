// Database Test Utility
import { supabase } from '../supabaseClient';

export const testSupabaseConnection = async () => {
  try {
    console.log('Testing Supabase connection...');
    
    // Test 1: Check if posts table exists
    const { data: postsTest, error: postsError } = await supabase
      .from('posts')
      .select('*')
      .limit(1);
    
    console.log('Posts table test:', { data: postsTest, error: postsError });
    
    // Test 2: Check if users table exists
    const { data: usersTest, error: usersError } = await supabase
      .from('users')
      .select('*')
      .limit(1);
    
    console.log('Users table test:', { data: usersTest, error: usersError });
    
    return {
      connection: true,
      postsTable: !postsError,
      usersTable: !usersError,
      errors: { posts: postsError, users: usersError }
    };
  } catch (error) {
    console.error('Supabase test failed:', error);
    return { connection: false, postsTable: false, usersTable: false, errors: { general: error } };
  }
};
