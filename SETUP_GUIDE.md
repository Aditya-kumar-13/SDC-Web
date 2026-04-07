# BuildSpace - Complete Setup Guide

## 🎯 Quick Start (5 Minutes)

### Step 1: Install Dependencies
Dependencies are already installed! You're ready to go.

### Step 2: Configure Environment Variables

Open `.env.local` and add your credentials:

```bash
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/buildspace
# OR use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/buildspace

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_here_generate_with_command_below

# GitHub OAuth (Optional but Recommended)
GITHUB_ID=your_github_oauth_client_id
GITHUB_SECRET=your_github_oauth_client_secret
```

### Step 3: Generate NextAuth Secret

Run this command to generate a secure secret:

**Windows (PowerShell):**
```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

**Mac/Linux:**
```bash
openssl rand -base64 32
```

Copy the output and paste it as your `NEXTAUTH_SECRET` in `.env.local`

### Step 4: Set Up MongoDB

**Option A: Local MongoDB**
1. Install MongoDB from https://www.mongodb.com/try/download/community
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/buildspace`

**Option B: MongoDB Atlas (Recommended)**
1. Create free account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster (free tier available)
3. Get connection string and add to `.env.local`

### Step 5: Set Up GitHub OAuth (Optional)

1. Go to https://github.com/settings/developers
2. Click "New OAuth App"
3. Fill in:
   - Application name: `BuildSpace Local`
   - Homepage URL: `http://localhost:3000`
   - Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
4. Copy Client ID and Client Secret to `.env.local`

### Step 6: Run the Application

```bash
cd buildspace
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser! 🎉

---

## 📱 Application Features

### ✅ Phase 1 - MVP (Fully Built)

1. **Authentication**
   - Email/Password registration and login
   - GitHub OAuth integration
   - Secure JWT sessions

2. **Developer Profiles**
   - Custom profile pages (`/profile/username`)
   - Skills, tech stack, and interests
   - Social links (GitHub, LinkedIn, Portfolio)
   - Profile editing (`/settings`)

3. **Projects & Collaboration**
   - Browse all projects (`/projects`)
   - Create new projects (`/projects/create`)
   - Project detail pages with team members
   - Join projects
   - Filter by status and recruiting status
   - Tech stack matching

4. **Opportunity Board**
   - Browse opportunities (`/opportunities`)
   - Post opportunities (`/opportunities/create`)
   - Three categories: Teammates, Hiring, Hackathon
   - Filter by category and remote/on-site

5. **Social Feed**
   - Interactive feed on dashboard (`/dashboard`)
   - Create posts
   - Like and comment on posts
   - View activity from community

6. **Developer Discovery**
   - Browse developers (`/developers`)
   - Search by name, skills, or tech stack
   - View detailed profiles

7. **Messaging System**
   - Direct messaging interface (`/messages`)
   - Conversation list
   - Real-time chat UI
   - Group chat support

8. **Smart Recommendations**
   - Personalized project recommendations
   - Skill-based matching algorithm
   - Match score calculation

---

## 🗺️ Application Structure

### Pages (Routes)

- `/` - Landing page with features
- `/auth/signin` - Sign in page
- `/auth/signup` - Registration page
- `/dashboard` - Main dashboard with feed
- `/projects` - Browse all projects
- `/projects/create` - Create new project
- `/projects/[id]` - Project detail page
- `/opportunities` - Browse opportunities
- `/opportunities/create` - Post opportunity
- `/developers` - Browse developers
- `/profile/[username]` - User profile page
- `/settings` - Edit your profile
- `/messages` - Messaging interface

### API Routes

**Authentication:**
- `POST /api/auth/signup` - User registration
- `GET/POST /api/auth/[...nextauth]` - NextAuth handlers

**Users:**
- `GET /api/users/me` - Get current user
- `PUT /api/users/me` - Update profile
- `GET /api/users/[username]` - Get user by username
- `GET /api/users/search` - Search users

**Projects:**
- `GET /api/projects` - List projects (with filters)
- `POST /api/projects` - Create project
- `GET /api/projects/[id]` - Get project details
- `PUT /api/projects/[id]` - Update project
- `DELETE /api/projects/[id]` - Delete project
- `POST /api/projects/[id]/join` - Join project
- `GET /api/projects/recommended` - Get recommendations

**Opportunities:**
- `GET /api/opportunities` - List opportunities
- `POST /api/opportunities` - Create opportunity

**Feed:**
- `GET /api/feed` - Get feed posts
- `POST /api/feed` - Create post
- `POST /api/feed/[id]/like` - Like post
- `POST /api/feed/[id]/comment` - Comment on post

**Messages:**
- `GET /api/messages/conversations` - List conversations
- `GET /api/messages/conversations/[id]` - Get messages
- `POST /api/messages` - Send message

---

## 🎨 UI/UX Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern gradient designs
- ✅ Clean navigation
- ✅ Loading states
- ✅ Empty states with CTAs
- ✅ Form validation
- ✅ Hover effects and transitions
- ✅ Status badges and tags
- ✅ Skill pills and tech stack tags
- ✅ Profile avatars with gradients

---

## 🔐 Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT session management
- ✅ Protected API routes
- ✅ Middleware-based authentication
- ✅ Input validation and sanitization
- ✅ MongoDB injection prevention

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to https://vercel.com
3. Import your repository
4. Add environment variables:
   - `MONGODB_URI`
   - `NEXTAUTH_URL` (your production URL)
   - `NEXTAUTH_SECRET`
   - `GITHUB_ID` (optional)
   - `GITHUB_SECRET` (optional)
5. Deploy!

### Deploy to Other Platforms

- **Netlify**: Supports Next.js 
- **Railway**: Great for full-stack apps with databases
- **AWS Amplify**: Enterprise-grade hosting

---

## 📊 Database Collections

1. **users** - User profiles and authentication
2. **projects** - Team projects and collaboration
3. **opportunities** - Job postings and team recruitment
4. **feedposts** - Social feed content
5. **conversations** - Message threads
6. **messages** - Individual messages
7. **notifications** - In-app notifications
8. **tasks** - Kanban board tasks

---

## 🛠️ Development Commands

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

---

## 🎯 Phase 2 Features (To Implement)

1. **Real-Time Updates**
   - Socket.io integration for live messaging
   - Real-time notifications
   - Live feed updates

2. **Advanced Features**
   - Kanban board for project management
   - Advanced search with filters
   - Dark mode toggle
   - Markdown support for descriptions

3. **Enhancements**
   - File uploads for profiles and projects
   - Email notifications
   - Activity tracking
   - Analytics dashboard

---

## 🐛 Troubleshooting

**MongoDB Connection Issues:**
- Ensure MongoDB is running locally
- Check connection string format
- Whitelist your IP in MongoDB Atlas

**GitHub OAuth Not Working:**
- Verify callback URL matches exactly
- Check Client ID and Secret
- Ensure app is not in development mode restrictions

**Build Errors:**
- Run `npm install` to ensure all dependencies are installed
- Clear `.next` folder: `rm -rf .next` (Mac/Linux) or `rmdir /s .next` (Windows)
- Restart dev server

---

## 📞 Support

Need help? Check:
- MongoDB Connection Guide: https://www.mongodb.com/docs/manual/
- NextAuth Documentation: https://next-auth.js.org/
- Next.js Documentation: https://nextjs.org/docs

---

**Happy Building! 🚀**
