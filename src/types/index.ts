export interface User {
  id: number;
  email: string;
  password_hash: string;
  name: string;
  display_picture?: string;
  role: 'submitter' | 'reviewer';
  created_at: Date;
}

export interface Project {
  id: number;
  name: string;
  description?: string;
  owner_id: number;
  created_at: Date;
}

export interface ProjectMember {
  project_id: number;
  user_id: number;
  role: 'member' | 'reviewer';
  joined_at: Date;
}

export interface Submission {
  id: number;
  project_id: number;
  submitter_id: number;
  title: string;
  code_content: string;
  status: 'pending' | 'in_review' | 'approved' | 'changes_requested';
  created_at: Date;
  updated_at: Date;
}

export interface Comment {
  id: number;
  submission_id: number;
  user_id: number;
  content: string;
  line_number?: number;
  created_at: Date;
}

export interface Review {
  id: number;
  submission_id: number;
  reviewer_id: number;
  action: 'approved' | 'changes_requested';
  comment?: string;
  created_at: Date;
}

export interface Notification {
  id: number;
  user_id: number;
  message: string;
  type: string;
  created_at: Date;
}

export interface AuthRequest {
  email: string;
  password: string;
  name?: string;
}

export interface LoginResponse {
  token: string;
  user: Omit<User, 'password_hash'>;
}

export interface ProjectStats {
  total_submissions: number;
  approved_submissions: number;
  rejected_submissions: number;
  avg_review_time: number;
  active_reviewers: number;
  submission_with_most_comments: number;
}
