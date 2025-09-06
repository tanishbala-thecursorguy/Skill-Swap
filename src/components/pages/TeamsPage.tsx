import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Calendar, 
  Clock, 
  MapPin, 
  Star, 
  Plus,
  ExternalLink,
  X,
  Video,
  Globe,
  MessageCircle
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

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
  skills: string[];
  members: number;
  maxMembers: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  meetingTime: string;
  meetingLink: string;
  location: 'Virtual' | 'In-Person';
  image: string;
  mentor: {
    name: string;
    avatar: string;
    rating: number;
  };
  joined?: boolean;
}

interface TeamsPageProps {
  user: User;
  onProfileClick: (userId: string) => void;
  onOpenTeamChat?: (team: Team) => void;
}

const mockTeams: Team[] = [
  {
    id: '1',
    name: 'React Fundamentals Study Group',
    description: 'Learn React from scratch with hands-on projects and weekly coding sessions. Perfect for beginners!',
    skills: ['React', 'JavaScript', 'HTML/CSS'],
    members: 12,
    maxMembers: 15,
    level: 'Beginner',
    meetingTime: 'Saturdays 2:00 PM PST',
    meetingLink: 'https://meet.google.com/abc-defg-hij',
    location: 'Virtual',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=200&fit=crop',
    mentor: {
      name: 'Sarah Kim',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b2f0977c?w=50&h=50&fit=crop&crop=face',
      rating: 4.9
    }
  },
  {
    id: '2',
    name: 'Advanced Node.js Developers',
    description: 'Deep dive into Node.js architecture, microservices, and scalable backend development.',
    skills: ['Node.js', 'Express', 'MongoDB', 'Docker'],
    members: 8,
    maxMembers: 10,
    level: 'Advanced',
    meetingTime: 'Wednesdays 6:00 PM EST',
    meetingLink: 'https://meet.google.com/xyz-uvwx-rst',
    location: 'Virtual',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=200&fit=crop',
    mentor: {
      name: 'Michael Brown',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face',
      rating: 4.7
    }
  },
  {
    id: '3',
    name: 'UI/UX Design Workshop',
    description: 'Master design principles, user research, and modern design tools like Figma and Adobe XD.',
    skills: ['UI/UX', 'Figma', 'Design Systems', 'User Research'],
    members: 15,
    maxMembers: 20,
    level: 'Intermediate',
    meetingTime: 'Sundays 10:00 AM PST',
    meetingLink: 'https://meet.google.com/design-workshop-123',
    location: 'Virtual',
    image: 'https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=400&h=200&fit=crop',
    mentor: {
      name: 'Lisa Wang',
      avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=50&h=50&fit=crop&crop=face',
      rating: 4.8
    }
  },
  {
    id: '4',
    name: 'Machine Learning Study Circle',
    description: 'Explore ML algorithms, data preprocessing, and build real-world AI applications together.',
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'Data Science'],
    members: 6,
    maxMembers: 12,
    level: 'Intermediate',
    meetingTime: 'Tuesdays 7:00 PM EST',
    meetingLink: 'https://meet.google.com/ml-study-456',
    location: 'Virtual',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=200&fit=crop',
    mentor: {
      name: 'Emma Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face',
      rating: 4.9
    }
  }
];

