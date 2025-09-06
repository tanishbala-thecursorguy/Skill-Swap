import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Image, Smile, Hash, Users, Award, HelpCircle, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  skillsToTeach: string[];
  skillsToLearn: string[];
}

interface CreatePostModalProps {
  onClose: () => void;
  user: User;
}

type PostType = 'general' | 'skill-share' | 'question' | 'achievement' | 'event';

export default function CreatePostModal({ onClose, user }: CreatePostModalProps) {
  const [content, setContent] = useState('');
  const [selectedType, setSelectedType] = useState<PostType>('general');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [isPosting, setIsPosting] = useState(false);

  const postTypes = [
    { id: 'general', label: 'General', icon: Users, color: 'text-gray-400', bg: 'bg-gray-600' },
    { id: 'skill-share', label: 'Teaching', icon: Award, color: 'text-purple-400', bg: 'bg-purple-600' },
    { id: 'question', label: 'Question', icon: HelpCircle, color: 'text-blue-400', bg: 'bg-blue-600' },
    { id: 'achievement', label: 'Achievement', icon: Award, color: 'text-yellow-400', bg: 'bg-yellow-600' },
    { id: 'event', label: 'Event', icon: Calendar, color: 'text-green-400', bg: 'bg-green-600' },
  ];

  const allSkills = [...user.skillsToTeach, ...user.skillsToLearn, 'React', 'Python', 'JavaScript', 'Design', 'AI', 'Blockchain'];
  const uniqueSkills = [...new Set(allSkills)];

  const handleSkillToggle = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const handlePost = async () => {
    if (!content.trim()) return;
    
    setIsPosting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsPosting(false);
    onClose();
  };

  const getPlaceholderText = () => {
    switch (selectedType) {
      case 'skill-share':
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
          transition={{ duration: 0.3 }}
          className="w-full max-w-2xl max-h-[90vh] bg-black border border-white/20 rounded-3xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h2 className="text-xl text-white">Create Post</h2>
            <motion.button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <X size={20} />
            </motion.button>
          </div>

          <div className="p-6 space-y-6 max-h-[calc(90vh-140px)] overflow-y-auto scrollbar-hide">
            {/* User Info */}
            <div className="flex items-center gap-3">
              <Avatar className="w-12 h-12 border-2 border-purple-500/30">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="bg-purple-600 text-white">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-white">{user.name}</h3>
                <p className="text-gray-400 text-sm">Posting to Skill-Swap Community</p>
              </div>
            </div>

            {/* Post Type Selection */}
            <div>
              <p className="text-gray-400 text-sm mb-3">Post Type</p>
              <div className="flex flex-wrap gap-2">
                {postTypes.map((type) => {
                  const Icon = type.icon;
                  const isSelected = selectedType === type.id;
                  
                  return (
                    <motion.button
                      key={type.id}
                      onClick={() => setSelectedType(type.id as PostType)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                        isSelected
                          ? `${type.bg} text-white shadow-lg`
                          : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Icon size={16} />
                      <span>{type.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Content Input */}
            <div>
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={getPlaceholderText()}
                className="bg-transparent border-none text-white placeholder-gray-400 resize-none text-lg min-h-32 focus:ring-0 p-0"
                maxLength={500}
              />
              <div className="flex justify-between items-center mt-2">
                <div className="text-gray-500 text-sm">
                  {content.length}/500 characters
                </div>
              </div>
            </div>

            {/* Skills Tags */}
            {(selectedType === 'skill-share' || selectedType === 'question') && (
              <div>
                <p className="text-gray-400 text-sm mb-3">Add relevant skills</p>
                <div className="flex flex-wrap gap-2">
                  {uniqueSkills.slice(0, 12).map((skill) => {
                    const isSelected = selectedSkills.includes(skill);
                    
                    return (
                      <motion.button
                        key={skill}
                        onClick={() => handleSkillToggle(skill)}
                        className={`px-3 py-2 rounded-full text-sm transition-all duration-300 ${
                          isSelected
                            ? 'bg-purple-600 text-white border border-purple-500'
                            : 'bg-white/5 text-gray-400 border border-white/20 hover:text-white hover:border-white/40'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        #{skill}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Media Options */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/10">
              <motion.button
                className="flex items-center gap-2 p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Image size={20} />
                <span className="text-sm">Add Image</span>
              </motion.button>

              <motion.button
                className="flex items-center gap-2 p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Hash size={20} />
                <span className="text-sm">Add Hashtag</span>
              </motion.button>

              <motion.button
                className="flex items-center gap-2 p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Smile size={20} />
                <span className="text-sm">Add Emoji</span>
              </motion.button>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between p-6 border-t border-white/10 bg-black/50">
            <div className="text-gray-400 text-sm">
              Your post will be visible to all community members
            </div>
            
            <div className="flex items-center gap-3">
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
                whileHover={!isPosting ? { scale: 1.02 } : {}}
                whileTap={!isPosting ? { scale: 0.98 } : {}}
              >
                {isPosting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Posting...
                  </div>
                ) : (
                  'Post'
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}