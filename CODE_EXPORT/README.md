# Marketplace & Job Portal Platform

## Quick Setup for Visual Studio Code

### 1. Prerequisites
- Node.js 18+ installed
- PostgreSQL database (local or cloud)
- VS Code with recommended extensions:
  - TypeScript and JavaScript Language Features
  - Tailwind CSS IntelliSense
  - ES7+ React/Redux/React-Native snippets

### 2. Installation Steps

```bash
# 1. Navigate to project directory
cd marketplace-job-portal

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env
# Edit .env with your database credentials

# 4. Push database schema
npm run db:push

# 5. Start development server
npm run dev
```

### 3. Environment Variables (.env)
```env
DATABASE_URL=postgresql://username:password@localhost:5432/marketplace_db
SESSION_SECRET=your-super-secret-session-key-here
REPL_ID=your-app-id
REPLIT_DOMAINS=localhost:5000
ISSUER_URL=https://replit.com/oidc
```

### 4. Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run check` - TypeScript type checking
- `npm run db:push` - Push database schema changes

### 5. Project Features
- ✅ User authentication (Replit Auth)
- ✅ Product marketplace with categories
- ✅ Job portal with applications
- ✅ File upload support
- ✅ Responsive design
- ✅ TypeScript throughout
- ✅ Modern UI components

### 6. Tech Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL + Drizzle ORM
- **Auth**: Replit Auth (OpenID Connect)
- **State**: TanStack Query
- **Build**: Vite

The application will run on http://localhost:5000 after starting the dev server.