// Mock data for the Skill-Swap application

export interface MockUser {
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
  followers: number;
  following: number;
}

export interface MockPost {
  id: string;
  author: MockUser;
  content: string;
  images?: string[];
  skills: string[];
  type: 'teaching' | 'learning' | 'achievement' | 'general';
  likes: number;
  comments: MockComment[];
  timestamp: string;
  liked: boolean;
}

export interface MockComment {
  id: string;
  author: MockUser;
  content: string;
  timestamp: string;
  likes: number;
  liked: boolean;
}

export interface MockTeam {
  id: string;
  name: string;
  description: string;
  skills: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  members: number;
  duration: string;
  rating: number;
  participants: MockUser[];
}

export interface MockEvent {
  id: string;
  title: string;
  description: string;
  type: 'workshop' | 'conference' | 'meetup' | 'webinar';
  date: string;
  time: string;
  location: string;
  attendees: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  organizer: MockUser;
}

export interface MockLeaderboardEntry {
  id: string;
  name: string;
  title: string;
  avatar: string;
  points: number;
  skillSwaps: number;
  rating: number;
  rankChange: number;
  topSkills: string[];
}

export interface MockChat {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: Date;
  isOnline: boolean;
  messages: MockMessage[];
}

export interface MockMessage {
  id: string;
  content: string;
  sender: string;
  timestamp: Date;
  isRead: boolean;
}

export const mockUsers: MockUser[] = [
  {
    id: '1',
    name: 'Alex Chen',
    username: 'alexchen',
    email: 'alex.chen@skillswap.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    bio: 'Full-stack developer passionate about AI and machine learning. Love teaching others and learning new technologies.',
    location: 'San Francisco, CA',
    company: 'TechCorp Inc.',
    position: 'Senior Software Engineer',
    experience: 5,
    skillsToTeach: ['React', 'Node.js', 'Python', 'Machine Learning'],
    skillsToLearn: ['Blockchain', 'Mobile Development', 'UI/UX Design', 'Data Science'],
    skillSwapCount: 47,
    rating: 4.8,
    reviewCount: 23,
    githubUrl: 'https://github.com/alexchen',
    linkedinUrl: 'https://linkedin.com/in/alexchen',
    portfolioUrl: 'https://alexchen.dev',
    achievements: ['Top Contributor', 'Mentor of the Month', '100+ Skill Swaps'],
    joinedDate: '2023-01-15',
    followers: 234,
    following: 189
  },
  {
    id: '2',
    name: 'Sarah Kim',
    username: 'sarahk',
    email: 'sarah@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b2f0977c?w=150&h=150&fit=crop&crop=face',
    bio: 'Frontend specialist with 6+ years of experience. Love creating beautiful and accessible user interfaces.',
    location: 'Seattle, WA',
    company: 'Microsoft',
    position: 'Senior Frontend Engineer',
    experience: 6,
    skillsToTeach: ['React', 'TypeScript', 'UI/UX Design', 'CSS'],
    skillsToLearn: ['Backend Development', 'DevOps', 'Cloud Computing'],
    skillSwapCount: 89,
    rating: 4.9,
    reviewCount: 47,
    githubUrl: 'https://github.com/sarahk',
    linkedinUrl: 'https://linkedin.com/in/sarahkim',
    achievements: ['Top Contributor', 'Expert Mentor', 'UI/UX Guru'],
    joinedDate: '2022-08-10',
    followers: 456,
    following: 321
  },
  {
    id: '3',
    name: 'David Chen',
    username: 'davidc',
    email: 'david@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    bio: 'Mobile app developer and startup founder. Built 15+ apps with millions of downloads.',
    location: 'Austin, TX',
    company: 'Mobile Innovations',
    position: 'CTO & Co-founder',
    experience: 7,
    skillsToTeach: ['Flutter', 'React Native', 'iOS', 'Android'],
    skillsToLearn: ['AI/ML', 'Blockchain', 'Web3'],
    skillSwapCount: 76,
    rating: 4.8,
    reviewCount: 42,
    githubUrl: 'https://github.com/davidchen',
    linkedinUrl: 'https://linkedin.com/in/davidchen',
    portfolioUrl: 'https://davidchen.app',
    achievements: ['Mobile Expert', 'Startup Success', '50+ Skill Swaps'],
    joinedDate: '2022-06-15',
    followers: 678,
    following: 234
  },
  {
    id: '4',
    name: 'Emma Rodriguez',
    username: 'emmar',
    email: 'emma@example.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    bio: 'AI/ML engineer working on cutting-edge machine learning solutions. PhD in Computer Science.',
    location: 'Boston, MA',
    company: 'AI Research Labs',
    position: 'Senior ML Engineer',
    experience: 8,
    skillsToTeach: ['Python', 'Machine Learning', 'Data Science', 'TensorFlow'],
    skillsToLearn: ['Frontend Development', 'Mobile Development', 'UI/UX'],
    skillSwapCount: 67,
    rating: 4.9,
    reviewCount: 35,
    githubUrl: 'https://github.com/emmarodriguez',
    linkedinUrl: 'https://linkedin.com/in/emmarodriguez',
    achievements: ['AI Expert', 'Research Pioneer', 'Data Wizard'],
    joinedDate: '2022-11-20',
    followers: 892,
    following: 156
  },
  {
    id: '5',
    name: 'Michael Brown',
    username: 'mikeb',
    email: 'mike@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    bio: 'Backend architect specializing in scalable systems and cloud infrastructure.',
    location: 'Denver, CO',
    company: 'CloudTech Solutions',
    position: 'Principal Architect',
    experience: 10,
    skillsToTeach: ['Java', 'System Design', 'AWS', 'Microservices'],
    skillsToLearn: ['Frontend Frameworks', 'UI/UX Design', 'Mobile Development'],
    skillSwapCount: 54,
    rating: 4.7,
    reviewCount: 29,
    githubUrl: 'https://github.com/michaelbrown',
    linkedinUrl: 'https://linkedin.com/in/michaelbrown',
    achievements: ['Backend Master', 'Cloud Expert', 'System Architect'],
    joinedDate: '2023-01-05',
    followers: 445,
    following: 278
  },
  {
    id: '6',
    name: 'Lisa Wang',
    username: 'lisaw',
    email: 'lisa@example.com',
    avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face',
    bio: 'Creative director and UX designer passionate about creating delightful user experiences.',
    location: 'Los Angeles, CA',
    company: 'Design Studio',
    position: 'Creative Director',
    experience: 6,
    skillsToTeach: ['UI/UX Design', 'Figma', 'Design Systems', 'Prototyping'],
    skillsToLearn: ['Frontend Development', 'Animation', 'Game Design'],
    skillSwapCount: 43,
    rating: 4.8,
    reviewCount: 24,
    githubUrl: 'https://github.com/lisawang',
    linkedinUrl: 'https://linkedin.com/in/lisawang',
    portfolioUrl: 'https://lisawang.design',
    achievements: ['Design Guru', 'Creative Visionary', 'UX Expert'],
    joinedDate: '2023-03-12',
    followers: 567,
    following: 345
  }
];

