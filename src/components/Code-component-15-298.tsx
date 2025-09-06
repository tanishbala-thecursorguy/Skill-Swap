import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Heart, 
  Send, 
  Reply,
  MoreHorizontal 
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { MockPost, MockComment } from './mockData';

interface CommentsModalProps {
  post: MockPost;
  isOpen: boolean;
  onClose: () => void;
  onProfileClick: (userId: string) => void;
}

export default function CommentsModal({ post, isOpen, onClose, onProfileClick }: CommentsModalProps) {
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState<MockComment[]>(post.comments);

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment: MockComment = {
      id: `comment-${Date.now()}`,
      author: {
        id: '1',
        name: 'You',
        username: 'you',
        email: 'you@example.com',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
        bio: '',
        location: '',
        company: '',
        position: '',
        experience: 0,
        skillsToTeach: [],
        skillsToLearn: [],
        skillSwapCount: 0,
        rating: 0,
        reviewCount: 0,
        achievements: [],
        joinedDate: '',
        followers: 0,
        following: 0
      },
      content: newComment,
      timestamp: 'Just now',
      likes: 0,
      liked: false
    };

    setComments(prev => [...prev, comment]);
    setNewComment('');
  };

  const toggleCommentLike = (commentId: string) => {
    setComments(prev => prev.map(comment => 
      comment.id === commentId 
        ? { 
            ...comment, 
            liked: !comment.liked,
            likes: comment.liked ? comment.likes - 1 : comment.likes + 1
          }
        : comment
    ));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className="w-full max-w-2xl max-h-[90vh] bg-card rounded-2xl border border-border overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10 border-2 border-primary/20">
                    <AvatarImage src={post.author.avatar} alt={post.author.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {post.author.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-card-foreground">{post.author.name}'s Post</h3>
                    <p className="text-sm text-muted-foreground">{comments.length} comments</p>
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="text-muted-foreground hover:text-card-foreground"
                >
                  <X size={20} />
                </Button>
              </div>

              {/* Post Content */}
              <div className="p-4 border-b border-border bg-muted/20">
                <p className="text-card-foreground leading-relaxed">
                  {post.content}
                </p>
              </div>

              {/* Comments List */}
              <div className="flex-1 overflow-y-auto max-h-96 p-4">
                {comments.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No comments yet</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Be the first to share your thoughts!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {comments.map((comment) => (
                      <motion.div
                        key={comment.id}
                        className="flex gap-3 group"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <motion.button
                          onClick={() => onProfileClick(comment.author.id)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={comment.author.avatar} alt={comment.author.name} />
                            <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                              {comment.author.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                        </motion.button>
                        
                        <div className="flex-1 min-w-0">
                          <div className="bg-muted rounded-2xl px-4 py-3">
                            <div className="flex items-center gap-2 mb-1">
                              <motion.button
                                onClick={() => onProfileClick(comment.author.id)}
                                className="text-sm text-card-foreground hover:underline"
                                whileHover={{ scale: 1.02 }}
                              >
                                {comment.author.name}
                              </motion.button>
                              <span className="text-xs text-muted-foreground">
                                {comment.timestamp}
                              </span>
                            </div>
                            <p className="text-sm text-card-foreground">
                              {comment.content}
                            </p>
                          </div>
                          
                          {/* Comment Actions */}
                          <div className="flex items-center gap-4 mt-2 px-2">
                            <motion.button
                              onClick={() => toggleCommentLike(comment.id)}
                              className={`flex items-center gap-1 text-xs transition-colors ${
                                comment.liked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'
                              }`}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Heart 
                                size={12} 
                                fill={comment.liked ? 'currentColor' : 'none'}
                              />
                              {comment.likes > 0 && comment.likes}
                            </motion.button>
                            
                            <button className="text-xs text-muted-foreground hover:text-card-foreground transition-colors">
                              <Reply size={12} className="inline mr-1" />
                              Reply
                            </button>
                            
                            <button className="text-xs text-muted-foreground hover:text-card-foreground transition-colors opacity-0 group-hover:opacity-100">
                              <MoreHorizontal size={12} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Comment Input */}
              <div className="p-4 border-t border-border">
                <form onSubmit={handleSubmitComment} className="flex gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face" alt="You" />
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                      You
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 flex gap-2">
                    <Input
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Write a comment..."
                      className="flex-1 rounded-full bg-muted border-border text-card-foreground"
                    />
                    
                    <motion.button
                      type="submit"
                      disabled={!newComment.trim()}
                      className={`p-2 rounded-full transition-all ${
                        newComment.trim()
                          ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                          : 'bg-muted text-muted-foreground cursor-not-allowed'
                      }`}
                      whileHover={newComment.trim() ? { scale: 1.05 } : {}}
                      whileTap={newComment.trim() ? { scale: 0.95 } : {}}
                    >
                      <Send size={16} />
                    </motion.button>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}