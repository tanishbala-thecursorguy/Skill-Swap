import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, MessageCircle, Share, Bookmark, Users, Award, TrendingUp, Sparkles } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  skillsToTeach: string[];
  skillsToLearn: string[];
}

interface Post {
  id: string;
  author: {
    name: string;
    avatar: string;
    title: string;
    skills: string[];
  };
  content: string;
  skillTags: string[];
  time: string;
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  type: 'skill-share' | 'question' | 'achievement' | 'event';
}

const mockPosts: Post[] = [
  {
    id: '1',
    author: {
      name: 'Sarah Kim',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b2f0977c?w=150&h=150&fit=crop&crop=face',
      title: 'UI/UX Designer',
      skills: ['Figma', 'Design Systems', 'User Research']
    },
    content: 'Just finished teaching a 2-hour session on Design Systems! The energy from the students was incredible. Who wants to learn about component libraries next? 🎨',
    skillTags: ['Figma', 'Design Systems'],
    time: '2h',
    likes: 24,
    comments: 8,
    shares: 3,
    isLiked: false,
    type: 'skill-share'
  },
  {
    id: '2',
    author: {
      name: 'Marcus Johnson',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      title: 'Full Stack Developer',
      skills: ['React', 'Node.js', 'AI/ML']
    },
    content: 'Looking for someone to teach me about blockchain development. I can offer React/Next.js expertise in return. Anyone interested in a skill swap? 🔗',
    skillTags: ['Blockchain', 'React', 'Next.js'],
    time: '4h',
    likes: 18,
    comments: 12,
    shares: 5,
    isLiked: true,
    type: 'question'
  },
  {
    id: '3',
    author: {
      name: 'Emily Chen',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      title: 'Data Scientist',
      skills: ['Python', 'Machine Learning', 'Statistics']
    },
    content: '🎉 Achievement unlocked! Just completed my 50th knowledge exchange session. Thank you to this amazing community for making learning so collaborative!',
    skillTags: ['Community', 'Achievement'],
    time: '6h',
    likes: 45,
    comments: 15,
    shares: 8,
    isLiked: true,
    type: 'achievement'
  }
];

interface HomePageProps {
  user: User;
}

export default function HomePage({ user }: HomePageProps) {
  const [posts, setPosts] = useState(mockPosts);
  const [activeFilter, setActiveFilter] = useState<'all' | 'skill-share' | 'question' | 'achievement' | 'event'>('all');

  const filters = [
    { id: 'all', label: 'All', icon: Sparkles },
    { id: 'skill-share', label: 'Teaching', icon: Award },
    { id: 'question', label: 'Learning', icon: TrendingUp },
    { id: 'achievement', label: 'Achievements', icon: Users },
  ];

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  };

  const filteredPosts = activeFilter === 'all' ? posts : posts.filter(post => post.type === activeFilter);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'skill-share':
        return <Award size={16} className="text-purple-400" />;
      case 'question':
        return <TrendingUp size={16} className="text-blue-400" />;
      case 'achievement':
        return <Sparkles size={16} className="text-yellow-400" />;
      default:
        return <Users size={16} className="text-green-400" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'skill-share':
        return 'border-purple-500/30 bg-purple-500/10';
      case 'question':
        return 'border-blue-500/30 bg-blue-500/10';
      case 'achievement':
        return 'border-yellow-500/30 bg-yellow-500/10';
      default:
        return 'border-green-500/30 bg-green-500/10';
    }
  };

  return (
    <div className="size-full bg-black overflow-hidden">
      {/* Filter Bar */}
      <div className="px-4 py-3 border-b border-white/10">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {filters.map((filter) => {
            const Icon = filter.icon;
            const isActive = activeFilter === filter.id;
            
            return (
              <motion.button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon size={16} />
                <span className="text-sm">{filter.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Feed */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <div className="space-y-4 p-4">
          {filteredPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white/5 backdrop-blur-sm border rounded-2xl p-4 ${getTypeColor(post.type)}`}
            >
              {/* Post Header */}
              <div className="flex items-start gap-3 mb-3">
                <Avatar className="w-12 h-12 border-2 border-purple-500/30">
                  <AvatarImage src={post.author.avatar} alt={post.author.name} />
                  <AvatarFallback className="bg-purple-600 text-white text-sm">
                    {post.author.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-white">{post.author.name}</h3>
                    {getTypeIcon(post.type)}
                  </div>
                  <p className="text-gray-400 text-sm">{post.author.title}</p>
                  <p className="text-gray-500 text-xs">{post.time} ago</p>
                </div>
              </div>

              {/* Post Content */}
              <p className="text-gray-200 mb-4 leading-relaxed">{post.content}</p>

              {/* Skill Tags */}
              {post.skillTags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.skillTags.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-xs border border-purple-500/30"
                    >
                      #{skill}
                    </span>
                  ))}
                </div>
              )}

              {/* Post Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <motion.button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-2 p-2 rounded-lg transition-all duration-300 ${
                      post.isLiked 
                        ? 'text-red-400 bg-red-500/10' 
                        : 'text-gray-400 hover:text-red-400 hover:bg-red-500/10'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      animate={post.isLiked ? { scale: [1, 1.3, 1] } : {}}
                      transition={{ duration: 0.3 }}
                    >
                      <Heart size={16} fill={post.isLiked ? 'currentColor' : 'none'} />
                    </motion.div>
                    <span className="text-sm">{post.likes}</span>
                  </motion.button>

                  <motion.button
                    className="flex items-center gap-2 p-2 rounded-lg text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <MessageCircle size={16} />
                    <span className="text-sm">{post.comments}</span>
                  </motion.button>

                  <motion.button
                    className="flex items-center gap-2 p-2 rounded-lg text-gray-400 hover:text-green-400 hover:bg-green-500/10 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Share size={16} />
                    <span className="text-sm">{post.shares}</span>
                  </motion.button>
                </div>

                <motion.button
                  className="p-2 rounded-lg text-gray-400 hover:text-yellow-400 hover:bg-yellow-500/10 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Bookmark size={16} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Loading indicator */}
        <div className="flex items-center justify-center py-8">
          <div className="flex space-x-2">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="w-2 h-2 bg-purple-400 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}