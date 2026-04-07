/**
 * Shared TypeScript types and interfaces
 */

import { IUser } from '@/models/User';
import { IProject } from '@/models/Project';
import { IOpportunity } from '@/models/Opportunity';
import { IFeedPost } from '@/models/FeedPost';
import { IConversation } from '@/models/Conversation';
import { IMessage } from '@/models/Message';
import { INotification } from '@/models/Notification';
import { ITask } from '@/models/Task';

// Re-export model interfaces
export type {
  IUser,
  IProject,
  IOpportunity,
  IFeedPost,
  IConversation,
  IMessage,
  INotification,
  ITask,
};

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Populated types (with referenced documents)
export interface PopulatedProject extends Omit<IProject, 'owner' | 'members'> {
  owner: IUser;
  members: Array<{
    user: IUser;
    role: string;
    joinedAt: Date;
  }>;
}

export interface PopulatedFeedPost extends Omit<IFeedPost, 'author' | 'comments'> {
  author: IUser;
  comments: Array<{
    user: IUser;
    content: string;
    createdAt: Date;
  }>;
}

export interface PopulatedNotification extends Omit<INotification, 'relatedUser'> {
  relatedUser?: IUser;
}

// Form data types
export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  username: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface ProfileUpdateData {
  name?: string;
  bio?: string;
  skills?: string[];
  techStack?: string[];
  interests?: string[];
  githubProfile?: string;
  linkedinProfile?: string;
  portfolioUrl?: string;
}

export interface ProjectFormData {
  title: string;
  description: string;
  techStack: string[];
  status: 'Ideation' | 'InProgress' | 'Completed';
  lookingForRoles: string[];
  isRecruiting: boolean;
  githubRepo?: string;
  liveUrl?: string;
  tags: string[];
}

export interface OpportunityFormData {
  title: string;
  description: string;
  category: 'Teammates' | 'Hiring' | 'Hackathon';
  requiredSkills: string[];
  techStack: string[];
  location?: string;
  isRemote: boolean;
}

// Filter types
export interface ProjectFilters {
  techStack?: string[];
  status?: string;
  isRecruiting?: boolean;
  search?: string;
}

export interface OpportunityFilters {
  category?: string;
  techStack?: string[];
  isRemote?: boolean;
  search?: string;
}

export interface UserSearchFilters {
  skills?: string[];
  techStack?: string[];
  search?: string;
}
