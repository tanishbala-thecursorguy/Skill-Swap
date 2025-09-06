import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Star, Users, TrendingUp, Award, Crown, Medal } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  location: string;
  company: string;
  position: string;
  experience: number;
  skillsToTeach: string[];
  skillsToLearn: string[];
  skillSwapCount: number;
  rating: number;
  reviewCount: number;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  achievements: string[];
  joinedDate: string;
}

interface LeaderboardUser extends User {
  rank: number;
  points: number;
  monthlySwaps: number;
}

interface LeaderboardPageProps {
  user: User;
  onProfileClick: (userId: string) => void;
}

const mockLeaderboardUsers: LeaderboardUser[] = [
  {
    id: '2',
    name: 'Sarah Kim',
    username: 'sarahk',
    email: 'sarah@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b2f0977c?w=150&h=150&fit=crop&crop=face',
    bio: 'Frontend specialist and React expert',
    location: 'Seattle, WA',
    company: 'Microsoft',
    position: 'Senior Frontend Engineer',
    experience: 6,
    skillsToTeach: ['React', 'TypeScript', 'UI/UX'],
    skillsToLearn: ['DevOps', 'Cloud'],
    skillSwapCount: 89,
    rating: 4.9,
    reviewCount: 47,
    achievements: ['Top Contributor', 'Expert Mentor'],
    joinedDate: '2022-08-10',
    rank: 1,
    points: 2450,
    monthlySwaps: 12
  },
  {
    id: '3',
    name: 'David Chen',
    username: 'davidc',
    email: 'david@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    bio: 'Full-stack developer and mobile app creator',
    location: 'Austin, TX',
    company: 'Startup Inc.',
    position: 'Tech Lead',
    experience: 7,
    skillsToTeach: ['Flutter', 'Node.js', 'MongoDB'],
    skillsToLearn: ['AI/ML', 'Blockchain'],
    skillSwapCount: 76,
    rating: 4.8,
    reviewCount: 42,
    achievements: ['Mobile Expert', '50+ Skill Swaps'],
    joinedDate: '2022-06-15',
    rank: 2,
    points: 2280,
    monthlySwaps: 11
  },
  {
    id: '4',
    name: 'Emma Rodriguez',
    username: 'emmar',
    email: 'emma@example.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    bio: 'AI/ML engineer and data scientist',
    location: 'Boston, MA',
    company: 'AI Labs',
    position: 'ML Engineer',
    experience: 5,
    skillsToTeach: ['Python', 'Machine Learning', 'Data Science'],
    skillsToLearn: ['Frontend', 'Mobile Dev'],
    skillSwapCount: 67,
    rating: 4.7,
    reviewCount: 35,
    achievements: ['AI Expert', 'Data Wizard'],
    joinedDate: '2022-11-20',
    rank: 3,
    points: 2050,
    monthlySwaps: 9
  },
  {
    id: '5',
    name: 'Michael Brown',
    username: 'mikeb',
    email: 'mike@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    bio: 'Backend architect and system designer',
    location: 'Denver, CO',
    company: 'CloudTech',
    position: 'Solution Architect',
    experience: 8,
    skillsToTeach: ['Java', 'System Design', 'AWS'],
    skillsToLearn: ['Frontend', 'UI/UX'],
    skillSwapCount: 54,
    rating: 4.6,
    reviewCount: 29,
    achievements: ['Backend Master', 'Cloud Expert'],
    joinedDate: '2023-01-05',
    rank: 4,
    points: 1890,
    monthlySwaps: 8
  },
  {
    id: '6',
    name: 'Lisa Wang',
    username: 'lisaw',
    email: 'lisa@example.com',
    avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face',
    bio: 'UI/UX designer and creative director',
    location: 'Los Angeles, CA',
    company: 'Design Studio',
    position: 'Creative Director',
    experience: 4,
    skillsToTeach: ['UI/UX', 'Figma', 'Design Systems'],
    skillsToLearn: ['Frontend', 'Animation'],
    skillSwapCount: 43,
    rating: 4.8,
    reviewCount: 24,
    achievements: ['Design Guru', 'Creative Mind'],
    joinedDate: '2023-03-12',
    rank: 5,
    points: 1720,
    monthlySwaps: 7
  },
  {
    id: '1',
    name: 'Alex Chen',
    username: 'alexchen',
    email: 'alex.chen@skillswap.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    bio: 'Full-stack developer passionate about AI and machine learning.',
    location: 'San Francisco, CA',
    company: 'TechCorp Inc.',
    position: 'Senior Software Engineer',
    experience: 5,
    skillsToTeach: ['React', 'Node.js', 'Python', 'Machine Learning'],
    skillsToLearn: ['Blockchain', 'Mobile Development', 'UI/UX Design', 'Data Science'],
    skillSwapCount: 47,
    rating: 4.8,
    reviewCount: 23,
    achievements: ['Top Contributor', 'Mentor of the Month', '100+ Skill Swaps'],
    joinedDate: '2023-01-15',
    rank: 6,
    points: 1650,
    monthlySwaps: 6
  }
];

