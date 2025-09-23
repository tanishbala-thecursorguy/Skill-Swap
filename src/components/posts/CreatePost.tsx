// CreatePost Component - Dedicated post creation component
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Image, Hash, Users, Award, HelpCircle, Calendar, Video, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { toast } from 'sonner';
import { postsService, CreatePostData } from '../../services/posts/postsService';
import { testSupabaseQuick } from '../../utils/supabaseTest';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  skillsToTeach: string[];
  skillsToLearn: string[];
}

interface CreatePostProps {
  onClose: () => void;
  user: User;
  onPostCreated?: () => void;
}

type PostType = 'general' | 'teaching' | 'question' | 'achievement' | 'event';

export default function CreatePost({ onClose, user, onPostCreated }: CreatePostProps) {
  const [content, setContent] = useState('');
  const [selectedType, setSelectedType] = useState<PostType>('general');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [isPosting, setIsPosting] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const [video, setVideo] = useState<File | null>(null);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const postTypes = [
    { id: 'general', label: 'General', icon: Users, color: 'text-gray-400', bg: 'bg-gray-600' },
    { id: 'teaching', label: 'Teaching', icon: Award, color: 'text-purple-400', bg: 'bg-purple-600' },
    { id: 'question', label: 'Question', icon: HelpCircle, color: 'text-blue-400', bg: 'bg-blue-600' },
    { id: 'achievement', label: 'Achievement', icon: Award, color: 'text-yellow-400', bg: 'bg-yellow-600' },
    { id: 'event', label: 'Event', icon: Calendar, color: 'text-green-400', bg: 'bg-green-600' },
  ];

  const allSkills = [...user.skillsToTeach, ...user.skillsToLearn, 'React', 'Python', 'JavaScript', 'Design', 'AI', 'Blockchain'];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length + images.length > 5) {
      toast.error('Maximum 5 images allowed');
      return;
    }

    const newImages = [...images, ...files];
    setImages(newImages);

    // Create previews
      const newPreviews = files.map(file => URL.createObjectURL(file as Blob));
    setImagePreviews(prev => [...prev, ...newPreviews]);
  };

  const handleVideoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setVideo(file);
      setVideoPreview(URL.createObjectURL(file));
    }
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    setImages(newImages);
    setImagePreviews(newPreviews);
  };

  const removeVideo = () => {
    setVideo(null);
    setVideoPreview(null);
  };

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(prev => prev.filter(s => s !== skill));
    } else if (selectedSkills.length < 5) {
      setSelectedSkills(prev => [...prev, skill]);
    } else {
      toast.error('Maximum 5 skills allowed');
    }
  };

  const testConnection = async () => {
    const result = await testSupabaseQuick();
    console.log('Database test result:', result);
    
    if (result.canPost) {
      toast.success('✅ Database ready! You can post now.');
    } else {
      toast.error('❌ Database not set up. Check console for details.');
      console.log('🚨 SOLUTION: Run MINIMAL_FIX.sql in Supabase SQL Editor');
      console.log('📋 STEPS:');
      console.log('1. Go to: https://supabase.com/dashboard');
      console.log('2. Select project: mdujcqjpaeszotahmpcb');
      console.log('3. Go to SQL Editor');
      console.log('4. Run: MINIMAL_FIX.sql');
    }
  };

  const handlePost = async () => {
    if (!content.trim()) {
      toast.error('Please enter some content');
      return;
    }
    
    setIsPosting(true);
    
    try {
      let imageUrls: string[] = [];
      let videoUrl: string | null = null;

      // Upload media files
      if (images.length > 0) {
        imageUrls = await postsService.uploadMedia(images, user.id, 'posts');
      }
      
      if (video) {
        const videoUrls = await postsService.uploadMedia([video], user.id, 'posts');
        videoUrl = videoUrls[0] || null;
      }

      // Create post data
      const postData: CreatePostData = {
        content: content.trim(),
        post_type: selectedType,
        images: imageUrls,
        video_url: videoUrl || undefined,
        skills: selectedSkills
      };

      // Create post using posts service
      await postsService.createPost(user.id, postData);

      toast.success('Post created successfully!');
      onPostCreated?.();
      onClose();
      
    } catch (error) {
      console.error('Error creating post:', error);
      
      // Database error - show helpful message
      if (error.message.includes('Could not find the table') || 
          error.message.includes('relation "public.posts" does not exist')) {
        toast.error('Database not set up. Please run the database setup script in Supabase.');
        toast.info('Go to Supabase Dashboard → SQL Editor → Run MINIMAL_SETUP.sql');
        return;
      }
      
      toast.error(`Failed to create post: ${error.message}`);
    } finally {
      setIsPosting(false);
    }
  };

  const getPlaceholderText = () => {
    switch (selectedType) {
      case 'teaching':
        return "Share what you're teaching or offer to help others learn...";
      case 'question':
        return "What would you like to learn? Ask the community...";
      case 'achievement':
        return "Celebrate your learning milestone or accomplishment...";
      case 'event':
        return "Announce an upcoming learning session or event...";
      default:
        return "Share your thoughts with the Skill-Swap community...";
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="w-full max-w-2xl bg-gray-900 rounded-2xl border border-white/10 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h2 className="text-xl font-semibold text-white">Create Post</h2>
            <motion.button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={20} />
            </motion.button>
          </div>

          {/* User Info */}
          <div className="flex items-center gap-3 p-6 border-b border-white/10">
            <Avatar className="w-10 h-10">
              <AvatarImage src={user.avatar} />
              <AvatarFallback className="bg-purple-600 text-white">
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-white font-medium">{user.name}</p>
              <p className="text-gray-400 text-sm">Posting to Skill-Swap Community</p>
            </div>
          </div>

          {/* Post Type */}
          <div className="p-6 border-b border-white/10">
            <h3 className="text-white font-medium mb-3">Post Type</h3>
            <div className="flex flex-wrap gap-2">
              {postTypes.map((type) => {
                const Icon = type.icon;
                const isSelected = selectedType === type.id;
                return (
                  <motion.button
                    key={type.id}
                    onClick={() => setSelectedType(type.id as PostType)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors ${
                      isSelected
                        ? `${type.bg} text-white`
                        : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon size={16} />
                    {type.label}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 border-b border-white/10">
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={getPlaceholderText()}
              className="w-full min-h-[120px] bg-gray-800 border-gray-700 text-white placeholder-gray-400 resize-none"
              maxLength={2000}
            />
            <div className="flex justify-between items-center mt-2">
              <p className="text-gray-400 text-sm">{content.length}/2000 characters</p>
            </div>
          </div>

          {/* Skills */}
          <div className="p-6 border-b border-white/10">
            <h3 className="text-white font-medium mb-3">Add relevant skills</h3>
            <div className="flex flex-wrap gap-2">
              {allSkills.slice(0, 8).map((skill) => {
                const isSelected = selectedSkills.includes(skill);
                return (
                  <motion.button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      isSelected
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    #{skill}
                  </motion.button>
                );
              })}
            </div>
            <p className="text-gray-400 text-xs mt-2">
              {selectedSkills.length}/5 skills selected
            </p>
          </div>

          {/* Media Upload */}
          <div className="p-6 border-b border-white/10">
            <h3 className="text-white font-medium mb-3">Add Media</h3>
            
            {/* Image Previews */}
            {imagePreviews.length > 0 && (
              <div className="grid grid-cols-2 gap-2 mb-4">
                {imagePreviews.map((preview, index) => (
                  <div key={index} className="relative">
                    <img
                      src={preview}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full hover:bg-red-700"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Video Preview */}
            {videoPreview && (
              <div className="mb-4">
                <video
                  src={videoPreview}
                  controls
                  className="w-full h-48 object-cover rounded-lg"
                />
                <button
                  onClick={removeVideo}
                  className="mt-2 px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Remove Video
                </button>
              </div>
            )}

            <div className="flex gap-3">
              <motion.button
                onClick={() => imageInputRef.current?.click()}
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white rounded-xl transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Image size={16} />
                Add Images ({images.length}/5)
              </motion.button>
              
              <motion.button
                onClick={() => videoInputRef.current?.click()}
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white rounded-xl transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Video size={16} />
                Add Video
              </motion.button>
            </div>

            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="hidden"
            />
            <input
              ref={videoInputRef}
              type="file"
              accept="video/*"
              onChange={handleVideoUpload}
              className="hidden"
            />
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between p-6 border-t border-white/10 bg-black/50">
            <div className="text-gray-400 text-sm">
              Your post will be visible to all community members
            </div>
            
            <div className="flex items-center gap-3">
              <motion.button
                onClick={testConnection}
                className="px-3 py-1 text-xs text-yellow-400 hover:text-yellow-300 hover:bg-yellow-400/10 rounded-lg transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Test DB
              </motion.button>
              
              <motion.button
                onClick={onClose}
                className="px-4 py-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Cancel
              </motion.button>
              
              <motion.button
                onClick={handlePost}
                disabled={!content.trim() || isPosting}
                className="px-6 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-600/50 disabled:cursor-not-allowed text-white rounded-xl transition-colors relative overflow-hidden"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isPosting ? 'Posting...' : 'Post'}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
