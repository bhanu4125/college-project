import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/db';
import type { Project, Profile, Bookmark, Comment } from '@/types';

// Profile hooks
export function useProfile(userId?: string) {
  return useQuery({
    queryKey: ['profile', userId],
    queryFn: async () => {
      if (!userId) return null;
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) throw error;
      return data as Profile;
    },
    enabled: !!userId,
  });
}

// Projects hooks
export function useProjects(limit = 12, offset = 0) {
  return useQuery({
    queryKey: ['projects', limit, offset],
    queryFn: async () => {
      const { data, count } = await supabase
        .from('projects')
        .select('*, profiles:senior_id(username, avatar_url, full_name)', { count: 'exact' })
        .eq('status', 'published')
        .order('created_at', { ascending: false })
        .range(offset, offset + limit - 1);

      return { projects: data, total: count };
    },
  });
}

export function useProjectBySlug(slug: string) {
  return useQuery({
    queryKey: ['project', slug],
    queryFn: async () => {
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
      return data as Project;
    },
    enabled: !!slug,
  });
}

export function useSearchProjects(filters: Record<string, any>, limit = 12, offset = 0) {
  return useQuery({
    queryKey: ['projects-search', filters, limit, offset],
    queryFn: async () => {
      let query = supabase
        .from('projects')
        .select('*, profiles:senior_id(username, avatar_url, full_name)', { count: 'exact' })
        .eq('status', 'published');

      if (filters.search) {
        query = query.or(
          `title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`
        );
      }

      if (filters.department?.length > 0) {
        query = query.in('department', filters.department);
      }

      if (filters.category?.length > 0) {
        query = query.in('category', filters.category);
      }

      const { data, count, error } = await query
        .order('created_at', { ascending: false })
        .range(offset, offset + limit - 1);

      if (error) throw error;
      return { projects: data, total: count };
    },
  });
}

// Bookmark hooks
export function useBookmarks(userId: string) {
  return useQuery({
    queryKey: ['bookmarks', userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('bookmarks')
        .select('*, projects(*)')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as (Bookmark & { projects: Project })[];
    },
    enabled: !!userId,
  });
}

export function useAddBookmark() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ userId, projectId }: { userId: string; projectId: string }) => {
      const { data, error } = await supabase
        .from('bookmarks')
        .insert({ user_id: userId, project_id: projectId })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookmarks'] });
    },
  });
}

export function useRemoveBookmark() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (bookmarkId: string) => {
      const { error } = await supabase
        .from('bookmarks')
        .delete()
        .eq('id', bookmarkId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookmarks'] });
    },
  });
}

// Comments hooks
export function useComments(projectId: string) {
  return useQuery({
    queryKey: ['comments', projectId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('comments')
        .select('*, profiles:user_id(username, avatar_url)')
        .eq('project_id', projectId)
        .is('parent_comment_id', null)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as Comment[];
    },
    enabled: !!projectId,
  });
}

export function useAddComment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      projectId,
      userId,
      content,
      parentId,
    }: {
      projectId: string;
      userId: string;
      content: string;
      parentId?: string;
    }) => {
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
    onSuccess: (_, { projectId }) => {
      queryClient.invalidateQueries({ queryKey: ['comments', projectId] });
    },
  });
}

// User auth hook
export function useAuth() {
  return useQuery({
    queryKey: ['auth'],
    queryFn: async () => {
      const { data: { session } } = await supabase.auth.getSession();
      return session;
    },
  });
}
