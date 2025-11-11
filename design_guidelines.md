# Portfolio Website Design Guidelines for Shivasharanappa

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern developer portfolios like those of GitHub developers, Dribbble designers, and contemporary portfolio platforms. The design prioritizes clean presentation of technical content with personality and visual interest.

## Core Design Principles
- Professional yet approachable aesthetic for a Front-End Developer
- Clean, modern layouts with purposeful white space
- Light, airy feel with strategic blue accents for emphasis
- Content-first approach showcasing technical skills and projects
- Smooth, subtle animations that enhance rather than distract

## Typography
- **Primary Font**: Inter or Poppins (Google Fonts) for modern, technical feel
- **Hero Heading**: Bold, 3xl to 5xl on desktop, emphasizing name
- **Role/Title**: Medium weight, xl to 2xl, blue accent color
- **Section Headings**: Bold, 2xl to 3xl
- **Body Text**: Regular weight, base to lg, readable line-height (1.6-1.8)
- **Cards/Labels**: Medium weight, sm to base

## Layout System
- **Spacing Units**: Tailwind/Bootstrap spacing with 4, 8, 12, 16, 24, 32 as primary units
- **Container**: max-width 1200px with responsive padding (px-4 mobile, px-8 desktop)
- **Section Padding**: py-16 to py-24 for breathing room between sections
- **Grid System**: Bootstrap's 12-column grid with responsive breakpoints

## Component Library

### Navigation
- Sticky navbar at top, clean white background with subtle shadow on scroll
- Logo/name on left, navigation links on right (horizontal desktop, hamburger mobile)
- Smooth scroll behavior with offset for sticky header
- Active section highlighting in navigation

### Hero Section
- Full viewport height (80-100vh) with centered content
- **Image**: Professional headshot or workspace photo (400x400px, circular or square with rounded corners)
- Animated text introduction with staggered entrance
- Name in large, bold typography
- Role subtitle with blue accent
- Brief tagline or one-liner
- Primary CTA button ("View Projects" or "Contact Me") with blue background
- Subtle background pattern or gradient (light gray to white)

### About Section
- Two-column layout on desktop (image left, content right), stacked on mobile
- **Image**: Professional photo or illustration placeholder
- Career objective text with emphasis on key phrases
- Education timeline with institution, degree, year, and GPA
- Clean, card-based presentation for education entries

### Skills Section
- Grid layout: 3-4 columns desktop, 2 columns tablet, 1 column mobile
- Individual skill cards with:
  - Icon at top (React Icons: DiHtml5, DiCss3, DiReact, DiJava, DiGithubBadge, etc.)
  - Skill name below
  - Subtle shadow and border
  - Hover effect: lift (translateY -4px) + increased shadow
  - Transition duration: 300ms ease
- Group by category: Frontend, Backend, Database, Testing, Tools
- Icons sized 48-64px, blue accent color

### Experience Section
- Timeline layout (vertical line connecting experiences)
- Each experience card includes:
  - Company name (bold)
  - Role title
  - Duration (dates)
  - Brief description of responsibilities
  - Alternating left/right on desktop, stacked on mobile
- Visual timeline markers (circles) at blue accent color

### Projects Section
- Card-based grid: 2 columns desktop, 1 column mobile
- Each project card:
  - **Image**: Project screenshot or placeholder (16:9 aspect ratio)
  - Project title (bold, lg)
  - Technology stack (small badges/pills with blue border)
  - Description (2-3 lines)
  - Hover effect: scale slightly (1.02-1.05) + shadow increase
  - "View Details" link or button on hover overlay
- Highlight major project vs regular projects

### Contact Section
- Centered layout with contact information
- Large contact icons (email, LinkedIn, phone) with labels
- Contact card with subtle background
- Call-to-action: "Let's Connect" or "Get In Touch"
- Icons sized 32-40px in blue accent

### Footer
- Simple, clean footer with copyright, social links, and "Back to Top" link
- Minimal height, dark text on light background

## Animations Strategy
**Entry Animations** (Framer Motion):
- Fade in + slide up (translateY 20px to 0) for section headers
- Stagger children for skill cards and project cards (50ms delay between each)
- Hero text: Typewriter effect or fade-in with slight delay between lines

**Interaction Animations**:
- Card hover: Transform scale + shadow transition (300ms)
- Button hover: Slight scale (1.05) + subtle shadow
- Navbar: Smooth background transition on scroll
- Scroll-triggered animations: Elements fade/slide in when entering viewport (use Intersection Observer)

**Keep animations subtle**: 200-400ms duration, easing functions (ease-out, ease-in-out)

## Color Palette
- **Primary Blue Accent**: #3B82F6 or similar vibrant blue
- **Background**: #FFFFFF (pure white) or #F9FAFB (very light gray)
- **Text Primary**: #1F2937 (dark gray)
- **Text Secondary**: #6B7280 (medium gray)
- **Card Background**: #FFFFFF with subtle border #E5E7EB
- **Shadows**: Use rgba(0,0,0,0.1) for subtle depth

## Responsive Behavior
- **Mobile** (<768px): Single column, stacked sections, hamburger menu
- **Tablet** (768-1024px): 2-column grids where appropriate
- **Desktop** (>1024px): Full multi-column layouts, horizontal navigation

## Images
1. **Hero Image**: Professional headshot or developer workspace (circular, 300-400px)
2. **About Section**: Another professional photo or illustration
3. **Project Images**: Screenshots or mockups (1200x675px recommended, 16:9 ratio)
4. **Placeholder**: Use image services or solid color backgrounds with icon overlays until real images available

## Accessibility
- Sufficient contrast ratios (WCAG AA minimum)
- Focus states for all interactive elements (blue outline)
- Semantic HTML through React components
- Alt text for all images
- Keyboard navigation support