export default function TeamsPage({ user, onProfileClick, onOpenTeamChat }: TeamsPageProps) {
  const [teams, setTeams] = useState<Team[]>(mockTeams);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newTeam, setNewTeam] = useState({
    name: '',
    description: '',
    skills: '',
    maxMembers: '',
    level: 'Beginner' as Team['level'],
    meetingTime: '',
    meetingLink: '',
    location: 'Virtual' as Team['location']
  });

  const handleJoinTeam = (teamId: string) => {
    setTeams(prev => prev.map(team => 
      team.id === teamId 
        ? { ...team, joined: true, members: team.members + 1 }
        : team
    ));
  };

  const handleViewTeam = (team: Team) => {
    setSelectedTeam(team);
  };

  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();
    
    const team: Team = {
      id: Date.now().toString(),
      name: newTeam.name,
      description: newTeam.description,
      skills: newTeam.skills.split(',').map(s => s.trim()),
      members: 1,
      maxMembers: parseInt(newTeam.maxMembers),
      level: newTeam.level,
      meetingTime: newTeam.meetingTime,
      meetingLink: newTeam.meetingLink,
      location: newTeam.location,
      image: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000000)}?w=400&h=200&fit=crop`,
      mentor: {
        name: user.name,
        avatar: user.avatar,
        rating: 4.5
      },
      joined: true
    };

    setTeams(prev => [team, ...prev]);
    setShowCreateModal(false);
    setNewTeam({
      name: '',
      description: '',
      skills: '',
      maxMembers: '',
      level: 'Beginner',
      meetingTime: '',
      meetingLink: '',
      location: 'Virtual'
    });
  };

  const filteredTeams = teams.filter(team =>
    team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    team.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="size-full bg-background overflow-y-auto scrollbar-hide">
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl text-card-foreground">Study Teams</h1>
            <p className="text-muted-foreground">Join collaborative learning groups</p>
          </div>
          
          <motion.button
            onClick={() => setShowCreateModal(true)}
            className="p-3 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Plus size={20} />
          </motion.button>
        </div>

        {/* Search */}
        <div className="relative">
          <Input
            placeholder="Search teams or skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-4"
          />
        </div>

        {/* Teams Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredTeams.map((team) => (
            <motion.div
              key={team.id}
              className="bg-card rounded-xl border border-border overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              {/* Team Image */}
              <div className="h-32 bg-gradient-to-r from-primary/20 to-primary/10 relative overflow-hidden">
                <img 
                  src={team.image} 
                  alt={team.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2">
                  <Badge 
                    variant="secondary" 
                    className={`${
                      team.level === 'Beginner' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                      team.level === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                      'bg-red-500/20 text-red-400 border-red-500/30'
                    }`}
                  >
                    {team.level}
                  </Badge>
                </div>
              </div>

              <div className="p-4 space-y-4">
                {/* Team Info */}
                <div>
                  <h3 className="text-lg text-card-foreground mb-2">{team.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {team.description}
                  </p>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-1">
                  {team.skills.slice(0, 3).map((skill) => (
                    <Badge key={skill} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {team.skills.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{team.skills.length - 3}
                    </Badge>
                  )}
                </div>

                {/* Team Stats */}
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Users size={14} />
                      {team.members}/{team.maxMembers}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {team.meetingTime.split(' ')[1]}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <Avatar className="w-5 h-5">
                      <AvatarImage src={team.mentor.avatar} alt={team.mentor.name} />
                      <AvatarFallback className="text-xs">
                        {team.mentor.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <Star size={12} className="text-yellow-500 fill-current" />
                    <span>{team.mentor.rating}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  {team.joined ? (
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleViewTeam(team)}
                        className="flex-1 bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30"
                      >
                        <Video size={16} className="mr-2" />
                        View Details
                      </Button>
                      <Button
                        onClick={() => onOpenTeamChat?.(team)}
                        className="px-3 bg-primary/20 text-primary border border-primary/30 hover:bg-primary/30"
                      >
                        <MessageCircle size={16} />
                      </Button>
                    </div>
                  ) : (
                    <>
                      <Button
                        onClick={() => handleJoinTeam(team.id)}
                        disabled={team.members >= team.maxMembers}
                        className="flex-1"
                      >
                        <Users size={16} className="mr-2" />
                        {team.members >= team.maxMembers ? 'Full' : 'Join Team'}
                      </Button>
                      <Button
                        onClick={() => handleViewTeam(team)}
                        variant="outline"
                        className="px-3"
                      >
                        <ExternalLink size={16} />
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Team Details Modal */}
      {selectedTeam && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            className="bg-card rounded-2xl border border-border p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl text-card-foreground">{selectedTeam.name}</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedTeam(null)}
              >
                <X size={18} />
              </Button>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {selectedTeam.description}
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar size={16} className="text-primary" />
                  <span className="text-card-foreground">{selectedTeam.meetingTime}</span>
                </div>
                
                <div className="flex items-center gap-2 text-sm">
                  <MapPin size={16} className="text-primary" />
                  <span className="text-card-foreground">{selectedTeam.location}</span>
                </div>
                
                <div className="flex items-center gap-2 text-sm">
                  <Users size={16} className="text-primary" />
                  <span className="text-card-foreground">
                    {selectedTeam.members}/{selectedTeam.maxMembers} members
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-card-foreground mb-2">Skills Covered:</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedTeam.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={selectedTeam.mentor.avatar} alt={selectedTeam.mentor.name} />
                  <AvatarFallback>
                    {selectedTeam.mentor.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-card-foreground">Mentor: {selectedTeam.mentor.name}</p>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star size={12} className="text-yellow-500 fill-current" />
                    {selectedTeam.mentor.rating} rating
                  </div>
                </div>
              </div>

              {selectedTeam.joined && (
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                  <h4 className="text-primary mb-2 flex items-center gap-2">
                    <Video size={16} />
                    Meeting Link
                  </h4>
                  <a
                    href={selectedTeam.meetingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline break-all"
                  >
                    {selectedTeam.meetingLink}
                  </a>
                </div>
              )}
            </div>

            {!selectedTeam.joined && (
              <div className="flex gap-2 mt-6">
                <Button
                  onClick={() => {
                    handleJoinTeam(selectedTeam.id);
                    setSelectedTeam(null);
                  }}
                  disabled={selectedTeam.members >= selectedTeam.maxMembers}
                  className="flex-1"
                >
                  <Users size={16} className="mr-2" />
                  {selectedTeam.members >= selectedTeam.maxMembers ? 'Team Full' : 'Join Team'}
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      )}

      {/* Create Team Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            className="bg-card rounded-2xl border border-border p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl text-card-foreground">Create New Team</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowCreateModal(false)}
              >
                <X size={18} />
              </Button>
            </div>

            <form onSubmit={handleCreateTeam} className="space-y-4">
              <div>
                <label className="block text-sm text-card-foreground mb-2">Team Name</label>
                <Input
                  value={newTeam.name}
                  onChange={(e) => setNewTeam(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter team name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-card-foreground mb-2">Description</label>
                <Textarea
                  value={newTeam.description}
                  onChange={(e) => setNewTeam(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe your team's goals and activities"
                  rows={3}
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-card-foreground mb-2">Skills (comma separated)</label>
                <Input
                  value={newTeam.skills}
                  onChange={(e) => setNewTeam(prev => ({ ...prev, skills: e.target.value }))}
                  placeholder="React, JavaScript, CSS"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-card-foreground mb-2">Max Members</label>
                  <Input
                    type="number"
                    value={newTeam.maxMembers}
                    onChange={(e) => setNewTeam(prev => ({ ...prev, maxMembers: e.target.value }))}
                    placeholder="15"
                    min="2"
                    max="50"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-card-foreground mb-2">Level</label>
                  <Select value={newTeam.level} onValueChange={(value: Team['level']) => setNewTeam(prev => ({ ...prev, level: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-card-foreground mb-2">Meeting Time</label>
                <Input
                  value={newTeam.meetingTime}
                  onChange={(e) => setNewTeam(prev => ({ ...prev, meetingTime: e.target.value }))}
                  placeholder="Saturdays 2:00 PM PST"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-card-foreground mb-2">Meeting Link</label>
                <Input
                  type="url"
                  value={newTeam.meetingLink}
                  onChange={(e) => setNewTeam(prev => ({ ...prev, meetingLink: e.target.value }))}
                  placeholder="https://meet.google.com/..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-card-foreground mb-2">Location</label>
                <Select value={newTeam.location} onValueChange={(value: Team['location']) => setNewTeam(prev => ({ ...prev, location: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Virtual">Virtual</SelectItem>
                    <SelectItem value="In-Person">In-Person</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1"
                >
                  Create Team
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}