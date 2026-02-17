-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";

-- Profiles Table (Users with roles)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  role TEXT NOT NULL CHECK (role IN ('senior', 'fresher')) DEFAULT 'fresher',
  department TEXT NOT NULL CHECK (department IN ('CSE', 'ECE', 'ME', 'EE', 'IT', 'CE', 'OTHER')),
  bio TEXT,
  college_email TEXT UNIQUE NOT NULL,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects Table
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  senior_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  tech_stack TEXT[] DEFAULT '{}',
  github_url TEXT,
  live_demo_url TEXT,
  category TEXT CHECK (category IN ('web', 'mobile', 'ml', 'ai', 'backend', 'devops', 'blockchain', 'other')) DEFAULT 'other',
  status TEXT CHECK (status IN ('draft', 'published', 'archived')) DEFAULT 'draft',
  
  -- Learning content
  challenges_faced JSONB DEFAULT '[]'::jsonb,
  tips_for_beginners JSONB DEFAULT '[]'::jsonb,
  project_structure_explanation TEXT,
  
  -- File storage paths
  pdf_documentation_path TEXT,
  source_code_path TEXT,
  thumbnail_url TEXT,
  
  -- SEO and visibility
  slug TEXT UNIQUE NOT NULL,
  is_featured BOOLEAN DEFAULT FALSE,
  view_count INTEGER DEFAULT 0,
  
  -- Metadata
  department TEXT CHECK (department IN ('CSE', 'ECE', 'ME', 'EE', 'IT', 'CE', 'OTHER')),
  year_of_graduation INTEGER,
  
  CONSTRAINT title_not_empty CHECK (length(title) > 0),
  CONSTRAINT description_not_empty CHECK (length(description) > 10)
);

-- Learning Blocks Table (Structured content)
CREATE TABLE IF NOT EXISTS learning_blocks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  block_type TEXT NOT NULL CHECK (block_type IN ('challenge', 'tip', 'structure', 'lesson')),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  order_index INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Bookmarks/Saves Table
CREATE TABLE IF NOT EXISTS bookmarks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, project_id)
);

-- Comments/Q&A Table
CREATE TABLE IF NOT EXISTS comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  parent_comment_id UUID REFERENCES comments(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  is_resolved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  CONSTRAINT content_not_empty CHECK (length(content) > 0)
);

-- Likes/Reactions Table
CREATE TABLE IF NOT EXISTS project_likes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, project_id)
);

-- Search history for analytics
CREATE TABLE IF NOT EXISTS search_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  search_query TEXT NOT NULL,
  filters JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_projects_senior_id ON projects(senior_id);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_department ON projects(department);
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_projects_slug ON projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_tech_stack ON projects USING GIN (tech_stack);
CREATE INDEX IF NOT EXISTS idx_bookmarks_user_id ON bookmarks(user_id);
CREATE INDEX IF NOT EXISTS idx_bookmarks_project_id ON bookmarks(project_id);
CREATE INDEX IF NOT EXISTS idx_comments_project_id ON comments(project_id);
CREATE INDEX IF NOT EXISTS idx_comments_user_id ON comments(user_id);
CREATE INDEX IF NOT EXISTS idx_project_likes_user_id ON project_likes(user_id);
CREATE INDEX IF NOT EXISTS idx_learning_blocks_project_id ON learning_blocks(project_id);

-- Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_likes ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Profiles: Public read, users can update their own
CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Projects: Published projects are public, drafts are private
CREATE POLICY "Published projects are viewable by everyone"
  ON projects FOR SELECT
  USING (status = 'published' OR senior_id = auth.uid());

CREATE POLICY "Seniors can insert projects"
  ON projects FOR INSERT
  WITH CHECK (
    auth.uid() = senior_id AND 
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'senior')
  );

CREATE POLICY "Seniors can update their own projects"
  ON projects FOR UPDATE
  USING (senior_id = auth.uid());

CREATE POLICY "Seniors can delete their own projects"
  ON projects FOR DELETE
  USING (senior_id = auth.uid());

-- Learning Blocks: Follow projects visibility
CREATE POLICY "Learning blocks follow project visibility"
  ON learning_blocks FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM projects 
      WHERE projects.id = learning_blocks.project_id 
      AND (status = 'published' OR senior_id = auth.uid())
    )
  );

CREATE POLICY "Seniors can manage their learning blocks"
  ON learning_blocks FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM projects 
      WHERE projects.id = learning_blocks.project_id 
      AND projects.senior_id = auth.uid()
    )
  );

-- Bookmarks: Users manage their own
CREATE POLICY "Users can view their own bookmarks"
  ON bookmarks FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can create bookmarks"
  ON bookmarks FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete their own bookmarks"
  ON bookmarks FOR DELETE
  USING (user_id = auth.uid());

-- Comments: Public read, users manage their own
CREATE POLICY "Published project comments are viewable"
  ON comments FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM projects 
      WHERE projects.id = comments.project_id 
      AND (status = 'published' OR senior_id = auth.uid())
    )
  );

CREATE POLICY "Users can create comments on published projects"
  ON comments FOR INSERT
  WITH CHECK (
    user_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM projects 
      WHERE projects.id = comments.project_id 
      AND status = 'published'
    )
  );

CREATE POLICY "Users can update their own comments"
  ON comments FOR UPDATE
  USING (user_id = auth.uid());

CREATE POLICY "Users can delete their own comments"
  ON comments FOR DELETE
  USING (user_id = auth.uid());

-- Project Likes: Follow project visibility
CREATE POLICY "Users can manage their own likes"
  ON project_likes FOR ALL
  USING (user_id = auth.uid());

-- Trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_learning_blocks_updated_at BEFORE UPDATE ON learning_blocks
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_comments_updated_at BEFORE UPDATE ON comments
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Trigger to increment view count
CREATE OR REPLACE FUNCTION increment_project_views()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE projects SET view_count = view_count + 1 WHERE id = NEW.project_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Table for tracking views
CREATE TABLE IF NOT EXISTS project_views (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  ip_address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TRIGGER track_project_view AFTER INSERT ON project_views
FOR EACH ROW EXECUTE FUNCTION increment_project_views();
