import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Users, Plus, Search, Crown, Star, Calendar, MapPin, Filter } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Input } from '../ui/input';
import { Button } from '../ui/button';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  skillsToTeach: string[];
  skillsToLearn: string[];
}

interface Team {
  id: string;
  name: string;
  description: string;
  members: {
    id: string;
    name: string;
    avatar: string;
    role: 'leader' | 'member';
  }[];
  skills: string[];
  memberCount: number;
  maxMembers: number;
  isJoined: boolean;
  nextMeeting?: string;
  location: string;
  category: string;
}

const mockTeams: Team[] = [
  {
    id: '1',
    name: 'React Mastery Circle',
    description: 'Advanced React patterns, hooks, and performance optimization. Weekly hands-on sessions.',
    members: [
      {
        id: '1',
        name: 'Sarah Kim',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b2f0977c?w=150&h=150&fit=crop&crop=face',
        role: 'leader'
      },
      {
        id: '2',
        name: 'Alex Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        role: 'member'
      },
      {
        id: '3',
        name: 'Emily Davis',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        role: 'member'
      }
    ],
    skills: ['React', 'TypeScript', 'Next.js', 'Performance'],
    memberCount: 12,
    maxMembers: 15,
    isJoined: true,
    nextMeeting: 'Tomorrow, 7:00 PM',
    location: 'Virtual',
    category: 'Development'
  },
  {
    id: '2',
    name: 'AI/ML Study Group',
    description: 'Exploring machine learning algorithms, neural networks, and practical AI applications.',
    members: [
      {
        id: '4',
        name: 'Marcus Johnson',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        role: 'leader'
      },
      {
        id: '5',
        name: 'Lisa Wang',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
        role: 'member'
      }
    ],
    skills: ['Python', 'TensorFlow', 'PyTorch', 'Data Science'],
    memberCount: 8,
    maxMembers: 12,
    isJoined: false,
    nextMeeting: 'Friday, 6:00 PM',
    location: 'Hybrid',
    category: 'AI/ML'
  },
  {
    id: '3',
    name: 'Design System Builders',
    description: 'Creating scalable design systems, component libraries, and design tokens.',
    members: [
      {
        id: '6',
        name: 'Jordan Lee',
        avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=150&h=150&fit=crop&crop=face',
        role: 'leader'
      }
    ],
    skills: ['Figma', 'Design Tokens', 'Storybook', 'Accessibility'],
    memberCount: 6,
    maxMembers: 10,
    isJoined: false,
    nextMeeting: 'Monday, 8:00 PM',
    location: 'Virtual',
    category: 'Design'
  },
  {
    id: '4',
    name: 'Blockchain Developers',
    description: 'Smart contracts, DeFi, Web3 development, and cryptocurrency fundamentals.',
    members: [
      {
        id: '7',
        name: 'Chris Park',
        avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face',
        role: 'leader'
      }
    ],
    skills: ['Solidity', 'Ethereum', 'Web3', 'Smart Contracts'],
    memberCount: 15,
    maxMembers: 20,
    isJoined: false,
    location: 'Virtual',
    category: 'Blockchain'
  }
];

interface TeamsPageProps {
  user: User;
}