export const generateMockPosts = (count: number, startIndex: number = 0): MockPost[] => {
  const postTypes: MockPost['type'][] = ['teaching', 'learning', 'achievement', 'general'];
  const posts: MockPost[] = [];

  for (let i = 0; i < count; i++) {
    const author = mockUsers[Math.floor(Math.random() * mockUsers.length)];
    const type = postTypes[Math.floor(Math.random() * postTypes.length)];
    const skillsCount = Math.floor(Math.random() * 3) + 1;
    const skills = author.skillsToTeach.slice(0, skillsCount);

    const postContent = generatePostContent(type, author);
    const hasImages = Math.random() > 0.6;
    
    posts.push({
      id: `post-${startIndex + i}`,
      author,
      content: postContent,
      images: hasImages ? generateMockImages() : undefined,
      skills,
      type,
      likes: Math.floor(Math.random() * 50) + 5,
      comments: generateMockComments(Math.floor(Math.random() * 8) + 2),
      timestamp: generateTimestamp(i),
      liked: Math.random() > 0.7
    });
  }

  return posts;
};

const generatePostContent = (type: MockPost['type'], author: MockUser): string => {
  const contents = {
    teaching: [
      `Just finished creating a comprehensive ${author.skillsToTeach[0]} tutorial series! Happy to share my knowledge with anyone looking to learn. The journey from beginner to advanced can be challenging, but with the right guidance, it's definitely achievable. Who's interested in diving deep into ${author.skillsToTeach[0]}? 🚀`,
      `Excited to offer mentorship in ${author.skillsToTeach[0]}! I've been working with this technology for ${author.experience} years and love helping others master it. From fundamentals to advanced concepts, I'll help you build real-world projects. Drop me a message if you're ready to level up! 💡`,
      `Created a new project template for ${author.skillsToTeach[0]} beginners! It includes best practices, proper folder structure, and detailed comments. Perfect for anyone starting their ${author.skillsToTeach[0]} journey. Available for skill swap sessions! 📚`
    ],
    learning: [
      `Looking to expand my skillset in ${author.skillsToLearn[0]}! I'm particularly interested in learning best practices and real-world applications. If anyone has experience with ${author.skillsToLearn[0]}, I'd love to connect and potentially set up some skill swap sessions. I can teach ${author.skillsToTeach[0]} in return! 🤝`,
      `Eager to dive into ${author.skillsToLearn[0]}! I've been exploring the fundamentals, but I'd really benefit from hands-on guidance and mentorship. Happy to share my expertise in ${author.skillsToTeach[0]} as part of a skill exchange. Any takers? 🌱`,
      `Starting my ${author.skillsToLearn[0]} learning journey! Looking for study partners or mentors who can guide me through the process. I have solid experience in ${author.skillsToTeach[0]} that I'd be happy to share. Let's grow together! 📈`
    ],
    achievement: [
      `🎉 Just completed my ${Math.floor(Math.random() * 20) + 5}th skill swap session! This community has been incredible for my professional growth. Successfully learned ${author.skillsToLearn[0]} basics and helped someone master ${author.skillsToTeach[0]}. The knowledge exchange here is truly amazing!`,
      `Milestone achieved! 🏆 Just hit ${author.skillSwapCount} successful skill swaps on the platform! Each session has been a unique learning experience. Special thanks to everyone who's been part of this journey. Ready for the next ${author.skillSwapCount} swaps! Who's in?`,
      `Big win! 🚀 Just launched my first project using skills I learned through skill swaps here. The ${author.skillsToLearn[0]} knowledge I gained has been invaluable. This platform truly works - thank you to all my amazing swap partners!`
    ],
    general: [
      `The power of peer-to-peer learning never ceases to amaze me! 💭 Every skill swap session brings new perspectives and approaches I hadn't considered. Today's session on ${author.skillsToTeach[0]} turned into a fantastic discussion about industry trends and future technologies. Love this community!`,
      `Reflection: ${author.experience} years in tech and I'm still learning every day! 🤔 The skill swap approach has reinvigorated my passion for continuous learning. There's something special about teaching while learning - it creates this beautiful cycle of knowledge sharing. What's your favorite part about skill swapping?`,
      `Weekend project success! ✨ Combined my ${author.skillsToTeach[0]} expertise with newly learned ${author.skillsToLearn[0]} concepts. The result exceeded my expectations! This is why I love the skill swap community - it pushes you to experiment and grow. What are you working on this weekend?`
    ]
  };

  const typeContents = contents[type];
  return typeContents[Math.floor(Math.random() * typeContents.length)];
};