export default function LeaderboardPage({ user, onProfileClick }: LeaderboardPageProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<'weekly' | 'monthly' | 'alltime'>('monthly');
  const [selectedCategory, setSelectedCategory] = useState<'skillswaps' | 'rating' | 'points'>('skillswaps');

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="text-yellow-500" size={24} />;
      case 2:
        return <Medal className="text-gray-400" size={24} />;
      case 3:
        return <Award className="text-orange-500" size={24} />;
      default:
        return <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs text-muted-foreground">{rank}</div>;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'border-yellow-500/50 bg-yellow-500/10';
      case 2:
        return 'border-gray-400/50 bg-gray-400/10';
      case 3:
        return 'border-orange-500/50 bg-orange-500/10';
      default:
        return 'border-border bg-card/50';
    }
  };

  return (
    <div className="size-full bg-background overflow-y-auto scrollbar-hide">
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mx-auto w-16 h-16 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center mb-4"
          >
            <Trophy size={32} className="text-primary-foreground" />
          </motion.div>
          
          <h1 className="text-2xl text-card-foreground">Leaderboard</h1>
          <p className="text-muted-foreground">Top skill swappers in the community</p>
        </div>

        {/* Filters */}
        <div className="space-y-4">
          {/* Period Filter */}
          <div>
            <p className="text-sm text-card-foreground mb-2">Time Period</p>
            <div className="flex gap-2">
              {[
                { id: 'weekly', label: 'This Week' },
                { id: 'monthly', label: 'This Month' },
                { id: 'alltime', label: 'All Time' }
              ].map((period) => (
                <motion.button
                  key={period.id}
                  onClick={() => setSelectedPeriod(period.id as any)}
                  className={`px-4 py-2 rounded-full text-sm transition-all ${
                    selectedPeriod === period.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:text-card-foreground'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {period.label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <p className="text-sm text-card-foreground mb-2">Category</p>
            <div className="flex gap-2 overflow-x-auto">
              {[
                { id: 'skillswaps', label: 'Skill Swaps', icon: Users },
                { id: 'rating', label: 'Rating', icon: Star },
                { id: 'points', label: 'Points', icon: TrendingUp }
              ].map((category) => {
                const Icon = category.icon;
                return (
                  <motion.button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id as any)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
                      selectedCategory === category.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:text-card-foreground'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon size={16} />
                    {category.label}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="space-y-3">
          {mockLeaderboardUsers.map((leaderUser, index) => (
            <motion.div
              key={leaderUser.id}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${getRankColor(leaderUser.rank)}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => onProfileClick(leaderUser.id)}
            >
              <div className="flex items-center gap-4">
                {/* Rank */}
                <div className="flex-shrink-0">
                  {getRankIcon(leaderUser.rank)}
                </div>

                {/* Avatar */}
                <Avatar className="w-12 h-12 border-2 border-primary/20">
                  <AvatarImage src={leaderUser.avatar} alt={leaderUser.name} />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {leaderUser.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>

                {/* User Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-card-foreground truncate">
                      {leaderUser.name}
                    </h3>
                    {leaderUser.id === user.id && (
                      <Badge variant="secondary" className="text-xs">You</Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users size={12} />
                      {leaderUser.skillSwapCount} swaps
                    </span>
                    <span className="flex items-center gap-1">
                      <Star size={12} />
                      {leaderUser.rating}
                    </span>
                    <span className="flex items-center gap-1">
                      <TrendingUp size={12} />
                      {leaderUser.points} pts
                    </span>
                  </div>

                  {/* Skills Preview */}
                  <div className="flex gap-1 mt-2 overflow-hidden">
                    {leaderUser.skillsToTeach.slice(0, 3).map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="text-xs bg-primary/20 text-primary border-primary/30"
                      >
                        {skill}
                      </Badge>
                    ))}
                    {leaderUser.skillsToTeach.length > 3 && (
                      <span className="text-xs text-muted-foreground self-center">
                        +{leaderUser.skillsToTeach.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Stats */}
                <div className="text-right">
                  <p className="text-2xl text-card-foreground">
                    {selectedCategory === 'skillswaps' ? leaderUser.skillSwapCount :
                     selectedCategory === 'rating' ? leaderUser.rating :
                     leaderUser.points}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {selectedCategory === 'skillswaps' ? 'swaps' :
                     selectedCategory === 'rating' ? '/5.0' :
                     'points'}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Your Rank Card */}
        {!mockLeaderboardUsers.find(u => u.id === user.id) && (
          <motion.div
            className="mt-6 p-4 bg-accent/50 border border-accent-foreground/20 rounded-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="text-center">
              <h3 className="text-accent-foreground mb-2">Your Current Rank</h3>
              <div className="flex items-center justify-center gap-4">
                <div className="text-2xl text-accent-foreground">#15</div>
                <div className="text-sm text-muted-foreground">
                  {user.skillSwapCount} skill swaps • {user.rating} rating
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Complete 3 more skill swaps to reach top 10!
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}