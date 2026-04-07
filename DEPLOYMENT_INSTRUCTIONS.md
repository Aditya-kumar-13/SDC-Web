# 🚀 BuildSpace - Deployment Instructions

## Prerequisites Checklist

- ✅ Next.js application built
- ✅ MongoDB database set up (Local or Atlas)
- ✅ Environment variables configured
- ✅ GitHub OAuth app created (optional)

---

## 🌐 Deploy to Vercel (Easiest - Recommended)

### Step 1: Prepare Your Repository

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit - BuildSpace MVP"

# Push to GitHub
git remote add origin https://github.com/YOUR_USERNAME/buildspace.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [https://vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: **Next.js**
   - Root Directory: `./` (or `buildspace` if in subdirectory)
   - Build Command: `npm run build`
   - Output Directory: `.next`

### Step 3: Add Environment Variables

In Vercel dashboard, add these environment variables:

```
MONGODB_URI=your_mongodb_atlas_connection_string
NEXTAUTH_URL=https://your-app-name.vercel.app
NEXTAUTH_SECRET=your_generated_secret
GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret
```

### Step 4: Deploy!

Click "Deploy" and wait 2-3 minutes. Your app will be live!

### Step 5: Update GitHub OAuth Callback

If using GitHub OAuth, update your OAuth app settings:
- Homepage URL: `https://your-app-name.vercel.app`
- Callback URL: `https://your-app-name.vercel.app/api/auth/callback/github`

---

## 🐳 Deploy with Docker

### Dockerfile

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### docker-compose.yml

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/buildspace
      - NEXTAUTH_URL=http://localhost:3000
      - NEXTAUTH_SECRET=your_secret_here
    depends_on:
      - mongo
  
  mongo:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

volumes:
  mongodb_data:
```

Deploy:
```bash
docker-compose up -d
```

---

## 🌊 Deploy to Railway

1. Go to [https://railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Add MongoDB service:
   - Click "+ New" → "Database" → "MongoDB"
   - Railway will provide `MONGODB_URI` automatically
5. Add other environment variables in the Variables tab
6. Deploy!

Railway provides:
- Automatic deployments on git push
- Built-in MongoDB
- Custom domains
- SSL certificates

---

## 📦 Deploy to Netlify

1. Go to [https://netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Add environment variables
6. Deploy!

Note: You'll need external MongoDB (Atlas recommended)

---

## ☁️ Deploy to AWS (Advanced)

### Using AWS Amplify

1. Go to AWS Amplify Console
2. Connect your GitHub repository
3. Configure build settings:
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm install
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```
4. Add environment variables
5. Deploy!

---

## 🔧 Post-Deployment Checklist

- [ ] Verify database connection
- [ ] Test authentication (both email and GitHub)
- [ ] Create test account and profile
- [ ] Test creating projects
- [ ] Test posting opportunities
- [ ] Test messaging system
- [ ] Verify all API routes work
- [ ] Check mobile responsiveness
- [ ] Set up custom domain (optional)
- [ ] Configure production logging
- [ ] Set up monitoring (optional)

---

## 🔒 Security Recommendations

1. **Environment Variables**
   - Never commit `.env.local` to git
   - Use different secrets for dev/production
   - Rotate secrets regularly

2. **MongoDB**
   - Enable authentication
   - Whitelist only necessary IPs
   - Use connection string with credentials
   - Enable SSL/TLS for Atlas

3. **NextAuth**
   - Use strong NEXTAUTH_SECRET (32+ characters)
   - Set secure cookies in production
   - Implement rate limiting (future enhancement)

4. **API Routes**
   - All protected routes check authentication
   - Input validation on all endpoints
   - Sanitize user inputs

---

## 📊 Monitoring & Analytics

### Recommended Tools

- **Vercel Analytics**: Built-in with Vercel deployment
- **Sentry**: Error tracking and monitoring
- **LogRocket**: Session replay and debugging
- **MongoDB Atlas**: Database monitoring

### Set Up Logging

Add to your API routes for production:

```typescript
if (process.env.NODE_ENV === 'production') {
  console.log('[API]', method, url, { userId: session?.user?.id });
}
```

---

## 🔄 Continuous Deployment

### GitHub Actions (Example)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '20'
      - run: npm install
      - run: npm run build
      - run: npm run lint
```

---

## 🌍 Custom Domain Setup

### Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Update `NEXTAUTH_URL` environment variable
5. Update GitHub OAuth callback URL

---

## 📈 Scaling Considerations

As your app grows:

1. **Database Indexing** (Already implemented in models)
2. **Caching** - Add Redis for session storage
3. **CDN** - Vercel provides this automatically
4. **Load Balancing** - Use Vercel's edge network
5. **Database Sharding** - MongoDB Atlas M10+ clusters

---

## 🎉 You're Live!

Your BuildSpace platform is now deployed and ready to connect developers worldwide!

**Next Steps:**
- Share with your community
- Gather feedback
- Iterate and improve
- Add Phase 2 features

---

**Need help?** Open an issue on GitHub or check the documentation.
