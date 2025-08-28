# Marketplace & Job Portal Platform - Code Export

## Project Overview
A full-stack marketplace and job portal platform built with React and Express.js featuring product listings, job postings, and application system with Replit authentication.

## Tech Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Express.js, Node.js, TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Replit Auth (OpenID Connect)
- **State Management**: TanStack Query
- **Build Tool**: Vite

## Project Structure
```
/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── header.tsx
│   │   │   │   └── footer.tsx
│   │   │   ├── marketplace/
│   │   │   │   ├── product-card.tsx
│   │   │   │   └── post-product-modal.tsx
│   │   │   ├── jobs/
│   │   │   │   ├── job-card.tsx
│   │   │   │   ├── post-job-modal.tsx
│   │   │   │   └── application-modal.tsx
│   │   │   └── ui/ (shadcn components)
│   │   ├── hooks/
│   │   │   ├── useAuth.ts
│   │   │   ├── use-toast.ts
│   │   │   └── use-mobile.tsx
│   │   ├── lib/
│   │   │   ├── queryClient.ts
│   │   │   ├── utils.ts
│   │   │   └── authUtils.ts
│   │   ├── pages/
│   │   │   ├── landing.tsx
│   │   │   ├── home.tsx
│   │   │   ├── marketplace.tsx
│   │   │   ├── jobs.tsx
│   │   │   ├── dashboard.tsx
│   │   │   └── not-found.tsx
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   └── index.html
├── server/
│   ├── index.ts
│   ├── routes.ts
│   ├── storage.ts
│   ├── db.ts
│   ├── replitAuth.ts
│   └── vite.ts
├── shared/
│   └── schema.ts
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── drizzle.config.ts
├── tsconfig.json
├── postcss.config.js
├── components.json
└── replit.md
```

## Environment Variables Needed
- `DATABASE_URL` - PostgreSQL connection string
- `SESSION_SECRET` - Session secret for authentication
- `REPL_ID` - Replit app ID
- `REPLIT_DOMAINS` - Comma-separated list of domains
- `ISSUER_URL` - OpenID Connect issuer URL (default: https://replit.com/oidc)

## Installation Instructions for Local Development

1. **Clone/Download the project files**

2. **Install dependencies:**
```bash
npm install
```

3. **Set up PostgreSQL database:**
   - Install PostgreSQL locally or use a cloud service
   - Create a database
   - Update DATABASE_URL in environment variables

4. **Configure environment variables:**
   Create a `.env` file with:
```env
DATABASE_URL=your_postgresql_connection_string
SESSION_SECRET=your_session_secret_key
REPL_ID=your_replit_app_id
REPLIT_DOMAINS=localhost:5000
ISSUER_URL=https://replit.com/oidc
```

5. **Push database schema:**
```bash
npm run db:push
```

6. **Start development server:**
```bash
npm run dev
```

## Key Features
- User authentication with Replit Auth
- Product marketplace with categories and conditions
- Job portal with application system
- User dashboard for managing content
- Responsive design with dark/light mode
- File upload support for product images
- Search and filtering capabilities
- Professional UI components

## API Endpoints
- `GET /api/auth/user` - Get current user
- `GET /api/products` - List products with filters
- `POST /api/products` - Create new product
- `GET /api/jobs` - List jobs with filters
- `POST /api/jobs` - Create new job
- `POST /api/applications` - Submit job application
- `GET /api/applications` - Get user applications

This export contains the complete, production-ready codebase for your marketplace and job portal platform.