const generateMockImages = (): string[] => {
  const imageCategories = [
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop', // Code/tech
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop', // Code screen
    'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&h=400&fit=crop', // Development
    'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=600&h=400&fit=crop', // Programming
    'https://images.unsplash.com/photo-1580894894513-541e068a3e2b?w=600&h=400&fit=crop', // Computer setup
    'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop'  // Tech workspace
  ];

  const count = Math.floor(Math.random() * 3) + 1;
  return Array.from({ length: count }, () => 
    imageCategories[Math.floor(Math.random() * imageCategories.length)]
  );
};

const generateMockComments = (count: number): MockComment[] => {
  const comments: MockComment[] = [];
  const commentTemplates = [
    "Great post! I'd love to learn more about this.",
    "This is exactly what I've been looking for. Can we connect?",
    "Thanks for sharing your insights! Very helpful.",
    "Interesting perspective. I have some experience with this too.",
    "Would you be interested in a skill swap session?",
    "Amazing work! Keep sharing your knowledge.",
    "This reminds me of a project I worked on recently.",
    "Love seeing the community grow with posts like this!"
  ];

  for (let i = 0; i < count; i++) {
    const author = mockUsers[Math.floor(Math.random() * mockUsers.length)];
    comments.push({
      id: `comment-${Math.random().toString(36).substr(2, 9)}`,
      author,
      content: commentTemplates[Math.floor(Math.random() * commentTemplates.length)],
      timestamp: generateTimestamp(i * 2),
      likes: Math.floor(Math.random() * 10),
      liked: Math.random() > 0.8
    });
  }

  return comments;
};

const generateTimestamp = (index: number): string => {
  const now = new Date();
  const timeAgo = new Date(now.getTime() - (index * 2 + Math.random() * 60) * 60 * 1000);
  
  const diff = now.getTime() - timeAgo.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return 'Just now';
};

