# Portfolio Website - Complete File Structure

## 📁 Project Structure

```
portfolio-website/
│
├── client/                          # Frontend React application
│   ├── src/
│   │   ├── components/              # Reusable React components
│   │   │   ├── Navbar.tsx          # Sticky navigation bar with smooth scrolling
│   │   │   ├── Hero.tsx            # Hero section with intro and avatar
│   │   │   ├── About.tsx           # About section with career objective & education
│   │   │   ├── Skills.tsx          # Skills section with animated cards & icons
│   │   │   ├── Experience.tsx      # Experience timeline (PROPERLY ALIGNED!)
│   │   │   ├── Projects.tsx        # Projects showcase cards
│   │   │   ├── Contact.tsx         # Contact information section
│   │   │   ├── Footer.tsx          # Footer with back to top button
│   │   │   │
│   │   │   └── examples/           # Component examples (for preview)
│   │   │       ├── Navbar.tsx
│   │   │       ├── Hero.tsx
│   │   │       ├── About.tsx
│   │   │       ├── Skills.tsx
│   │   │       ├── Experience.tsx
│   │   │       ├── Projects.tsx
│   │   │       ├── Contact.tsx
│   │   │       └── Footer.tsx
│   │   │
│   │   ├── data/                    # Data files for easy content management
│   │   │   └── projects.ts         # ⭐ EDIT THIS FILE TO ADD NEW PROJECTS!
│   │   │
│   │   ├── pages/                   # Page components
│   │   │   ├── Portfolio.tsx       # Main portfolio page
│   │   │   └── not-found.tsx       # 404 page
│   │   │
│   │   ├── lib/                     # Utility libraries
│   │   │   └── queryClient.ts      # React Query configuration
│   │   │
│   │   ├── components/ui/           # Shadcn UI components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   └── ... (more UI components)
│   │   │
│   │   ├── App.tsx                  # Main app component with routing
│   │   ├── main.tsx                 # ⭐ Vite entry point
│   │   └── index.css                # Global styles with Tailwind & theme colors
│   │
│   └── index.html                   # HTML template with meta tags
│
├── server/                          # Backend Express server
│   ├── routes.ts                    # API routes (if needed in future)
│   ├── storage.ts                   # Storage interface (if needed in future)
│   ├── vite.ts                      # Vite middleware setup
│   └── index.ts                     # Server entry point
│
├── shared/                          # Shared types between frontend and backend
│   └── schema.ts                    # Data schemas
│
├── attached_assets/                 # Your assets
│   ├── generated_images/            # Generated images
│   │   └── Professional_developer_headshot_146035ff.png  # Your avatar
│   └── [your resume text file]
│
├── vite.config.ts                   # ⭐ Vite configuration
├── tailwind.config.ts              # Tailwind CSS configuration
├── tsconfig.json                    # TypeScript configuration
├── package.json                     # Project dependencies & scripts
├── design_guidelines.md             # Design system documentation
├── SETUP_GUIDE.md                  # Setup instructions for VS Code
└── FILE_STRUCTURE.md               # This file!
```

## 🎯 How to Add/Update Content

### ✅ To Add New Projects (SUPER EASY!):

**File:** `client/src/data/projects.ts`

Just copy this template and fill it in:
```typescript
{
  title: 'Your Project Name',
  description: 'Brief description of what your project does',
  technologies: ['React', 'Node.js', 'MongoDB', 'etc'],
  features: [
    'Feature 1 description',
    'Feature 2 description',
    'Feature 3 description',
  ],
  isMajor: false,  // Set to true to show "Major Project" badge
}
```

### ✅ To Update Skills:

**File:** `client/src/components/Skills.tsx`

Edit the `skillCategories` array (around line 31):
```typescript
{
  category: 'Frontend',
  skills: [
    { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
    { name: 'CSS', icon: FaCss3Alt, color: '#1572B6' },
    // Add more skills here...
  ],
}
```

### ✅ To Update Experience:

**File:** `client/src/components/Experience.tsx`

Edit the `experiences` array (around line 12):
```typescript
{
  company: 'Company Name',
  role: 'Your Role',
  duration: 'Start - End',
  description: 'What you did',
  current: false,  // Set to true for current position
}
```

### ✅ To Update Contact Information:

**File:** `client/src/components/Contact.tsx`

Edit the `contactInfo` array (around line 11):
```typescript
{
  icon: Mail,
  label: 'Email',
  value: 'your@email.com',
  link: 'mailto:your@email.com',
}
```

### ✅ To Update About Section:

**File:** `client/src/components/About.tsx`

- Career objective: Line 59
- Education: `education` array around line 13

### ✅ To Update Colors/Theme:

**File:** `client/src/index.css`

The theme uses CSS variables. Main color is primary (blue accent):
```css
--primary: 217 91% 45%;  /* Blue accent color */
```

## 🎨 Key Features

- ✅ Sticky navbar with smooth scrolling to sections
- ✅ Animated sections with Framer Motion
- ✅ Responsive Bootstrap grid layout
- ✅ React Icons for all skill representations
- ✅ Professional blue accent theme (#3B82F6)
- ✅ Mobile-friendly responsive design
- ✅ Properly aligned experience timeline
- ✅ Easy-to-update projects data file
- ✅ SEO optimized with meta tags

## 🚀 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type check
npm run check
```

## 📦 Main Technologies

| Technology | Purpose |
|------------|---------|
| **React** | UI framework |
| **TypeScript** | Type safety |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Utility-first styling |
| **Bootstrap 5** | Grid system & utilities |
| **Framer Motion** | Smooth animations |
| **React Icons** | Icon library (Font Awesome, Simple Icons) |
| **Wouter** | Lightweight routing |
| **Express** | Backend server |
| **Shadcn/ui** | Pre-built UI components |

## 🔧 Important Paths & Aliases

When importing in your code, use these aliases:

```typescript
import Component from '@/components/Component'     // client/src/components/
import { type } from '@shared/schema'              // shared/
import image from '@assets/image.png'              // attached_assets/
```

## 📝 Component Files Explained

### Main Components (client/src/components/):

| File | Description |
|------|-------------|
| `Navbar.tsx` | Top navigation with smooth scroll, mobile menu |
| `Hero.tsx` | Introduction section with name, role, CTA buttons |
| `About.tsx` | Career objective and education timeline |
| `Skills.tsx` | Categorized skill cards with hover animations |
| `Experience.tsx` | Professional experience timeline |
| `Projects.tsx` | Project showcase cards with tech badges |
| `Contact.tsx` | Contact information with clickable links |
| `Footer.tsx` | Footer with copyright and back-to-top |

### Data Files (client/src/data/):

| File | Description |
|------|-------------|
| `projects.ts` | **⭐ Edit here to add projects easily!** |

### Pages (client/src/pages/):

| File | Description |
|------|-------------|
| `Portfolio.tsx` | Main page combining all sections |
| `not-found.tsx` | 404 error page |

## 🎯 Quick Tips

1. **Adding a new project?** → Edit `client/src/data/projects.ts`
2. **Changing colors?** → Edit `client/src/index.css` (CSS variables)
3. **Updating personal info?** → Edit individual component files
4. **Adding new section?** → Create component → Add to `Portfolio.tsx`
5. **Hot reload enabled** → Changes show instantly in browser!

## 📱 Responsive Breakpoints

- Mobile: `< 768px`
- Tablet: `768px - 1024px`
- Desktop: `> 1024px`

All components are fully responsive and tested on all screen sizes!

## 🎉 You're Ready!

Everything is organized for easy updates. Start by adding your own projects in `client/src/data/projects.ts`!
