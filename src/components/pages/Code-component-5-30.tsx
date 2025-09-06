import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Settings, 
  LogOut, 
  Edit, 
  Award, 
  BookOpen, 
  Users, 
  Calendar, 
  Star,
  TrendingUp,
  Target
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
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

interface ProfilePageProps {
  user: User;
  onLogout: () => void;
}

const stats = {
  sessionsCompleted: 47,
  skillsTaught: 12,
  skillsLearned: 8,
  rating: 4.9,
  connections: 234
};

export default function ProfilePage({ user, onLogout }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<'skills' | 'activity' | 'achievements'>('skills');

  const StatCard = ({ icon: Icon, label, value, color }: { icon: any, label: string, value: string | number, color: string }) => (
    <motion.div
      className="bg-white/5 rounded-xl p-4 border border-white/10"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm">{label}</p>
          <p className="text-white text-xl mt-1">{value}</p>
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon size={20} className="text-white" />
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="size-full bg-black overflow-y-auto scrollbar-hide">
      <div className="p-6 space-y-6">
        {/* Profile Header */}
        <motion.div
          className="text-center relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-transparent to-purple-800/20 rounded-3xl blur-3xl" />
          
          <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
            {/* Settings button */}
            <motion.button
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Settings size={20} />
            </motion.button>

            {/* Avatar with glow effect */}
            <div className="relative inline-block mb-4">
              <Avatar className="w-24 h-24 border-4 border-purple-500/50">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="bg-purple-600 text-white text-2xl">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              
              {/* Glow effect */}
              <div className="absolute -inset-2 bg-purple-500/20 rounded-full blur-xl" />
              
              {/* Edit button */}
              <motion.button
                className="absolute -bottom-1 -right-1 p-2 bg-purple-600 rounded-full shadow-lg"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Edit size={12} className="text-white" />
              </motion.button>
            </div>

            <h1 className="text-2xl text-white mb-1">{user.name}</h1>
            <p className="text-purple-400 mb-3">Knowledge Enthusiast</p>
            <p className="text-gray-300 leading-relaxed max-w-md mx-auto">{user.bio}</p>

            {/* Rating */}
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < Math.floor(stats.rating) ? "text-yellow-400 fill-current" : "text-gray-600"}
                  />
                ))}
              </div>
              <span className="text-white">{stats.rating}</span>
              <span className="text-gray-400">({stats.connections} reviews)</span>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-2 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <StatCard 
            icon={Award} 
            label="Sessions" 
            value={stats.sessionsCompleted} 
            color="bg-purple-600" 
          />
          <StatCard 
            icon={BookOpen} 
            label="Skills Taught" 
            value={stats.skillsTaught} 
            color="bg-blue-600" 
          />
          <StatCard 
            icon={TrendingUp} 
            label="Skills Learned" 
            value={stats.skillsLearned} 
            color="bg-green-600" 
          />
          <StatCard 
            icon={Users} 
            label="Connections" 
            value={stats.connections} 
            color="bg-orange-600" 
          />
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          className="flex bg-white/5 rounded-xl p-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {[
            { id: 'skills', label: 'Skills', icon: Target },
            { id: 'activity', label: 'Activity', icon: Calendar },
            { id: 'achievements', label: 'Achievements', icon: Award },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? 'bg-purple-600 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon size={16} />
                <span className="text-sm">{tab.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'skills' && (
            <div className="space-y-6">
              {/* Skills I Can Teach */}
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-purple-600 rounded-lg">
                    <Award size={20} className="text-white" />
                  </div>
                  <h3 className="text-lg text-white">Skills I Can Teach</h3>
                </div>
                <div className="flex flex-wrap gap-3 mb-4">
                  {user.skillsToTeach.map((skill, i) => (
                    <motion.span
                      key={i}
                      className="px-4 py-2 bg-purple-600/20 text-purple-300 rounded-full text-sm border border-purple-500/30"
                      whileHover={{ scale: 1.05 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Skills I Want to Learn */}
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-600 rounded-lg">
                    <BookOpen size={20} className="text-white" />
                  </div>
                  <h3 className="text-lg text-white">Skills I Want to Learn</h3>
                </div>
                <div className="flex flex-wrap gap-3 mb-4">
                  {user.skillsToLearn.map((skill, i) => (
                    <motion.span
                      key={i}
                      className="px-4 py-2 bg-blue-600/20 text-blue-300 rounded-full text-sm border border-blue-500/30"
                      whileHover={{ scale: 1.05 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Swap Skill Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white border-0 h-14 rounded-xl text-lg relative overflow-hidden group">
                  <span className="relative z-10 flex items-center gap-3">
                    <Users size={20} />
                    Find Skill Swap Partners
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Button>
              </motion.div>
            </div>
          )}

          {activeTab === 'activity' && (
            <div className="space-y-4">
              {[
                { action: 'Completed session', detail: 'React Hooks Deep Dive', time: '2h ago', color: 'text-green-400' },
                { action: 'Started learning', detail: 'Blockchain Fundamentals', time: '1d ago', color: 'text-blue-400' },
                { action: 'Taught session', detail: 'Python Basics', time: '2d ago', color: 'text-purple-400' },
                { action: 'Joined team', detail: 'Web3 Study Group', time: '3d ago', color: 'text-orange-400' },
              ].map((activity, i) => (
                <motion.div
                  key={i}
                  className="bg-white/5 rounded-xl p-4 border border-white/10"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-400 rounded-full" />
                    <div className="flex-1">
                      <p className="text-white">{activity.action}</p>
                      <p className={`text-sm ${activity.color}`}>{activity.detail}</p>
                    </div>
                    <p className="text-gray-500 text-sm">{activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: 'First Teach', icon: Award, color: 'bg-purple-600', unlocked: true },
                { title: 'Fast Learner', icon: TrendingUp, color: 'bg-blue-600', unlocked: true },
                { title: 'Community Star', icon: Star, color: 'bg-yellow-600', unlocked: true },
                { title: 'Team Player', icon: Users, color: 'bg-green-600', unlocked: false },
              ].map((achievement, i) => {
                const Icon = achievement.icon;
                return (
                  <motion.div
                    key={i}
                    className={`p-4 rounded-xl border ${
                      achievement.unlocked 
                        ? 'bg-white/5 border-white/10' 
                        : 'bg-white/2 border-white/5 opacity-50'
                    }`}
                    whileHover={achievement.unlocked ? { scale: 1.05 } : {}}
                    transition={{ duration: 0.2 }}
                  >
                    <div className={`p-3 ${achievement.color} rounded-lg mb-3 inline-block`}>
                      <Icon size={20} className="text-white" />
                    </div>
                    <h4 className="text-white text-sm">{achievement.title}</h4>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Logout Button */}
        <motion.div
          className="pt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <motion.button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 hover:bg-red-500/20 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <LogOut size={20} />
            <span>Logout</span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}