export interface Workplace {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  current: boolean;
}

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  location: string;
  company: string;
  position: string;
  workplaces: Workplace[];
  experience: number;
  skillsToTeach: string[];
  skillsToLearn: string[];
  skillSwapCount: number;
  rating: number;
  reviewCount: number;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  youtubeUrl: string;
  customLink1Url: string;
  customLink2Url: string;
  achievements: string[];
  joinedDate: string;
  usernameChangedAt: string;
}

export interface SkillSwapRequest {
  id: string;
  requester: User;
  skillsToTeach: string[];
  skillsToLearn: string[];
  message?: string;
  createdAt: string;
}
