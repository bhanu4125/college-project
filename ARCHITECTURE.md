# Project Architecture & Data Flow

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                          Browser / Client                        │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │         Next.js 14 (React 19 + TypeScript)               │  │
│  │                                                            │  │
│  │  Pages:          Components:        Hooks:               │  │
│  │  ├─ Home         ├─ Button          ├─ useProjects      │  │
│  │  ├─ Explore      ├─ Card            ├─ useProjectBySlug │  │
│  │  ├─ Details      ├─ Form            ├─ useComments      │  │
│  │  └─ Upload       ├─ Avatar          ├─ useAddComment    │  │
│  │                  └─ Badge           └─ useAuth          │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                   │
│                  ↓↑ (HTTP REST API Calls)                        │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │           Styling & UI Framework                         │  │
│  │  • Tailwind CSS (Dark mode built-in)                     │  │
│  │  • Responsive (Mobile-first)                            │  │
│  │  • Accessibility (WCAG 2.1)                             │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘

                         ↓↑ HTTPS

┌─────────────────────────────────────────────────────────────────┐
│                    Next.js API Routes                            │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  /api/projects/route.ts      (GET, POST)                │  │
│  │  /api/projects/[id]/route.ts (GET, PUT, DELETE)         │  │
│  │  /api/comments/route.ts      (GET, POST)                │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                   │
│            ↓↑ (Supabase JS Client / Admin)                      │
└─────────────────────────────────────────────────────────────────┘

                         ↓↑ HTTPS

┌─────────────────────────────────────────────────────────────────┐
│                      Supabase Backend                            │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Authentication (Email/Password)                        │  │
│  │  ├─ Session Management                                  │  │
│  │  └─ Role-based Access Control                          │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │           PostgreSQL Database                           │  │
│  │  ├─ profiles                (Users)                     │  │
│  │  ├─ projects                (Project data)             │  │
│  │  ├─ learning_blocks         (Content)                  │  │
│  │  ├─ bookmarks               (Saves)                    │  │
│  │  ├─ comments                (Q&A)                      │  │
│  │  ├─ project_likes           (Reactions)                │  │
│  │  ├─ project_views           (Analytics)                │  │
│  │  └─ search_history          (Tracking)                 │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │          Cloud Storage (File Upload)                    │  │
│  │  ├─ projects-pdf            (10MB max)                  │  │
│  │  ├─ projects-source         (100MB max)                 │  │
│  │  ├─ project-thumbnails      (5MB max)                  │  │
│  │  └─ user-avatars            (5MB max)                  │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📊 Data Flow Diagram

### User Browsing Projects
```
User Opens App
    ↓
Load Home Page (HomePage component)
    ↓
useProjects() hook fetches data
    ↓
React Query caches results
    ↓
API Route: GET /api/projects
    ↓
Supabase Query: SELECT * FROM projects WHERE status='published'
    ↓
Database returns data
    ↓
API route returns JSON
    ↓
Component renders ProjectCard items
    ↓
User sees featured + recent projects
```

### User Uploading Project
```
User fills form (UploadProjectPage)
    ↓
Form validation with Zod
    ↓
User clicks "Publish"
    ↓
onSubmit handler prepares data
    ↓
API Route: POST /api/projects
    ↓
Supabase Insert: INSERT INTO projects (...)
    ↓
Generate slug: "project-title-12345"
    ↓
Database returns created project
    ↓
Redirect to /projects/[slug]
    ↓
ProjectDetailsPage loads
```

### User Reading Project Details
```
User navigates to /projects/[slug]
    ↓
useProjectBySlug(slug) hook fetches
    ↓
API Route: GET /api/projects/[id]
    ↓
Supabase Query with joins:
    - projects
    - profiles (author info)
    - learning_blocks
    - comments (with author profiles)
    ↓
Database returns rich object
    ↓
useComments() fetches additional comments
    ↓
Component renders:
    - Project details
    - Author card
    - Comments thread
    - CTA buttons (bookmark, like, comment)
```

### User Adding Comment
```
User types in comment box
    ↓
User submits
    ↓
useAddComment() hook triggers
    ↓
API Route: POST /api/comments
    ↓
Validate with Zod (content length, etc)
    ↓
Supabase Insert: INSERT INTO comments (...)
    ↓
React Query invalidates comments cache
    ↓
Component refetches comments
    ↓
UI updates with new comment
```

---

## 🔐 Security Layers

```
                        Authentication
                              ↓
                    Supabase Auth (JWT)
                              ↓
                    ┌─────────┴─────────┐
                    ↓                   ↓
              Session Cookie    Auth Header
                    ↓                   ↓
                    └─────────┬─────────┘
                              ↓
                     Request Authorization
                              ↓
                    ┌─────────┴─────────┐
                    ↓                   ↓
                Validation          Type Check
                (Zod)         (TypeScript)
                    ↓                   ↓
                    └─────────┬─────────┘
                              ↓
                     Database RLS Policies
                              ↓
            ┌───────────────────────────────┐
            ↓           ↓           ↓       ↓
          SELECT      INSERT      UPDATE   DELETE
            ↓           ↓           ↓       ↓
        Public Read  Auth Only   Own Only  Own Only
```

---

## 📈 Database Schema Relationships

```
                          profiles
                          (users)
                             │
                      ┌──────┼──────┐
                      ↓      ↓      ↓
                  projects  comments  bookmarks
                      │        │         │
                      │        │         └─→ (project_id FK)
                      │        └────────────→ (user_id FK)
                      │
                ┌─────┴──────────┐
                ↓                ↓
          learning_blocks   project_likes
                │
          project_views

Key Relationships:
- projects.senior_id → profiles.id
- comments.project_id → projects.id
- comments.user_id → profiles.id
- bookmarks.user_id → profiles.id
- bookmarks.project_id → projects.id
- learning_blocks.project_id → projects.id
- project_likes.user_id → profiles.id
- project_likes.project_id → projects.id
```

