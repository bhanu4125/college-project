export type UserRole = 'senior' | 'fresher';
export type UserDepartment = 'CSE' | 'ECE' | 'ME' | 'EE' | 'IT' | 'CE' | 'OTHER';
export type ProjectStatus = 'draft' | 'published' | 'archived';
export type ProjectCategory = 'web' | 'mobile' | 'ml' | 'ai' | 'backend' | 'devops' | 'blockchain' | 'other';
export type BlockType = 'challenge' | 'tip' | 'structure' | 'lesson';

export interface Profile {
  id: string;
  username: string;
  full_name: string;
  avatar_url: string | null;
  role: UserRole;
  department: UserDepartment;
  bio: string | null;
  college_email: string;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  created_at: string;
  updated_at: string;
  title: string;
  description: string;
  senior_id: string;
  tech_stack: string[];
  github_url: string | null;
  live_demo_url: string | null;
  category: ProjectCategory;
  status: ProjectStatus;
  challenges_faced: Challenge[];
  tips_for_beginners: Tip[];
  project_structure_explanation: string | null;
  pdf_documentation_path: string | null;
  source_code_path: string | null;
  thumbnail_url: string | null;
  slug: string;
  is_featured: boolean;
  view_count: number;
  department: UserDepartment | null;
  year_of_graduation: number | null;
}

export interface Challenge {
  title: string;
  description: string;
  solution?: string;
}

export interface Tip {
  title: string;
  content: string;
}

export interface LearningBlock {
  id: string;
  project_id: string;
  block_type: BlockType;
  title: string;
  content: string;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface Bookmark {
  id: string;
  user_id: string;
  project_id: string;
  created_at: string;
}

export interface Comment {
  id: string;
  project_id: string;
  user_id: string;
  parent_comment_id: string | null;
  content: string;
  is_resolved: boolean;
  created_at: string;
  updated_at: string;
  user?: Profile;
  replies?: Comment[];
}

export interface ProjectLike {
  id: string;
  user_id: string;
  project_id: string;
  created_at: string;
}

export interface ProjectView {
  id: string;
  project_id: string;
  user_id: string | null;
  ip_address: string | null;
  created_at: string;
}

export interface FilterOptions {
  department?: UserDepartment[];
  tech_stack?: string[];
  category?: ProjectCategory[];
  year?: number;
  search?: string;
}

export interface UploadProjectInput {
  title: string;
  description: string;
  tech_stack: string[];
  github_url?: string;
  live_demo_url?: string;
  category: ProjectCategory;
  department: UserDepartment;
  year_of_graduation: number;
  challenges_faced: Challenge[];
  tips_for_beginners: Tip[];
  project_structure_explanation?: string;
  pdf_documentation?: File;
  source_code?: File;
  thumbnail?: File;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
  sortBy?: 'newest' | 'popular' | 'trending';
}
