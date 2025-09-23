import { supabase } from '../supabaseClient';

export const createUsersTable = async () => {
  try {
    console.log('Creating users table...');
    
    // First, check if the table exists
    const { data: tables, error: tablesError } = await supabase
      .from('information_schema.tables')
      .select('table_name')
      .eq('table_schema', 'public')
      .eq('table_name', 'users');
    
    if (tablesError) {
      console.error('Error checking tables:', tablesError);
      return { success: false, error: `Error checking tables: ${tablesError.message}` };
    }
    
    if (tables && tables.length > 0) {
      console.log('Users table already exists');
      return { success: true, data: { message: 'Users table already exists' } };
    }
    
    // Create the users table using a simple approach
    const { data, error } = await supabase.rpc('create_users_table');
    
    if (error) {
      console.error('Error creating users table:', error);
      return { success: false, error: `Error creating users table: ${error.message}` };
    }
    
    console.log('Users table created successfully:', data);
    return { success: true, data };
    
  } catch (error) {
    console.error('Users table creation error:', error);
    return { success: false, error: `Users table creation error: ${error.message}` };
  }
};

// Alternative approach - try to insert a test record to see if table exists
export const testUsersTable = async () => {
  try {
    console.log('Testing users table...');
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return { success: false, error: 'No user logged in' };
    }
    
    // Try to select from users table
    const { data, error } = await supabase
      .from('users')
      .select('id')
      .eq('id', user.id)
      .limit(1);
    
    if (error) {
      console.error('Users table test error:', error);
      return { success: false, error: `Users table error: ${error.message}` };
    }
    
    console.log('Users table test successful:', data);
    return { success: true, data };
    
  } catch (error) {
    console.error('Users table test error:', error);
    return { success: false, error: `Users table test error: ${error.message}` };
  }
};