---

## 🔄 Component Hierarchy

```
RootLayout
├── Navbar
│   ├── Logo/Brand
│   ├── Navigation Links
│   └── Auth Status
├── Sidebar (lg: only)
│   ├── Categories
│   └── Departments
├── Main Content
│   ├── HomePage
│   │   ├── HeroSection
│   │   ├── SearchBar
│   │   ├── FeaturedProjects
│   │   │   └── ProjectCard (x3)
│   │   ├── RecentProjects
│   │   │   └── ProjectCard (x4+)
│   │   └── StatsSection
│   │
│   ├── ExplorePage
│   │   ├── FilterSidebar
│   │   │   ├─ SearchInput
│   │   │   ├─ DepartmentFilter
│   │   │   ├─ CategoryFilter
│   │   │   └─ TechStackFilter
│   │   └── ProjectsGrid
│   │       ├─ ProjectCard (x12)
│   │       └─ Pagination
│   │
│   ├── ProjectDetailsPage
│   │   ├── Header
│   │   ├── Thumbnail
│   │   ├── MainContent
│   │   │   ├─ AboutSection
│   │   │   ├─ ProjectStructure
│   │   │   ├─ ChallengesFaced
│   │   │   ├─ TipsForBeginners
│   │   │   └─ CommentsSection
│   │   │       ├─ CommentForm
│   │   │       └─ CommentList
│   │   └── Sidebar
│   │       ├─ AuthorCard
│   │       └─ ProjectInfo
│   │
│   └── UploadProjectPage
│       ├── BasicInfoSection
│       ├── LinksSection
│       ├── TechStackSection
│       ├── ProjectStructureSection
│       ├── ChallengesSection
│       ├── TipsSection
│       └── SubmitButton
│
└── Footer
    ├── Links
    ├── Legal
    └── Social
```

---

## 🎯 State Management

```
Global State (React Context) - Ready to Add
├── Auth Context
│   └── User session, login, logout
│
├── Theme Context
│   └── Dark/light mode toggle
│
└── Toast Context
    └── Notifications

Local State (useState)
├── Form state in UploadProjectPage
├── Filter state in ExplorePage
├── Comment state in ProjectDetailsPage
└── Menu state in Navbar

Server State (React Query)
├── Projects query
├── Project details query
├── Comments query
├── Bookmarks query
└── Auto-refetch on mutation
```

---

## 🚀 Data Fetching Strategy

```
Initial Load
    ↓
React Query fetches from Supabase
    ↓
Cache in memory
    ↓
User interacts
    ↓
Optimistic update (if enabled)
    ↓
Mutation sent to server
    ↓
Server processes & returns
    ↓
Cache invalidated
    ↓
Query refetched
    ↓
UI updates
```

---

## 📱 Responsive Breakpoints

```
Mobile (< 768px)
└─ Single column layouts
   └─ Stack navigation
      └─ Full-width cards

Tablet (768px - 1024px)
└─ 2 column layouts
   └─ Sidebar hidden
      └─ Grid projects

Desktop (1024px+)
└─ 3+ column layouts
   └─ Sidebar visible
      └─ Multi-column grid
```

---

## 🔑 Key Technology Decisions

| Decision | Reason |
|----------|--------|
| Next.js App Router | Modern, better performance |
| Supabase | Built-in Auth, DB, Storage |
| Tailwind CSS | Rapid development, dark mode |
| React Query | Automatic caching & updates |
| Zod | Runtime type validation |
| TypeScript | Type safety, better DX |
| React 19 | Latest features & performance |

---

## 📊 Performance Considerations

```
Optimization Strategies:
├── Image Optimization
│   ├─ Tailwind lazy loading
│   └─ Responsive images
├── Code Splitting
│   ├─ Route-based splitting (automatic)
│   └─ Dynamic imports
├── Caching
│   ├─ React Query cache
│   ├─ Browser cache
│   └─ CDN (Vercel)
├── Database
│   ├─ Indexes on common queries
│   ├─ Pagination (limit 12 per page)
│   └─ Efficient joins
└── Monitoring
    ├─ Error tracking
    ├─ Analytics
    └─ Performance metrics
```

---

## 🔒 Data Privacy & Security

```
User Data Protection:
├── RLS Policies
│   ├─ SELECT: Published projects only
│   ├─ INSERT: Authenticated users only
│   ├─ UPDATE: Own records only
│   └─ DELETE: Own records only
├── Authentication
│   ├─ Email/password with Supabase Auth
│   ├─ JWT tokens
│   └─ Secure session management
├── Data Validation
│   ├─ Client: Zod schemas
│   └─ Server: Type checking
└── Secrets Management
    ├─ .env.local (development)
    ├─ Environment variables (production)
    └─ No exposure in client code
```

---

## 📈 Scalability Plan

```
Current: Single server
├─ ✅ Suitable for: < 10K users
├─ ✅ Database: PostgreSQL (Supabase)
├─ ✅ Storage: Cloud storage (Supabase)
└─ ✅ Hosting: Vercel (auto-scaling)

Growth Path:
├─ 10K - 100K users
│   └─ Add caching layer (Redis)
├─ 100K - 1M users
│   └─ Database read replicas
└─ 1M+ users
    └─ Multi-region deployment
```

---

**Last Updated**: February 17, 2026
**Status**: Architecture Finalized ✨
