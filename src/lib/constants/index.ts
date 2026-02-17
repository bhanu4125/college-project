export const DEPARTMENTS = ['CSE', 'ECE', 'ME', 'EE', 'IT', 'CE', 'OTHER'] as const;

export const PROJECT_CATEGORIES = [
  { id: 'web', label: 'Web Development', icon: 'Globe' },
  { id: 'mobile', label: 'Mobile App', icon: 'Smartphone' },
  { id: 'ml', label: 'Machine Learning', icon: 'Brain' },
  { id: 'ai', label: 'AI', icon: 'Sparkles' },
  { id: 'backend', label: 'Backend', icon: 'Server' },
  { id: 'devops', label: 'DevOps', icon: 'Settings' },
  { id: 'blockchain', label: 'Blockchain', icon: 'Lock' },
  { id: 'other', label: 'Other', icon: 'Package' },
] as const;

export const TECH_STACK_OPTIONS = [
  // Frontend
  'React',
  'Next.js',
  'Vue.js',
  'Angular',
  'Svelte',
  'Tailwind CSS',
  'Bootstrap',
  
  // Backend
  'Node.js',
  'Python',
  'Django',
  'Flask',
  'FastAPI',
  'Java',
  'Spring Boot',
  'Go',
  'Rust',
  '.NET',
  
  // Databases
  'PostgreSQL',
  'MongoDB',
  'MySQL',
  'Redis',
  'Supabase',
  'Firebase',
  
  // Mobile
  'React Native',
  'Flutter',
  'Swift',
  'Kotlin',
  
  // AI/ML
  'TensorFlow',
  'PyTorch',
  'Scikit-learn',
  'Pandas',
  'OpenAI',
  
  // DevOps/Tools
  'Docker',
  'Kubernetes',
  'AWS',
  'Azure',
  'GCP',
  'Git',
  'GitHub Actions',
] as const;

export const SORT_OPTIONS = [
  { id: 'newest', label: 'Newest First' },
  { id: 'popular', label: 'Most Viewed' },
  { id: 'trending', label: 'Trending' },
] as const;

export const CHALLENGE_TEMPLATES = [
  {
    title: 'Authentication Challenge',
    description: 'Implementing secure user authentication',
  },
  {
    title: 'Performance Optimization',
    description: 'Optimizing application performance and load times',
  },
  {
    title: 'Database Scaling',
    description: 'Handling large-scale data and database optimization',
  },
  {
    title: 'Integration Challenge',
    description: 'Integrating third-party APIs and services',
  },
];

export const TIPS_TEMPLATES = [
  {
    title: 'Project Structure',
    content: 'Keep your project well-organized with clear folder structure',
  },
  {
    title: 'Code Quality',
    content: 'Write clean, readable code following SOLID principles',
  },
  {
    title: 'Testing',
    content: 'Write tests to ensure code reliability and catch bugs early',
  },
  {
    title: 'Documentation',
    content: 'Document your code thoroughly for better understanding',
  },
];

export const API_ENDPOINTS = {
  PROJECTS: '/api/projects',
  PROJECTS_BY_ID: (id: string) => `/api/projects/${id}`,
  PROJECT_UPLOAD: '/api/projects/upload',
  PROJECT_SEARCH: '/api/projects/search',
  PROFILE: '/api/profile',
  BOOKMARKS: '/api/bookmarks',
  COMMENTS: '/api/comments',
  LIKES: '/api/likes',
} as const;

export const VALIDATION_RULES = {
  USERNAME: {
    minLength: 3,
    maxLength: 30,
    pattern: /^[a-zA-Z0-9_-]+$/,
  },
  PROJECT_TITLE: {
    minLength: 5,
    maxLength: 100,
  },
  PROJECT_DESCRIPTION: {
    minLength: 20,
    maxLength: 5000,
  },
  BIO: {
    maxLength: 500,
  },
  FILE_SIZE: {
    PDF: 10 * 1024 * 1024, // 10MB
    ZIP: 100 * 1024 * 1024, // 100MB
    IMAGE: 5 * 1024 * 1024, // 5MB
  },
} as const;

export const STORAGE_BUCKETS = {
  PROJECTS_PDF: 'projects-pdf',
  PROJECTS_SOURCE: 'projects-source',
  THUMBNAILS: 'project-thumbnails',
  AVATARS: 'user-avatars',
} as const;

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  MAX_PAGE_SIZE: 100,
} as const;
