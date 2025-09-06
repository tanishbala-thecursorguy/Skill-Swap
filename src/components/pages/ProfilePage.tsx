import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  ExternalLink, 
  Star, 
  Settings,
  Github,
  Linkedin,
  Globe,
  Users,
  Award,
  Briefcase,
  GraduationCap,
  Heart,
  MessageCircle,
  Palette,
  LogOut
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { getUserById, generateMockPosts, MockPost } from '../mockData';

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

interface ProfilePageProps {
  user: User;
  profileId?: string | null;
  onBack: () => void;
  onLogout: () => void;
  theme: string;
  onThemeChange: (theme: 'dark' | 'light' | 'pink' | 'blue') => void;
  onProfileClick: (userId: string) => void;
}

export default function ProfilePage({ 
  user, 
  profileId, 
  onBack, 
  onLogout, 
  theme, 
  onThemeChange,
  onProfileClick 
}: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<'posts' | 'about' | 'settings'>('posts');
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [posts, setPosts] = useState<MockPost[]>([]);
  
  // Get profile data - either viewing someone else's profile or own profile
  const profileUser = profileId ? getUserById(profileId) : user;
  const isOwnProfile = !profileId || profileId === user.id;

  useEffect(() => {
    // Generate posts for this profile
    if (profileUser) {
      const userPosts = generateMockPosts(8).map(post => ({
        ...post,
        author: profileUser
      }));
      setPosts(userPosts);
    }
  }, [profileUser]);

  const handleRateUser = (rating: number) => {
    setUserRating(rating);
    setShowRatingModal(false);
    // Here you would normally send the rating to your backend
    console.log(`Rated user ${profileUser?.name} with ${rating} stars`);
  };

  const formatJoinDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    });
  };

  if (!profileUser) {
    return (
      <div className="size-full bg-background flex items-center justify-center">
        <p className="text-muted-foreground">User not found</p>
      </div>
    );
  }

  return (
    <div className="size-full bg-background overflow-y-auto scrollbar-hide">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-card/90 backdrop-blur-xl border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.button
              onClick={onBack}
              className="p-2 hover:bg-muted rounded-full transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowLeft size={20} className="text-card-foreground" />
            </motion.button>
            <div>
              <h1 className="text-lg text-card-foreground">{profileUser.name}</h1>
              <p className="text-sm text-muted-foreground">@{profileUser.username}</p>
            </div>
          </div>

          {/* Rate User Button (only for other users) */}
          {!isOwnProfile && (
            <motion.button
              onClick={() => setShowRatingModal(true)}
              className="flex items-center gap-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-full text-sm hover:bg-primary/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Star size={14} />
              Rate User
            </motion.button>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Profile Header */}
        <div className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.4 }}
          >
            <Avatar className="w-32 h-32 mx-auto border-4 border-primary/20">
              <AvatarImage src={profileUser.avatar} alt={profileUser.name} />
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                {profileUser.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
          </motion.div>

          <div className="space-y-2">
            <h2 className="text-2xl text-card-foreground">{profileUser.name}</h2>
            <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
              {profileUser.bio}
            </p>

            {/* Profile Stats */}
            <div className="flex items-center justify-center gap-6 text-sm">
              <div className="text-center">
                <div className="text-xl text-primary">{profileUser.skillSwapCount}</div>
                <div className="text-muted-foreground">Skill Swaps</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1">
                  <span className="text-xl text-primary">{profileUser.rating}</span>
                  <Star size={16} className="text-yellow-500 fill-current" />
                </div>
                <div className="text-muted-foreground">Rating ({profileUser.reviewCount})</div>
              </div>
              <div className="text-center">
                <div className="text-xl text-primary">{profileUser.achievements.length}</div>
                <div className="text-muted-foreground">Achievements</div>
              </div>
            </div>

            {/* Profile Details */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Briefcase size={14} />
                {profileUser.position} at {profileUser.company}
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={14} />
                {profileUser.location}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                Joined {formatJoinDate(profileUser.joinedDate)}
              </span>
            </div>

            {/* Social Links */}
            {(profileUser.githubUrl || profileUser.linkedinUrl || profileUser.portfolioUrl) && (
              <div className="flex items-center justify-center gap-4">
                {profileUser.githubUrl && (
                  <motion.a
                    href={profileUser.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-muted hover:bg-accent rounded-full transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Github size={18} className="text-card-foreground" />
                  </motion.a>
                )}
                {profileUser.linkedinUrl && (
                  <motion.a
                    href={profileUser.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-muted hover:bg-accent rounded-full transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Linkedin size={18} className="text-blue-600" />
                  </motion.a>
                )}
                {profileUser.portfolioUrl && (
                  <motion.a
                    href={profileUser.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-muted hover:bg-accent rounded-full transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Globe size={18} className="text-card-foreground" />
                  </motion.a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center">
          <div className="flex bg-muted rounded-lg p-1">
            {[
              { id: 'posts', label: 'Posts', icon: MessageCircle },
              { id: 'about', label: 'About', icon: Users },
              ...(isOwnProfile ? [{ id: 'settings', label: 'Settings', icon: Settings }] : [])
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm transition-all ${
                    activeTab === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-card-foreground'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Icon size={16} />
                  {tab.label}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'posts' && (
            <motion.div
              key="posts"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {posts.length === 0 ? (
                <div className="text-center py-12">
                  <MessageCircle size={48} className="mx-auto mb-4 text-muted-foreground/50" />
                  <p className="text-muted-foreground">No posts yet</p>
                </div>
              ) : (
                posts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-card rounded-xl border border-border p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">{post.timestamp}</div>
                      <Badge variant="secondary" className={`text-xs ${
                        post.type === 'teaching' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                        post.type === 'learning' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                        post.type === 'achievement' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                        'bg-primary/20 text-primary border-primary/30'
                      }`}>
                        {post.type === 'teaching' ? '🎓 Teaching' :
                         post.type === 'learning' ? '📚 Learning' :
                         post.type === 'achievement' ? '🏆 Achievement' :
                         '💭 General'}
                      </Badge>
                    </div>
                    
                    <p className="text-card-foreground leading-relaxed">{post.content}</p>
                    
                    {post.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {post.skills.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    )}
                    
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <span className="flex items-center gap-2">
                        <Heart size={16} />
                        {post.likes}
                      </span>
                      <span className="flex items-center gap-2">
                        <MessageCircle size={16} />
                        {post.comments.length}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          )}

          {activeTab === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Skills Sections */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card rounded-xl border border-border p-6">
                  <h3 className="text-lg text-card-foreground mb-4 flex items-center gap-2">
                    <GraduationCap size={20} className="text-primary" />
                    Skills I Can Teach
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {profileUser.skillsToTeach.map((skill) => (
                      <Badge key={skill} className="bg-primary/20 text-primary border-primary/30">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="bg-card rounded-xl border border-border p-6">
                  <h3 className="text-lg text-card-foreground mb-4 flex items-center gap-2">
                    <Users size={20} className="text-secondary" />
                    Skills I Want to Learn
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {profileUser.skillsToLearn.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="text-lg text-card-foreground mb-4 flex items-center gap-2">
                  <Award size={20} className="text-yellow-500" />
                  Achievements
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profileUser.achievements.map((achievement) => (
                    <Badge key={achievement} variant="outline" className="border-yellow-500/30 text-yellow-600">
                      🏆 {achievement}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && isOwnProfile && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Theme Settings */}
              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="text-lg text-card-foreground mb-4 flex items-center gap-2">
                  <Palette size={20} className="text-primary" />
                  Change Theme
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { id: 'dark', name: 'Dark Purple', color: 'bg-gradient-to-br from-purple-600 to-purple-800' },
                    { id: 'light', name: 'Light Purple', color: 'bg-gradient-to-br from-purple-200 to-white' },
                    { id: 'pink', name: 'Pink Theme', color: 'bg-gradient-to-br from-pink-500 to-pink-700' },
                    { id: 'blue', name: 'Blue Theme', color: 'bg-gradient-to-br from-blue-500 to-blue-700' }
                  ].map((themeOption) => (
                    <motion.button
                      key={themeOption.id}
                      onClick={() => onThemeChange(themeOption.id as any)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        theme === themeOption.id
                          ? 'border-primary ring-2 ring-primary/20'
                          : 'border-border hover:border-primary/50'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className={`w-full h-16 rounded-md ${themeOption.color} mb-2`} />
                      <p className="text-sm text-card-foreground">{themeOption.name}</p>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Account Actions */}
              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="text-lg text-card-foreground mb-4">Account</h3>
                <Button
                  onClick={onLogout}
                  variant="destructive"
                  className="w-full"
                >
                  <LogOut size={16} className="mr-2" />
                  Sign Out
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Rating Modal */}
      {showRatingModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            className="bg-card rounded-2xl border border-border p-6 w-full max-w-md"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h3 className="text-lg text-card-foreground mb-4 text-center">
              Rate {profileUser.name}
            </h3>
            <p className="text-sm text-muted-foreground text-center mb-6">
              How was your skill swap experience?
            </p>
            
            <div className="flex justify-center gap-2 mb-6">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((rating) => (
                <motion.button
                  key={rating}
                  onClick={() => setUserRating(rating)}
                  className={`p-2 rounded-lg transition-all ${
                    userRating >= rating
                      ? 'text-yellow-500'
                      : 'text-gray-300 hover:text-yellow-400'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Star size={24} fill={userRating >= rating ? 'currentColor' : 'none'} />
                </motion.button>
              ))}
            </div>
            
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowRatingModal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={() => handleRateUser(userRating)}
                disabled={userRating === 0}
                className="flex-1"
              >
                Submit Rating
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}