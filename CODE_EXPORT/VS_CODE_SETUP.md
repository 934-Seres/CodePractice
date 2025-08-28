# Visual Studio Code Setup Guide

## 1. Download and Extract

1. Download the `CODE_EXPORT` folder from Replit
2. Extract to your desired location
3. Open the folder in Visual Studio Code

## 2. Install Recommended Extensions

Install these VS Code extensions for the best development experience:

### Required:
- **TypeScript and JavaScript Language Features** (built-in)
- **Tailwind CSS IntelliSense** - Intelligent Tailwind CSS tooling

### Recommended:
- **ES7+ React/Redux/React-Native snippets** - Helpful React snippets
- **Auto Rename Tag** - Auto rename paired HTML/JSX tags
- **Bracket Pair Colorizer 2** - Colorize matching brackets
- **GitLens** - Supercharge Git capabilities
- **Thunder Client** - Test API endpoints directly in VS Code

## 3. Workspace Settings

Create `.vscode/settings.json` in your project root:

```json
{
  "typescript.preferences.importModuleSpecifier": "relative",
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "tailwindCSS.includeLanguages": {
    "typescript": "javascript",
    "typescriptreact": "javascript"
  },
  "tailwindCSS.experimental.classRegex": [
    ["clsx\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"],
    ["classnames\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"],
    ["cn\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ]
}
```

## 4. Database Setup Options

### Option A: Local PostgreSQL
1. Install PostgreSQL locally
2. Create a database: `createdb marketplace_db`
3. Update DATABASE_URL in .env

### Option B: Cloud PostgreSQL (Recommended)
1. Sign up for a free PostgreSQL service:
   - **Neon** (recommended): https://neon.tech
   - **Supabase**: https://supabase.com
   - **Railway**: https://railway.app
2. Copy connection string to .env

## 5. Quick Start Commands

```bash
# Make setup script executable (Mac/Linux)
chmod +x setup.sh
./setup.sh

# Or manual setup:
npm install
cp .env.example .env
# Edit .env with your database URL
npm run db:push
npm run dev
```

## 6. Project Structure Overview

```
├── client/src/           # React frontend
│   ├── components/       # Reusable UI components
│   ├── pages/           # Page components
│   ├── hooks/           # Custom React hooks
│   └── lib/             # Utilities
├── server/              # Express backend
│   ├── routes.ts        # API endpoints
│   ├── storage.ts       # Database operations
│   └── replitAuth.ts    # Authentication
├── shared/              # Shared types/schemas
└── config files         # Vite, Tailwind, etc.
```

## 7. Development Workflow

1. **Start dev server**: `npm run dev`
2. **Check types**: `npm run check`
3. **Update database**: `npm run db:push`
4. **Build for production**: `npm run build`

## 8. Debugging Tips

- Use VS Code's built-in debugger for Node.js
- Install "React Developer Tools" browser extension
- Use Network tab in browser dev tools to debug API calls
- Check console for React/TypeScript errors

## 9. Common Issues

### Port already in use:
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### Database connection error:
- Verify DATABASE_URL format
- Check database is running
- Ensure database exists

### Import errors:
- Check if all dependencies installed: `npm install`
- Verify TypeScript paths in tsconfig.json

Ready to develop! 🚀