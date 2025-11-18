# Portfolio Website - Setup Guide

## ✅ This IS Already a Vite Project!

Your portfolio is built with:
- **Vite** - Fast build tool
- **React** - UI library  
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Express** - Backend server

## 🚀 Running in VS Code (Local Setup)

### Method 1: Download from replit

1. **Download the project:**
   - In replit, click the three dots menu (⋮) in the top right
   - Select "Download as zip"
   - Extract the zip file to your local machine

2. **Open in VS Code:**
   ```bash
   cd path/to/extracted/folder
   code .
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   - Navigate to: `http://localhost:5000`

### Method 2: Clone with Git (if you have GitHub connected)

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd portfolio-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

## 📦 Available Scripts

```bash
# Development server (runs both frontend and backend)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type check
npm run check
```

## 🔧 Project Structure (Vite Configuration)

### vite.config.ts
```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": "./client/src",           // Import from @/components
      "@shared": "./shared",          // Import from @shared
      "@assets": "./attached_assets", // Import from @assets
    },
  },
  root: "./client",                   // Frontend root directory
  build: {
    outDir: "../dist/public",         // Production build output
  },
});
```

### How Vite is Used:
- ✅ **Fast HMR** (Hot Module Replacement) - Instant updates when you save
- ✅ **TypeScript** - Built-in TS support
- ✅ **React** - JSX/TSX support with fast refresh
- ✅ **Path Aliases** - Clean imports with `@/` prefix
- ✅ **Optimized Build** - Production builds are optimized

## 📁 Key Files for Vite Project

```
portfolio-website/
├── vite.config.ts          # ⭐ Vite configuration
├── package.json            # Dependencies & scripts
├── tsconfig.json           # TypeScript config
├── tailwind.config.ts      # Tailwind CSS config
│
├── client/                 # Frontend (Vite builds this)
│   ├── index.html         # Entry HTML
│   └── src/
│       ├── main.tsx       # ⭐ Vite entry point
│       ├── App.tsx        # Main React component
│       └── components/    # Your components
│
└── server/                # Backend (Express)
    └── index.ts           # Server entry point
```

## 🎯 Making Changes in VS Code

### 1. Edit Components:
```bash
client/src/components/
├── Hero.tsx        # Edit your intro section
├── Skills.tsx      # Add/remove skills
├── Projects.tsx    # Update projects
└── etc...
```

### 2. Add New Projects:
Edit: `client/src/data/projects.ts`

### 3. Update Styles:
Edit: `client/src/index.css`

### 4. Hot Reload Works:
- Save any file
- Browser automatically updates
- No manual refresh needed!

## 🔥 VS Code Recommended Extensions

Install these for the best experience:

1. **ES7+ React/Redux/React-Native snippets**
2. **Tailwind CSS IntelliSense**
3. **TypeScript Vue Plugin (Volar)**
4. **Prettier - Code formatter**
5. **ESLint**

## ⚙️ Environment Variables (if needed)

Create `.env` file in root:
```env
# Add any environment variables here
# VITE_API_URL=http://localhost:5000
```

**Note:** Vite env vars must be prefixed with `VITE_` to be accessible in frontend!

## 🐛 Troubleshooting

### Port already in use:
```bash
# Kill the process on port 5000
npx kill-port 5000
npm run dev
```

### Dependencies issues:
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Build errors:
```bash
# Check TypeScript errors
npm run check
```

## 📚 Learn More

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)

## 🎉 You're All Set!

Your portfolio is a modern Vite + React project ready to:
- ✅ Run in VS Code locally
- ✅ Edit with hot reload
- ✅ Build for production
- ✅ Deploy anywhere (Vercel, Netlify, etc.)

Happy coding! 🚀