export default function TeamsPage({ user }: TeamsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [teams, setTeams] = useState(mockTeams);

  const categories = ['all', 'Development', 'AI/ML', 'Design', 'Blockchain', 'Business'];

  const filteredTeams = teams.filter(team => {
    const matchesSearch = team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         team.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         team.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || team.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleJoinTeam = (teamId: string) => {
    setTeams(teams.map(team => 
      team.id === teamId 
        ? { ...team, isJoined: !team.isJoined, memberCount: team.isJoined ? team.memberCount - 1 : team.memberCount + 1 }
        : team
    ));
  };

  return (
    <div className="size-full bg-black overflow-y-auto scrollbar-hide">
      <div className="p-4 space-y-6">
        {/* Header */}
        <motion.div
          className="flex items-center justify-between"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="text-2xl text-white mb-2">Study Teams</h1>
            <p className="text-gray-400">Join collaborative learning groups</p>
          </div>
          
          <motion.button
            className="p-3 bg-purple-600 hover:bg-purple-700 rounded-xl transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Plus size={20} className="text-white" />
          </motion.button>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {/* Search */}
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search teams, skills, or topics..."
              className="bg-white/5 border-white/20 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-purple-500/20 rounded-2xl pl-10"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* My Teams Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Star size={20} className="text-purple-400" />
            <h2 className="text-lg text-white">My Teams</h2>
          </div>

          <div className="space-y-3">
            {filteredTeams.filter(team => team.isJoined).map((team, index) => (
              <motion.div
                key={team.id}
                className="bg-white/5 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-4"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-white">{team.name}</h3>
                      <div className="px-2 py-1 bg-purple-600/20 text-purple-300 rounded-full text-xs">
                        {team.category}
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm mb-3 line-clamp-2">{team.description}</p>
                  </div>
                </div>

                {team.nextMeeting && (
                  <div className="flex items-center gap-2 mb-3 p-3 bg-purple-600/10 border border-purple-500/20 rounded-xl">
                    <Calendar size={16} className="text-purple-400" />
                    <span className="text-purple-300 text-sm">Next meeting: {team.nextMeeting}</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {/* Member avatars */}
                    <div className="flex -space-x-2">
                      {team.members.slice(0, 4).map((member) => (
                        <Avatar key={member.id} className="w-8 h-8 border-2 border-black">
                          <AvatarImage src={member.avatar} alt={member.name} />
                          <AvatarFallback className="bg-purple-600 text-white text-xs">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                      {team.memberCount > 4 && (
                        <div className="w-8 h-8 bg-gray-700 rounded-full border-2 border-black flex items-center justify-center">
                          <span className="text-gray-300 text-xs">+{team.memberCount - 4}</span>
                        </div>
                      )}
                    </div>
                    
                    <span className="text-gray-400 text-sm">
                      {team.memberCount}/{team.maxMembers} members
                    </span>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-transparent border-purple-500/30 text-purple-400 hover:bg-purple-500/10"
                  >
                    View
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Discover Teams Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Users size={20} className="text-purple-400" />
            <h2 className="text-lg text-white">Discover Teams</h2>
          </div>

          <div className="space-y-4">
            {filteredTeams.filter(team => !team.isJoined).map((team, index) => (
              <motion.div
                key={team.id}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:border-white/20 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-white">{team.name}</h3>
                      <div className="px-2 py-1 bg-gray-600/20 text-gray-300 rounded-full text-xs">
                        {team.category}
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm mb-3">{team.description}</p>
                    
                    {/* Skills */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      {team.skills.slice(0, 3).map((skill, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 bg-purple-600/20 text-purple-300 rounded-full text-xs border border-purple-500/30"
                        >
                          {skill}
                        </span>
                      ))}
                      {team.skills.length > 3 && (
                        <span className="text-gray-400 text-xs">+{team.skills.length - 3} more</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {/* Member avatars with leader badge */}
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {team.members.slice(0, 3).map((member) => (
                          <div key={member.id} className="relative">
                            <Avatar className="w-8 h-8 border-2 border-black">
                              <AvatarImage src={member.avatar} alt={member.name} />
                              <AvatarFallback className="bg-purple-600 text-white text-xs">
                                {member.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            {member.role === 'leader' && (
                              <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center">
                                <Crown size={8} className="text-black" />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                      
                      <div className="text-gray-400 text-sm">
                        <div className="flex items-center gap-1">
                          <Users size={12} />
                          <span>{team.memberCount}/{team.maxMembers}</span>
                        </div>
                        {team.nextMeeting && (
                          <div className="flex items-center gap-1 mt-1">
                            <Calendar size={12} />
                            <span className="text-xs">{team.nextMeeting}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <motion.button
                    onClick={() => handleJoinTeam(team.id)}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Join Team
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Empty state */}
        {filteredTeams.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Users size={48} className="text-gray-600 mx-auto mb-4" />
            <h3 className="text-gray-400 text-lg mb-2">No teams found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}