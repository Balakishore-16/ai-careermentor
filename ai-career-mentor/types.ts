
export interface Skill {
  name: string;
  level: number; // 0-100
}

export interface LearningObjective {
  id: string;
  text: string;
  completed: boolean;
}

export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  learningObjectives: LearningObjective[];
  relatedTags: string[]; // Added to link steps to resources
}

export interface DomainProfile {
  domainName: string;
  roadmap: RoadmapStep[];
  progress: { [key: string]: number };
  skills: Skill[];
}

export interface User {
  id: string;
  name: string;
  college: string;
  stage: string; // Changed from 'year'
  domainProfiles: DomainProfile[];
  activeDomain: string; // The name of the currently active domain
  completed_projects: Project[];
  xp_points: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  skills: string[];
  xp: number;
}

export interface Course {
  id: string;
  title: string;
  // FIX: Added 'Udacity' to the union type to allow it as a valid platform.
  platform: 'Coursera' | 'NPTEL' | 'YouTube' | 'Udemy' | 'Other' | 'freeCodeCamp' | 'edX' | 'Udacity';
  domain: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  url: string;
  cost: 'Free' | 'Paid';
  tags: string[]; // Added for contextual filtering
}

export interface Internship {
  id: string;
  title: string;
  company: 'Internshala' | 'LinkedIn' | 'Other';
  domain: string;
  duration: string;
  stipend: string;
  url: string;
  tags: string[];
}

export interface Message {
  sender: 'user' | 'ai';
  text: string;
  context?: { [key: string]: any };
}

export enum View {
  Dashboard = 'dashboard',
  Roadmap = 'roadmap',
  Projects = 'projects',
  Productivity = 'productivity',
  Analytics = 'analytics'
}
