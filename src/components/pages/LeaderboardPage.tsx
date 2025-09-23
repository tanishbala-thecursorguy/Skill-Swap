import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, 
  Medal, 
  Award, 
  Star, 
  TrendingUp,
  Users,
  Zap,
  Target,
  Crown,
  ChevronUp,
  ChevronDown,
  Minus
} from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { generateMockLeaderboard, MockLeaderboardEntry } from '../mockData';

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<MockLeaderboardEntry[]>([]);
  const [timeFilter, setTimeFilter] = useState<'week' | 'month' | 'all'>('week');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLeaderboard(generateMockLeaderboard(20));
      setLoading(false);
    }, 1000);
  }, [timeFilter]);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-gray-500 font-bold text-sm">
          {rank}
        </span>;
    }
  };

  const getRankGradient = (rank: number) => {
    switch (rank) {
      case 1:
        return 'from-yellow-400 to-yellow-600';
      case 2:
        return 'from-gray-300 to-gray-500';
      case 3:
        return 'from-amber-400 to-amber-600';
      default:
        return 'from-gray-100 to-gray-200';
    }
  };

  const getRankBorder = (rank: number) => {
    switch (rank) {
      case 1:
        return 'border-yellow-400';
      case 2:
        return 'border-gray-300';
      case 3:
        return 'border-amber-400';
      default:
        return 'border-gray-200';
    }
  };

  const getRankChangeIcon = (change: number) => {
    if (change > 0) {
      return <ChevronUp className="w-4 h-4 text-green-500" />;
    } else if (change < 0) {
      return <ChevronDown className="w-4 h-4 text-red-500" />;
    } else {
      return <Minus className="w-4 h-4 text-gray-400" />;
    }
  };

  const getRankChangeColor = (change: number) => {
    if (change > 0) {
      return 'text-green-600 bg-green-50';
    } else if (change < 0) {
      return 'text-red-600 bg-red-50';
    } else {
      return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
        {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Leaderboard</h1>
              <p className="text-gray-600 mt-1">Top performers and skill champions</p>
        </div>
            <div className="flex items-center space-x-2">
              <Trophy className="w-8 h-8 text-yellow-500" />
            </div>
          </div>
            </div>
          </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Time Filter Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex space-x-1">
            {[
              { id: 'week', label: 'This Week' },
              { id: 'month', label: 'This Month' },
              { id: 'all', label: 'All Time' }
            ].map((tab) => (
              <Button
                key={tab.id}
                variant={timeFilter === tab.id ? 'default' : 'outline'}
                onClick={() => setTimeFilter(tab.id as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  timeFilter === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {tab.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="space-y-4">
          {loading ? (
            <div className="space-y-4">
              {[...Array(10)].map((_, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="animate-pulse">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-full" />
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded mb-2" />
                        <div className="h-3 bg-gray-200 rounded w-3/4" />
                      </div>
                      <div className="h-8 bg-gray-200 rounded w-20" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            leaderboard.map((entry, index) => {
              const rank = index + 1;
              const isTopThree = rank <= 3;

              return (
            <motion.div
                  key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
                  className={`bg-white rounded-xl shadow-sm border-2 overflow-hidden hover:shadow-lg transition-all duration-300 ${
                    isTopThree ? `border-${getRankBorder(rank).split('-')[1]}-400` : 'border-gray-200'
                  }`}
                >
                  {/* Top 3 Gradient Background */}
                  {isTopThree && (
                    <div className={`h-1 bg-gradient-to-r ${getRankGradient(rank)}`} />
                  )}

                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                {/* Rank */}
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          isTopThree ? `bg-gradient-to-r ${getRankGradient(rank)} text-white` : 'bg-gray-100'
                        }`}>
                          {getRankIcon(rank)}
                </div>

                {/* Avatar */}
                        <div className="relative">
                          <Avatar className="w-16 h-16">
                            <AvatarImage src={entry.avatar} />
                            <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-lg">
                              {entry.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                          {isTopThree && (
                            <div className={`absolute -top-1 -right-1 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center ${
                              rank === 1 ? 'bg-yellow-400' : rank === 2 ? 'bg-gray-300' : 'bg-amber-400'
                            }`}>
                              <span className="text-white text-xs font-bold">{rank}</span>
                            </div>
                    )}
                  </div>
                  
                        {/* User Info */}
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="text-lg font-bold text-gray-900">{entry.name}</h3>
                            {isTopThree && (
                              <Badge className={`text-xs px-2 py-1 rounded-full ${
                                rank === 1 ? 'bg-yellow-100 text-yellow-800' :
                                rank === 2 ? 'bg-gray-100 text-gray-800' :
                                'bg-amber-100 text-amber-800'
                              }`}>
                                #{rank}
                              </Badge>
                            )}
                  </div>
                          <p className="text-gray-600 text-sm mb-2">{entry.title}</p>
                          <div className="flex flex-wrap gap-1">
                            {entry.topSkills.slice(0, 3).map((skill, skillIndex) => (
                      <Badge
                                key={skillIndex}
                        variant="secondary"
                                className="bg-blue-50 text-blue-700 border-blue-200 text-xs px-2 py-1"
                      >
                        {skill}
                      </Badge>
                    ))}
                            {entry.topSkills.length > 3 && (
                              <Badge variant="secondary" className="bg-gray-50 text-gray-600 text-xs px-2 py-1">
                                +{entry.topSkills.length - 3} more
                              </Badge>
                            )}
                          </div>
                  </div>
                </div>

                {/* Stats */}
                      <div className="flex items-center space-x-6">
                        {/* Rank Change */}
                        <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${getRankChangeColor(entry.rankChange)}`}>
                          {getRankChangeIcon(entry.rankChange)}
                          <span>{Math.abs(entry.rankChange)}</span>
                        </div>

                        {/* Points */}
                        <div className="text-center">
                          <div className="flex items-center space-x-1 text-gray-500 mb-1">
                            <Target className="w-4 h-4" />
                            <span className="text-sm">Points</span>
                          </div>
                          <div className="text-xl font-bold text-gray-900">{entry.points.toLocaleString()}</div>
                        </div>

                        {/* Skill Swaps */}
                        <div className="text-center">
                          <div className="flex items-center space-x-1 text-gray-500 mb-1">
                            <Zap className="w-4 h-4" />
                            <span className="text-sm">Swaps</span>
                          </div>
                          <div className="text-xl font-bold text-gray-900">{entry.skillSwaps}</div>
                        </div>

                        {/* Rating */}
                        <div className="text-center">
                          <div className="flex items-center space-x-1 text-gray-500 mb-1">
                            <Star className="w-4 h-4" />
                            <span className="text-sm">Rating</span>
                          </div>
                          <div className="text-xl font-bold text-gray-900">{entry.rating}</div>
                        </div>

                        {/* View Profile Button */}
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-gray-300 text-gray-700 hover:bg-gray-50"
                        >
                          View Profile
                        </Button>
                      </div>
                </div>
              </div>
            </motion.div>
              );
            })
          )}
        </div>

        {/* Load More */}
        {!loading && leaderboard.length > 0 && (
          <div className="flex justify-center mt-8">
            <Button
              variant="outline"
              className="px-6 py-2 border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Load More
            </Button>
                </div>
        )}

        {/* Empty State */}
        {!loading && leaderboard.length === 0 && (
          <div className="text-center py-12">
            <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No data available</h3>
            <p className="text-gray-600">Try selecting a different time period</p>
            </div>
        )}
      </div>
    </div>
  );
}