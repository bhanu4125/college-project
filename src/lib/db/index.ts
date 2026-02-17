import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

// Client-side Supabase client (for browser use)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Server-side Supabase client (for API routes)
export const supabaseAdmin = supabaseServiceKey
  ? createClient(supabaseUrl, supabaseServiceKey)
  : supabase;

// Utility functions for common database operations
export const db = {
  // Profile operations
  async getProfile(userId: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return data;
  },

  async updateProfile(userId: string, updates: Record<string, any>) {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Project operations
  async getPublishedProjects(limit = 12, offset = 0) {
    const { data, error, count } = await supabase
      .from('projects')
      .select('*, profiles:senior_id(username, avatar_url, full_name)', { count: 'exact' })
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;
    return { data, count };
  },

  async getProjectBySlug(slug: string) {
    const { data, error } = await supabase
      .from('projects')
      .select(`
        *,
        profiles:senior_id(id, username, avatar_url, full_name, bio),
        learning_blocks(*),
        comments(*, profiles:user_id(username, avatar_url))
      `)
      .eq('slug', slug)
      .eq('status', 'published')
      .single();

    if (error) throw error;
    return data;
  },

  async searchProjects(filters: Record<string, any>, limit = 12, offset = 0) {
    let query = supabase
      .from('projects')
      .select('*, profiles:senior_id(username, avatar_url, full_name)', { count: 'exact' })
      .eq('status', 'published');

    if (filters.search) {
      query = query.or(
        `title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`
      );
    }

    if (filters.department && filters.department.length > 0) {
      query = query.in('department', filters.department);
    }

    if (filters.category && filters.category.length > 0) {
      query = query.in('category', filters.category);
    }

    if (filters.tech_stack && filters.tech_stack.length > 0) {
      for (const tech of filters.tech_stack) {
        query = query.contains('tech_stack', [tech]);
      }
    }

    const { data, error, count } = await query
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;
    return { data, count };
  },

  async getUserProjects(userId: string) {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('senior_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Bookmark operations
  async isProjectBookmarked(userId: string, projectId: string) {
    const { data, error } = await supabase
      .from('bookmarks')
      .select('id')
      .eq('user_id', userId)
      .eq('project_id', projectId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return !!data;
  },

  async getUserBookmarks(userId: string) {
    const { data, error } = await supabase
      .from('bookmarks')
      .select('*, projects(*)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Comment operations
  async getProjectComments(projectId: string) {
    const { data, error } = await supabase
      .from('comments')
      .select('*, profiles:user_id(username, avatar_url)')
      .eq('project_id', projectId)
      .is('parent_comment_id', null)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  async addComment(projectId: string, userId: string, content: string, parentId?: string) {
    const { data, error } = await supabase
      .from('comments')
      .insert({
        project_id: projectId,
        user_id: userId,
        content,
        parent_comment_id: parentId || null,
      })
      .select('*, profiles:user_id(username, avatar_url)')
      .single();

    if (error) throw error;
    return data;
  },

  // Like operations
  async isProjectLiked(userId: string, projectId: string) {
    const { data, error } = await supabase
      .from('project_likes')
      .select('id')
      .eq('user_id', userId)
      .eq('project_id', projectId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return !!data;
  },

  async getProjectLikeCount(projectId: string) {
    const { count, error } = await supabase
      .from('project_likes')
      .select('id', { count: 'exact' })
      .eq('project_id', projectId);

    if (error) throw error;
    return count || 0;
  },
};

// Slug generation utility
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

// Email validation for college domain
export function isValidCollegeEmail(email: string, allowedDomains?: string[]): boolean {
  const defaultDomains = ['college.edu', 'uni.ac.in', 'student.ac.uk'];
  const domains = allowedDomains || defaultDomains;
  return domains.some(domain => email.endsWith(`@${domain}`));
}
