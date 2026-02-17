# Senior Project Archive & Learning Hub

A modern platform for college seniors to share their projects and freshers to learn from real-world examples.

## 🚀 Features

- **Project Upload**: Seniors can upload projects with documentation, source code, and learning materials
- **Project Discovery**: Searchable, filterable gallery of projects by department, tech stack, and category
- **Learning Blocks**: 
  - Challenges Faced: Real problems and solutions
  - Tips for Beginners: Best practices and advice
  - Project Structure Explanation: Detailed architecture overview
- **Engagement Features**:
  - Save projects for later
  - Discussion/Q&A section for peer-to-peer learning
  - Project likes and view counting
- **User Profiles**: Separate profiles for seniors (contributors) and freshers (learners)
- **Modern UI**: Dark/light mode toggle, responsive design, Bento grid layout

## 🛠 Tech Stack

- **Frontend**: Next.js 14+ (App Router), React 19, Tailwind CSS, Shadcn/UI
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **State Management**: TanStack React Query
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account (free tier available)

## 🔧 Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd college-project-main
npm install
```

### 2. Setup Supabase

1. Create a new project on [Supabase](https://supabase.com)
2. Go to SQL Editor and run the migration from `supabase/migrations/001_initial_schema.sql`
3. Create storage buckets:
   - `projects-pdf`
   - `projects-source`
   - `project-thumbnails`
   - `user-avatars`

### 3. Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_key
```

### 4. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Home page
│   ├── explore/           # Project discovery page
│   ├── projects/          # Project detail pages
│   ├── upload/            # Project upload page
│   ├── dashboard/         # User dashboard
│   ├── api/               # API routes
│   └── layout.tsx         # Root layout
├── components/
│   ├── ui/                # Base UI components (Button, Card, Form, etc.)
│   ├── shared/            # Layout, Navigation, Footer
│   └── projects/          # Project-specific components
├── lib/
│   ├── db/                # Database utilities and Supabase client
│   ├── validators/        # Zod schemas for form validation
│   ├── constants/         # App constants and configurations
│   └── utils/             # Helper functions
├── hooks/                 # Custom React hooks
├── types/                 # TypeScript types and interfaces
└── styles/                # Global styles
```

## 🗄 Database Schema

### Key Tables

- **profiles**: User information (username, role, department, avatar)
- **projects**: Project details (title, description, tech stack, file paths)
- **learning_blocks**: Structured learning content (challenges, tips, structure)
- **bookmarks**: User-saved projects
- **comments**: Q&A/Discussion threads
- **project_likes**: Project appreciation tracking
- **project_views**: Analytics tracking

All tables include Row Level Security (RLS) policies for data protection.

## 🔐 Authentication

Uses Supabase Auth with email/password. Features:
- Email verification
- College email domain validation (customizable)
- Role-based access control (senior/fresher)

## 🎨 Design Principles

- **Modern & Professional**: Clean, minimalist aesthetic suitable for academic setting
- **Dark Mode Support**: Full dark/light mode toggle
- **Responsive Design**: Mobile-first approach
- **Accessibility**: WCAG 2.1 compliant
- **SOLID Principles**: 
  - Single Responsibility: Each component has one purpose
  - Open/Closed: Extensible component architecture
  - Liskov Substitution: Consistent component interfaces
  - Interface Segregation: Focused prop interfaces
  - Dependency Inversion: Injected dependencies

## 🚀 Key Components

### HomePage
- Hero section with CTA
- Featured projects carousel
- Recent projects grid
- Statistics section

### ExplorePage
- Advanced filtering (department, category, tech stack)
- Full-text search
- Pagination support
- Responsive grid layout

### ProjectDetailsPage
- Rich project information display
- Learning blocks with challenges and tips
- Discussion/comments section
- Author profile card

### UploadProjectPage
- Multi-step form with validation
- Tech stack multi-select
- Dynamic challenge and tips management
- File upload support (ready to extend)

## 🔄 API Routes

- `GET /api/projects` - List all published projects
- `POST /api/projects` - Create new project
- `GET /api/projects/[id]` - Get project details
- `PUT /api/projects/[id]` - Update project
- `DELETE /api/projects/[id]` - Delete project
- `GET /api/comments?projectId=` - Get project comments
- `POST /api/comments` - Create comment

## 📦 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🤝 Contribution Guidelines

1. Follow the existing code structure
2. Use TypeScript for type safety
3. Validate all forms with Zod
4. Test components in both light and dark modes
5. Ensure accessibility standards

## 📝 Environment Setup Tips

- Use `.env.local` for local development
- Use `.env.production` for production secrets
- Never commit sensitive keys to version control
- Rotate Supabase keys regularly

## 🐛 Troubleshooting

### "Connection to Supabase failed"
- Check if SUPABASE_URL and ANON_KEY are correct
- Verify your Supabase project is active
- Check your network connection

### "Authentication error"
- Clear browser cookies and localStorage
- Verify email is verified in Supabase Auth
- Check RLS policies are correctly configured

### "Styles not loading"
- Run `npm install` to ensure Tailwind is installed
- Clear `.next` build cache: `rm -rf .next`
- Restart development server

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [React Query](https://tanstack.com/query/latest)
- [Zod Validation](https://zod.dev)

## 📄 License

MIT License - feel free to use this for your project

## 🎯 Future Enhancements

- [ ] File upload support (PDF, ZIP) with storage integration
- [ ] Project statistics and analytics dashboard
- [ ] Email notifications for new comments
- [ ] Advanced search with Algolia
- [ ] Social features (follow users, activity feed)
- [ ] Mobile app with React Native
- [ ] AI-powered project recommendations
- [ ] Gamification (badges, leaderboards)
- [ ] Integration with popular APIs (GitHub, npm)

## 💬 Support

For issues or questions, please open an issue on GitHub or contact the development team.

---

**Made with ❤️ for students, by students**
