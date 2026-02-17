import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const searchQuery = request.nextUrl.searchParams.get('q') || '';
    const department = request.nextUrl.searchParams.getAll('department');
    const category = request.nextUrl.searchParams.getAll('category');
    const page = parseInt(request.nextUrl.searchParams.get('page') || '0');
    const limit = parseInt(request.nextUrl.searchParams.get('limit') || '12');

    let query = supabaseAdmin
      .from('projects')
      .select('*, profiles:senior_id(username, avatar_url, full_name)', { count: 'exact' })
      .eq('status', 'published');

    if (searchQuery) {
      query = query.or(
        `title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`
      );
    }

    if (department.length > 0) {
      query = query.in('department', department);
    }

    if (category.length > 0) {
      query = query.in('category', category);
    }

    const { data, error, count } = await query
      .order('created_at', { ascending: false })
      .range(page * limit, page * limit + limit - 1);

    if (error) throw error;

    return NextResponse.json({ data, total: count });
  } catch (error: any) {
    console.error('Error searching projects:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to search projects' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, senior_id, tech_stack, github_url, live_demo_url, category, department, year_of_graduation, challenges_faced, tips_for_beginners, project_structure_explanation } = body;

    const { data, error } = await supabaseAdmin
      .from('projects')
      .insert({
        title,
        description,
        senior_id,
        tech_stack,
        github_url,
        live_demo_url,
        category,
        department,
        year_of_graduation,
        challenges_faced,
        tips_for_beginners,
        project_structure_explanation,
        slug: `${title.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-')}-${Date.now()}`,
        status: 'published',
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data, { status: 201 });
  } catch (error: any) {
    console.error('Error creating project:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create project' },
      { status: 500 }
    );
  }
}
