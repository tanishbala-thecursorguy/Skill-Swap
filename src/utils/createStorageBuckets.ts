import { supabase } from '../supabaseClient';

export const createStorageBuckets = async () => {
  try {
    console.log('Creating storage buckets...');
    
    // Create avatars bucket
    const { data: avatarsBucket, error: avatarsError } = await supabase.storage.createBucket('avatars', {
      public: true,
      allowedMimeTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
      fileSizeLimit: 5242880 // 5MB
    });
    
    if (avatarsError && avatarsError.message !== 'Bucket already exists') {
      console.error('Error creating avatars bucket:', avatarsError);
      return { success: false, error: `Avatars bucket error: ${avatarsError.message}` };
    }
    
    console.log('Avatars bucket created or already exists:', avatarsBucket);
    
    // Create posts bucket
    const { data: postsBucket, error: postsError } = await supabase.storage.createBucket('posts', {
      public: true,
      allowedMimeTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'video/mp4', 'video/webm'],
      fileSizeLimit: 52428800 // 50MB
    });
    
    if (postsError && postsError.message !== 'Bucket already exists') {
      console.error('Error creating posts bucket:', postsError);
      return { success: false, error: `Posts bucket error: ${postsError.message}` };
    }
    
    console.log('Posts bucket created or already exists:', postsBucket);
    
    return { success: true, data: { avatarsBucket, postsBucket } };
    
  } catch (error) {
    console.error('Storage bucket creation error:', error);
    return { success: false, error: `Storage bucket creation error: ${error.message}` };
  }
};
