import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  MoreHorizontal, 
  Users, 
  Filter,
  MapPin,
  Calendar,
  ArrowRight
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { generateMockPosts, MockPost, MockUser, mockUsers } from '../mockData';
import LoadingGlobe from '../LoadingGlobe';
import CommentsModal from '../CommentsModal';

interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  skillsToTeach: string[];
  skillsToLearn: string[];
}

interface HomePageProps {
  user: User;
  onProfileClick: (userId?: string) => void;
  onSkillSwapRequest: (userId: string) => void;
}

type FeedFilter = 'all' | 'teaching' | 'learning' | 'achievements';

export default function HomePage({ user, onProfileClick, onSkillSwapRequest }: HomePageProps) {
  const [posts, setPosts] = useState<MockPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [filter, setFilter] = useState<FeedFilter>('all');
  const [commentsModalPost, setCommentsModalPost] = useState<MockPost | null>(null);
  const [requestedUsers, setRequestedUsers] = useState<Set<string>>(new Set());
  const [showLoadMore, setShowLoadMore] = useState(false);
  const [postsPerPage] = useState(5);

  // Generate more posts for different categories
  const generateCategoryPosts = (category: FeedFilter, count: number = 20) => {
    const categoryPosts = [];
    for (let i = 0; i < count; i++) {
      const author = mockUsers[Math.floor(Math.random() * mockUsers.length)];
      const postType = category === 'all' 
        ? ['teaching', 'learning', 'achievement', 'general'][Math.floor(Math.random() * 4)]
        : category === 'achievements' ? 'achievement' : category;
      
      categoryPosts.push({
        ...generateMockPosts(1, i)[0],
        type: postType as any,
        author,
        id: `${category}-post-${i}`
      });
    }
    return categoryPosts;
  };

  // Initialize posts based on filter
  useEffect(() => {
    const initialPosts = generateCategoryPosts(filter, 50);
    setPosts(initialPosts.slice(0, postsPerPage));
    setShowLoadMore(initialPosts.length > postsPerPage);
    setHasMore(true);
  }, [filter, postsPerPage]);

  // Load more posts when clicking Load More button
  const loadMorePosts = useCallback(async () => {
    if (loading) return;
    
    setLoading(true);
    
    // Show loading animation for 3 seconds
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const allPosts = generateCategoryPosts(filter, 50);
    const newPosts = allPosts.slice(posts.length, posts.length + postsPerPage);
    
    setPosts(prev => [...prev, ...newPosts]);
    setLoading(false);
    
    // Check if there are more posts to load
    if (posts.length + newPosts.length >= allPosts.length) {
      setShowLoadMore(false);
      setHasMore(false);
    }
  }, [loading, posts.length, filter, postsPerPage]);

  const toggleLike = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            liked: !post.liked,
            likes: post.liked ? post.likes - 1 : post.likes + 1
          }
        : post
    ));
  };

  const handleSkillSwapRequest = (authorId: string) => {
    setRequestedUsers(prev => new Set([...prev, authorId]));
    onSkillSwapRequest(authorId);
  };

  const getFilterIcon = (filterType: FeedFilter) => {
    switch (filterType) {
      case 'teaching':
        return '🎓';
      case 'learning':
        return '📚';
      case 'achievements':
        return '🏆';
      default:
        return '🌟';
    }
  };

  return (
    <div className="size-full bg-background overflow-y-auto scrollbar-hide">
      {/* Full width container - no max-width constraint */}
      <div className="w-full p-4 space-y-6">
        {/* Feed Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'All Posts' },
            { id: 'teaching', label: 'Teaching' },
            { id: 'learning', label: 'Learning' },
            { id: 'achievements', label: 'Achievements' }
          ].map((filterOption) => (
            <motion.button
              key={filterOption.id}
              onClick={() => setFilter(filterOption.id as FeedFilter)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
                filter === filterOption.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-card-foreground'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>{getFilterIcon(filterOption.id as FeedFilter)}</span>
              {filterOption.label}
            </motion.button>
          ))}
        </div>

        {/* Posts Feed - Full width */}
        <div className="space-y-6">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              className="bg-card rounded-xl border border-border p-6 space-y-4 w-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Post Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <motion.button
                    onClick={() => onProfileClick(post.author.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Avatar className="w-12 h-12 border-2 border-primary/20">
                      <AvatarImage src={post.author.avatar} alt={post.author.name} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {post.author.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                  </motion.button>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <motion.button
                        onClick={() => onProfileClick(post.author.id)}
                        className="hover:underline"
                        whileHover={{ scale: 1.02 }}
                      >
                        <h3 className="text-card-foreground truncate">
                          {post.author.name}
                        </h3>
                      </motion.button>
                      <Badge 
                        variant="secondary"
                        className={`text-xs ${
                          post.type === 'teaching' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                          post.type === 'learning' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                          post.type === 'achievement' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                          'bg-primary/20 text-primary border-primary/30'
                        }`}
                      >
                        {post.type === 'teaching' ? '🎓 Teaching' :
                         post.type === 'learning' ? '📚 Learning' :
                         post.type === 'achievement' ? '🏆 Achievement' :
                         '💭 General'}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin size={12} />
                        {post.author.location}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {post.timestamp}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Skill Swap Button */}
                {post.author.id !== user.id && (
                  <motion.button
                    onClick={() => handleSkillSwapRequest(post.author.id)}
                    disabled={requestedUsers.has(post.author.id)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-colors flex items-center gap-2 ${
                      requestedUsers.has(post.author.id)
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30 cursor-not-allowed'
                        : 'bg-primary text-primary-foreground hover:bg-primary/90'
                    }`}
                    whileHover={!requestedUsers.has(post.author.id) ? { scale: 1.05 } : {}}
                    whileTap={!requestedUsers.has(post.author.id) ? { scale: 0.95 } : {}}
                  >
                    <Users size={14} />
                    {requestedUsers.has(post.author.id) ? 'Requested' : 'Skill Swap'}
                  </motion.button>
                )}
              </div>

              {/* Post Content */}
              <div className="space-y-3">
                <p className="text-card-foreground leading-relaxed">
                  {post.content}
                </p>

                {/* Post Images */}
                {post.images && post.images.length > 0 && (
                  <div className={`grid gap-2 rounded-lg overflow-hidden ${
                    post.images.length === 1 ? 'grid-cols-1' :
                    post.images.length === 2 ? 'grid-cols-2' :
                    'grid-cols-2'
                  }`}>
                    {post.images.map((image, idx) => (
                      <motion.img
                        key={idx}
                        src={image}
                        alt=""
                        className={`w-full object-cover cursor-pointer ${
                          post.images!.length === 1 ? 'h-64' : 'h-32'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      />
                    ))}
                  </div>
                )}

                {/* Skills Tags */}
                {post.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {post.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="text-xs border-primary/30 text-primary"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              {/* Post Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-6">
                  {/* Like Button */}
                  <motion.button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-2 text-sm transition-colors ${
                      post.liked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      animate={post.liked ? { scale: [1, 1.2, 1] } : {}}
                      transition={{ duration: 0.3 }}
                    >
                      <Heart 
                        size={18} 
                        fill={post.liked ? 'currentColor' : 'none'}
                      />
                    </motion.div>
                    {post.likes}
                  </motion.button>

                  {/* Comment Button */}
                  <motion.button
                    onClick={() => setCommentsModalPost(post)}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-card-foreground transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <MessageCircle size={18} />
                    {post.comments.length}
                  </motion.button>

                  {/* Share Button */}
                  <motion.button
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-card-foreground transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Share2 size={18} />
                    Share
                  </motion.button>
                </div>

                {/* More Options */}
                <motion.button
                  className="p-2 text-muted-foreground hover:text-card-foreground hover:bg-muted rounded-full transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <MoreHorizontal size={18} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Loading Globe */}
        {loading && <LoadingGlobe />}

        {/* Load More Button */}
        {showLoadMore && !loading && (
          <div className="text-center py-8">
            <motion.button
              onClick={loadMorePosts}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Load More Posts
            </motion.button>
          </div>
        )}

        {/* End of Feed */}
        {!hasMore && posts.length > 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">You've reached the end! 🎉</p>
            <p className="text-sm text-muted-foreground mt-1">
              Check back later for more amazing skill swaps
            </p>
          </div>
        )}
      </div>

      {/* Comments Modal */}
      {commentsModalPost && (
        <CommentsModal
          post={commentsModalPost}
          isOpen={!!commentsModalPost}
          onClose={() => setCommentsModalPost(null)}
          onProfileClick={onProfileClick}
        />
      )}
    </div>
  );
}