export const getUserById = (id: string): MockUser | undefined => {
  return mockUsers.find(user => user.id === id);
};

export const generateMockTeams = (count: number): MockTeam[] => {
  const teams: MockTeam[] = [];
  const teamNames = [
    'React Masters', 'Python Pioneers', 'Design Thinkers', 'Data Science Squad',
    'AI Innovators', 'Web Dev Warriors', 'Mobile Mavericks', 'DevOps Dynamos',
    'UI/UX Unicorns', 'Blockchain Builders', 'Cloud Champions', 'Security Squad'
  ];
  
  const difficulties: ('beginner' | 'intermediate' | 'advanced')[] = ['beginner', 'intermediate', 'advanced'];
  
  for (let i = 0; i < count; i++) {
    const participants = mockUsers.slice(0, Math.floor(Math.random() * 5) + 3);
    teams.push({
      id: `team-${i}`,
      name: teamNames[i % teamNames.length],
      description: `Learn ${teamNames[i % teamNames.length].toLowerCase()} together in this collaborative team.`,
      skills: ['React', 'JavaScript', 'TypeScript', 'Node.js'].slice(0, Math.floor(Math.random() * 4) + 1),
      difficulty: difficulties[Math.floor(Math.random() * difficulties.length)],
      members: Math.floor(Math.random() * 50) + 10,
      duration: `${Math.floor(Math.random() * 8) + 4} weeks`,
      rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
      participants
    });
  }
  
  return teams;
};

export const generateMockEvents = (count: number): MockEvent[] => {
  const events: MockEvent[] = [];
  const eventTypes: ('workshop' | 'conference' | 'meetup' | 'webinar')[] = ['workshop', 'conference', 'meetup', 'webinar'];
  const difficulties: ('beginner' | 'intermediate' | 'advanced')[] = ['beginner', 'intermediate', 'advanced'];
  
  for (let i = 0; i < count; i++) {
    const organizer = mockUsers[Math.floor(Math.random() * mockUsers.length)];
    const eventDate = new Date();
    eventDate.setDate(eventDate.getDate() + Math.floor(Math.random() * 30));
    
    events.push({
      id: `event-${i}`,
      title: `${eventTypes[i % eventTypes.length].charAt(0).toUpperCase() + eventTypes[i % eventTypes.length].slice(1)}: Advanced React Patterns`,
      description: `Join us for an in-depth session on React patterns and best practices.`,
      type: eventTypes[i % eventTypes.length],
      date: eventDate.toISOString().split('T')[0],
      time: `${Math.floor(Math.random() * 12) + 9}:00`,
      location: 'Virtual Event',
      attendees: Math.floor(Math.random() * 100) + 20,
      difficulty: difficulties[Math.floor(Math.random() * difficulties.length)],
      organizer
    });
  }
  
  return events;
};

export const generateMockLeaderboard = (count: number): MockLeaderboardEntry[] => {
  const entries: MockLeaderboardEntry[] = [];
  
  for (let i = 0; i < count; i++) {
    const user = mockUsers[i % mockUsers.length];
    entries.push({
      id: user.id,
      name: user.name,
      title: user.position,
      avatar: user.avatar,
      points: Math.floor(Math.random() * 5000) + 1000,
      skillSwaps: Math.floor(Math.random() * 100) + 10,
      rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
      rankChange: Math.floor(Math.random() * 21) - 10, // -10 to +10
      topSkills: user.skillsToTeach.slice(0, 3)
    });
  }
  
  return entries.sort((a, b) => b.points - a.points);
};

export const generateMockChats = (count: number): MockChat[] => {
  const chats: MockChat[] = [];
  
  for (let i = 0; i < count; i++) {
    const user = mockUsers[i % mockUsers.length];
    const messages: MockMessage[] = [];
    
    // Generate some mock messages
    for (let j = 0; j < Math.floor(Math.random() * 5) + 1; j++) {
      messages.push({
        id: `msg-${i}-${j}`,
        content: `Message ${j + 1} from ${user.name}`,
        sender: Math.random() > 0.5 ? 'current-user' : user.id,
        timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
        isRead: Math.random() > 0.3
      });
    }
    
    chats.push({
      id: `chat-${i}`,
      name: user.name,
      avatar: user.avatar,
      lastMessage: messages[messages.length - 1]?.content || 'No messages yet',
      lastMessageTime: messages[messages.length - 1]?.timestamp || new Date(),
      isOnline: Math.random() > 0.5,
      messages
    });
  }
  
  return chats;
};