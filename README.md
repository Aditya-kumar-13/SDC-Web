# BuildSpace - Developer Collaboration Platform

BuildSpace is a unified developer collaboration platform designed to replace the fragmented ecosystem of LinkedIn, GitHub, and Discord for student developers.

## 🚀 Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS, Shadcn UI
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: NextAuth.js (Email/Password + GitHub OAuth)
- **Real-time**: Socket.io (planned)
- **State Management**: Zustand

## ✨ Features

### Phase 1 - MVP (Core Features)
- ✅ **Developer Profiles**: Secure authentication with email/password and GitHub OAuth
- ✅ **Profile Management**: Skills, tech stack, interests, and project linking
- ✅ **Project & Team Formation**: Create projects, invite collaborators, status tracking
- ✅ **Opportunity Board**: Job postings, teammate recruitment, hackathon teams
- ✅ **Interactive Feed**: Dynamic feed with likes, comments, and community engagement

### Phase 2 - Advanced Features (Planned)
- 🔄 **Real-Time Messaging**: 1-to-1 and group chats with Socket.io
- 🔄 **Advanced Search**: Filter by skills, roles, and project status
- 🔄 **Smart Matching**: AI-powered project recommendations
- 🔄 **Real-Time Notifications**: In-app and push notifications
- 🔄 **Project Workspace**: Kanban board for task management
- 🔄 **UI/UX Enhancements**: Dark mode, markdown support

## 📁 Project Structure

```
buildspace/
├── app/                    # Next.js app router pages
│   ├── (auth)/            # Authentication routes
│   ├── (dashboard)/       # Protected dashboard routes
│   └── api/               # API endpoints
├── components/            # React components
│   ├── ui/               # Shadcn UI components
│   ├── auth/             # Authentication components
│   ├── profile/          # Profile components
│   ├── projects/         # Project components
│   ├── feed/             # Feed components
│   └── opportunities/    # Opportunity components
├── lib/                  # Utilities and configurations
│   ├── mongodb.ts        # MongoDB connection
│   ├── auth.ts           # NextAuth configuration
│   └── utils.ts          # Helper functions
├── models/               # Mongoose schemas
│   ├── User.ts          # User model
│   ├── Project.ts       # Project model
│   ├── Opportunity.ts   # Opportunity model
│   ├── FeedPost.ts      # Feed post model
│   ├── Conversation.ts  # Conversation model
│   ├── Message.ts       # Message model
│   ├── Notification.ts  # Notification model
│   └── Task.ts          # Task model (Kanban)
└── types/               # TypeScript type definitions
```

## 🗄️ Database Schema

### Collections

1. **Users**: Extended profile with skills, tech stack, and social links
2. **Projects**: Team projects with members, tech stack, and status
3. **Opportunities**: Job postings categorized by type (Teammates/Hiring/Hackathon)
4. **FeedPosts**: Social feed with comments and likes
5. **Conversations**: Direct and group messaging
6. **Messages**: Individual messages with read receipts
7. **Notifications**: In-app notification system
8. **Tasks**: Kanban board tasks for project management

### Key Relationships
- Users → Projects (many-to-many through project members)
- Users → Opportunities (one-to-many)
- Users → FeedPosts (one-to-many)
- Projects → Tasks (one-to-many)
- Conversations → Messages (one-to-many)

## 🔐 Authentication

BuildSpace uses NextAuth.js for secure authentication:

- **Email/Password**: Traditional credentials with bcrypt hashing
- **GitHub OAuth**: One-click GitHub login with profile import
- **JWT Strategy**: Secure session management
- **Protected Routes**: Middleware-based route protection

## 🚦 Getting Started

### Prerequisites

- Node.js 20.x or higher
- MongoDB database (local or Atlas)
- GitHub OAuth App credentials (optional, for GitHub login)

### Installation

1. **Clone the repository**
```bash
cd buildspace
npm install
```

2. **Set up environment variables**
```bash
# Copy .env.local and fill in your credentials
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate_with_openssl_rand_base64_32
GITHUB_ID=your_github_oauth_client_id
GITHUB_SECRET=your_github_oauth_client_secret
```

3. **Generate NextAuth secret**
```bash
openssl rand -base64 32
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 API Routes

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/signin` - Login user
- `GET /api/auth/session` - Get current session

### Users
- `GET /api/users/me` - Get current user profile
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user profile
- `GET /api/users/search` - Search users by skills/tech stack

### Projects
- `GET /api/projects` - List all projects (with filters)
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `POST /api/projects/:id/join` - Join project
- `POST /api/projects/:id/invite` - Invite user to project

### Opportunities
- `GET /api/opportunities` - List opportunities (with filters)
- `POST /api/opportunities` - Create opportunity
- `POST /api/opportunities/:id/apply` - Apply to opportunity

### Feed
- `GET /api/feed` - Get feed posts
- `POST /api/feed` - Create feed post
- `POST /api/feed/:id/like` - Like post
- `POST /api/feed/:id/comment` - Comment on post

### Messages (Phase 2)
- `GET /api/messages/conversations` - List conversations
- `GET /api/messages/conversations/:id` - Get messages
- `POST /api/messages` - Send message

### Notifications (Phase 2)
- `GET /api/notifications` - Get notifications
- `PUT /api/notifications/:id/read` - Mark as read

## 🎨 UI Components

BuildSpace uses Shadcn UI for consistent, accessible components:

- **Button**: Primary actions and CTAs
- **Card**: Content containers
- **Dialog**: Modal dialogs
- **Form**: Form inputs with validation
- **Dropdown**: Select menus
- **Badge**: Tags and labels
- **Avatar**: User profile pictures
- **Tabs**: Tabbed interfaces
- **Toast**: Notifications

## 🔧 Development

### Code Style

- TypeScript strict mode enabled
- ESLint for code linting
- Prettier for code formatting
- Modular component architecture

### Best Practices

1. **Component Structure**: Organized by feature
2. **Type Safety**: Full TypeScript coverage
3. **Error Handling**: Comprehensive error boundaries
4. **Performance**: Optimized queries and caching
5. **Security**: Protected routes and data validation

## 🧪 Testing

```bash
# Run tests (to be implemented)
npm test

# Run linter
npm run lint

# Type check
npm run type-check
```

## 📦 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

- **Netlify**: Supports Next.js
- **Railway**: Built-in MongoDB support
- **AWS/Azure**: Manual configuration required

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - feel free to use this project for learning or building your own platform!

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Vercel for hosting and development tools
- Shadcn for beautiful UI components
- MongoDB team for the database solution

## 📧 Support

For questions or support:
- Open an issue on GitHub
- Contact the development team

---

**Built with ❤️ for the developer community**
