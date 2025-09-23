// Posts Service - Handles all post-related operations
import { supabase } from '../../supabaseClient';

export interface Post {
  id: string;
  user_id: string;
  content: string;
  post_type: 'general' | 'teaching' | 'question' | 'achievement' | 'event';
  images: string[];
  video_url?: string;
  skills: string[];
  likes_count: number;
  comments_count: number;
  created_at: string;
  updated_at: string;
  user?: {
    id: string;
    full_name: string;
    username: string;
    avatar_url: string;
  };
}

export interface CreatePostData {
  content: string;
  post_type: 'general' | 'teaching' | 'question' | 'achievement' | 'event';
  images?: string[];
  video_url?: string;
  skills?: string[];
}

class PostsService {
  // Create a new post
  async createPost(userId: string, postData: CreatePostData): Promise<Post> {
    try {
      console.log('Creating post with data:', postData);
      
      const { data, error } = await supabase
        .from('posts')
        .insert({
          user_id: userId,
          content: postData.content,
          post_type: postData.post_type,
          images: postData.images || [],
          video_url: postData.video_url || null,
          skills: postData.skills || []
        })
        .select(`
          *,
          users:user_id (
            id,
            full_name,
            username,
            avatar_url
          )
        `)
        .single();

      if (error) {
        console.error('Supabase error creating post:', error);
        throw new Error(`Failed to create post: ${error.message}`);
      }

      console.log('Post created successfully:', data);
      return data;
    } catch (error) {
      console.error('Error in createPost:', error);
      throw error;
    }
  }

  // Get all posts
  async getAllPosts(limit: number = 20): Promise<Post[]> {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select(`
          *,
          users:user_id (
            id,
            full_name,
            username,
            avatar_url
          )
        `)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) {
        console.error('Supabase error fetching posts:', error);
        throw new Error(`Failed to fetch posts: ${error.message}`);
      }

      return data || [];
    } catch (error) {
      console.error('Error in getAllPosts:', error);
      throw error;
    }
  }

  // Get posts by user
  async getPostsByUser(userId: string): Promise<Post[]> {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select(`
          *,
          users:user_id (
            id,
            full_name,
            username,
            avatar_url
          )
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Supabase error fetching user posts:', error);
        throw new Error(`Failed to fetch user posts: ${error.message}`);
      }

      return data || [];
    } catch (error) {
      console.error('Error in getPostsByUser:', error);
      throw error;
    }
  }

  // Like a post
  async likePost(postId: string, userId: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('post_likes')
        .insert({
          post_id: postId,
          user_id: userId
        });

      if (error) {
        console.error('Supabase error liking post:', error);
        throw new Error(`Failed to like post: ${error.message}`);
      }

      // Update likes count
      await this.updateLikesCount(postId);
    } catch (error) {
      console.error('Error in likePost:', error);
      throw error;
    }
  }

  // Unlike a post
  async unlikePost(postId: string, userId: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('post_likes')
        .delete()
        .eq('post_id', postId)
        .eq('user_id', userId);

      if (error) {
        console.error('Supabase error unliking post:', error);
        throw new Error(`Failed to unlike post: ${error.message}`);
      }

      // Update likes count
      await this.updateLikesCount(postId);
    } catch (error) {
      console.error('Error in unlikePost:', error);
      throw error;
    }
  }

  // Update likes count
  private async updateLikesCount(postId: string): Promise<void> {
    try {
      const { count } = await supabase
        .from('post_likes')
        .select('*', { count: 'exact', head: true })
        .eq('post_id', postId);

      await supabase
        .from('posts')
        .update({ likes_count: count || 0 })
        .eq('id', postId);
    } catch (error) {
      console.error('Error updating likes count:', error);
    }
  }

  // Upload media files
  async uploadMedia(files: File[], userId: string, bucket: string = 'posts'): Promise<string[]> {
    try {
      const uploadPromises = files.map(async (file) => {
        const fileExt = file.name.split('.').pop();
        const fileName = `${userId}/${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
        
        const { error } = await supabase.storage
          .from(bucket)
          .upload(fileName, file);
        
        if (error) {
          console.error('Upload error:', error);
          throw new Error(`Failed to upload ${file.name}: ${error.message}`);
        }
        
        const { data } = supabase.storage
          .from(bucket)
          .getPublicUrl(fileName);
        
        return data.publicUrl;
      });

      return await Promise.all(uploadPromises);
    } catch (error) {
      console.error('Error in uploadMedia:', error);
      throw error;
    }
  }

  // Test database connection
  async testConnection(): Promise<{ success: boolean; message: string; details?: any }> {
    try {
      // Test posts table
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .limit(1);

      if (error) {
        return {
          success: false,
          message: `Posts table error: ${error.message}`,
          details: error
        };
      }

      // Test users table
      const { data: usersData, error: usersError } = await supabase
        .from('users')
        .select('*')
        .limit(1);

      if (usersError) {
        return {
          success: false,
          message: `Users table error: ${usersError.message}`,
          details: usersError
        };
      }

      return {
        success: true,
        message: 'Database connection successful! All tables exist.',
        details: { posts: data, users: usersData }
      };
    } catch (error) {
      return {
        success: false,
        message: `Connection test failed: ${error.message}`,
        details: error
      };
    }
  }
}

export const postsService = new PostsService();
