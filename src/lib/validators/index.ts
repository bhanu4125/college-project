import { z } from 'zod';

export const ProfileCreateSchema = z.object({
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username must be at most 30 characters')
    .regex(/^[a-zA-Z0-9_-]+$/, 'Username can only contain letters, numbers, underscores, and hyphens'),
  full_name: z.string().min(2, 'Full name is required'),
  department: z.enum(['CSE', 'ECE', 'ME', 'EE', 'IT', 'CE', 'OTHER']),
  role: z.enum(['senior', 'fresher']).default('fresher'),
  bio: z.string().max(500, 'Bio must be at most 500 characters').optional(),
  college_email: z
    .string()
    .email('Invalid email address'),
});

export const ProjectCreateSchema = z.object({
  title: z
    .string()
    .min(5, 'Title must be at least 5 characters')
    .max(100, 'Title must be at most 100 characters'),
  description: z
    .string()
    .min(20, 'Description must be at least 20 characters')
    .max(5000, 'Description must be at most 5000 characters'),
  tech_stack: z.array(z.string()).min(1, 'Select at least one technology'),
  github_url: z.string().url('Invalid GitHub URL').optional().or(z.literal('')),
  live_demo_url: z.string().url('Invalid demo URL').optional().or(z.literal('')),
  category: z.enum(['web', 'mobile', 'ml', 'ai', 'backend', 'devops', 'blockchain', 'other']),
  department: z.enum(['CSE', 'ECE', 'ME', 'EE', 'IT', 'CE', 'OTHER']),
  year_of_graduation: z.number().int().min(2000).max(2100),
  challenges_faced: z.array(
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      solution: z.string().optional(),
    })
  ).optional(),
  tips_for_beginners: z.array(
    z.object({
      title: z.string().min(1),
      content: z.string().min(1),
    })
  ).optional(),
  project_structure_explanation: z
    .string()
    .max(3000, 'Structure explanation must be at most 3000 characters')
    .optional(),
});

export const CommentSchema = z.object({
  content: z
    .string()
    .min(1, 'Comment cannot be empty')
    .max(1000, 'Comment must be at most 1000 characters'),
  parent_comment_id: z.string().uuid().optional(),
});

export const SearchFiltersSchema = z.object({
  department: z.array(z.enum(['CSE', 'ECE', 'ME', 'EE', 'IT', 'CE', 'OTHER'])).optional(),
  tech_stack: z.array(z.string()).optional(),
  category: z.array(z.enum(['web', 'mobile', 'ml', 'ai', 'backend', 'devops', 'blockchain', 'other'])).optional(),
  year: z.number().int().optional(),
  search: z.string().max(200).optional(),
});

export type ProfileCreate = z.infer<typeof ProfileCreateSchema>;
export type ProjectCreate = z.infer<typeof ProjectCreateSchema>;
export type Comment = z.infer<typeof CommentSchema>;
export type SearchFilters = z.infer<typeof SearchFiltersSchema>;
