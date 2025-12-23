# Portfolio Website Template

A modern, responsive portfolio website built with Next.js 16, TypeScript, and Tailwind CSS. This template features a clean, minimal design with dark/light theme support and fully customizable content structure.

---

## Features

- Built with Next.js 16 App Router and React 19
- Full TypeScript support with strict mode
- Responsive design optimized for all devices
- Dark and light theme toggle with custom color schemes
- Integrated blog system with structured content blocks
- Static site generation for optimal performance
- Easy content customization through TypeScript files
- SEO-ready with proper metadata and OpenGraph tags
- Zero configuration required

---

## Prerequisites

- Node.js v18 or higher
- pnpm package manager (or npm/yarn as alternatives)

---

## Installation

```bash
# Navigate to project directory
cd portfolio-website-design

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The application will be available at `http://localhost:3000`

---

## Build Commands

```bash
# Development server
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start
```

---

## Project Structure

```
portfolio-website-design/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage
│   ├── layout.tsx         # Root layout with metadata
│   ├── globals.css        # Global styles and theme variables
│   ├── blog/              # Blog listing and individual posts
│   ├── projects/          # Projects showcase page
│   ├── work/              # Work experience page
│   ├── certifications/    # Certifications page
│   └── interests/         # Personal interests page
│
├── components/            # Reusable React components
│   ├── navigation.tsx    # Navigation bar with theme toggle
│   ├── hero.tsx          # Homepage header section
│   ├── contact.tsx       # Footer with social links
│   ├── about.tsx         # Skills section component
│   ├── theme-provider.tsx # Theme context provider
│   └── blog/             # Blog-specific components
│
├── content/              # Content data files
│   └── blog/            # Individual blog post files
│
├── lib/                  # Utility functions
│   ├── blog-data.ts     # Blog post aggregation logic
│   └── utils.ts         # Helper functions
│
├── types/                # TypeScript type definitions
│   └── blog.ts          # Blog content type definitions
│
├── hooks/                # Custom React hooks
│   ├── use-mobile.ts    # Mobile device detection
│   └── use-toast.ts     # Toast notification management
│
└── public/               # Static assets directory
    └── resume.pdf       # Resume file (add your own)
```

---

## Customization Guide

### Personal Information

**Update Name and Bio**

Edit `components/hero.tsx`:
```tsx
<h1>your.name</h1>
<p>your title · your expertise · your location</p>
```

Edit `components/navigation.tsx` for the navigation bar name.

Edit `components/contact.tsx` for the footer username.

**Update Site Metadata**

Edit `app/layout.tsx` to update SEO metadata:
```tsx
export const metadata: Metadata = {
  title: "Your Name — Your Title",
  description: "Your professional description",
  // ... OpenGraph and Twitter card settings
}
```

---

### Social Links

Edit `components/contact.tsx` to update contact information:
```tsx
<a href="mailto:your.email@example.com">
<a href="https://linkedin.com/in/yourprofile">
<a href="https://github.com/yourusername">
```

---

### Skills Section

Edit `components/about.tsx` to modify skill categories:
```tsx
const skillCategories = [
  {
    category: "frontend",
    skills: "your, technologies, here",
  },
  // Add or modify categories as needed
]
```

---

### Work Experience

Edit `app/work/page.tsx` where experience is defined as inline JSX. Each position follows this structure:

```tsx
<div className="group space-y-2">
  <h2>Position Title</h2>
  <p>Company Name -- Description</p>
  <ul>
    <li>Achievement or responsibility</li>
    <li>Another achievement</li>
  </ul>
</div>
```

---

### Projects

Edit `app/projects/page.tsx` and modify the projects array:

```tsx
const _projects: Project[] = [
  {
    title: "project name",
    timeframe: "2025",
    subtitle: "project category",
    description: "detailed project description",
    highlights: ["technology 1", "technology 2"],
    githubUrl: "https://github.com/username/repo",
    liveUrl: "https://project-url.com",
  },
]
```

---

### Blog Posts

**Creating a New Blog Post**

1. Create a new file in `content/blog/` (e.g., `blog5.ts`):

```tsx
import { BlogPost } from "@/types/blog"

export const blog5: BlogPost = {
  title: "Your Blog Post Title",
  date: "Month Year",
  description: "Brief description for listing page",
  content: [
    { type: "text", content: "Paragraph content" },
    { type: "heading", content: "Section Title" },
    { type: "code", lang: "javascript", content: "code here" },
    { type: "terminal", content: "$ command" },
    { type: "list", items: ["item 1", "item 2"] },
  ],
}
```

2. Register the post in `lib/blog-data.ts`:

```tsx
import { blog5 } from "@/content/blog/blog5"

export const blogPosts: Record<string, BlogPost> = {
  // ... existing posts
  "blog5": blog5,
}
```

**Available Content Block Types:**
- `text` - Standard paragraph
- `heading` - Section heading
- `code` - Code block with syntax highlighting
- `terminal` - Terminal command display
- `list` - Bullet point list

---

### Interests and Hobbies

Edit `app/interests/page.tsx` directly in the JSX to update personal interests content.

---

### Resume File

Place your resume PDF file in the `public/` directory with the filename `resume.pdf`. The homepage already links to this location.

---

### Theme Customization

Edit `app/globals.css` to customize color schemes:

**Accent Colors:**
```css
:root {
  --accent-color: oklch(0.42 0.15 25);  /* Light mode accent */
}

.dark {
  --accent-color: oklch(0.55 0.09 145);  /* Dark mode accent */
}
```

**Background Colors:**
```css
:root {
  --background: oklch(0.91 0.02 75);  /* Light mode background */
}

.dark {
  --background: oklch(0.11 0 0);  /* Dark mode background */
}
```

Use an OKLCH color picker tool to find precise color values.

---

## Deployment

### General Deployment Process

1. Push your code to a GitHub repository
2. Choose your preferred hosting platform (Netlify, Vercel, Railway, etc.)
3. Connect your GitHub repository to the platform
4. The platform will auto-detect Next.js configuration
5. Deploy

No environment variables are required for basic deployment.

### Alternative Hosting

For static hosting, build the project:

```bash
pnpm build
```

The output in `.next/` can be deployed to any static hosting service.

---

## Content Location Reference

| Content Type | File Location |
|--------------|---------------|
| Name and bio | `components/hero.tsx`, `components/navigation.tsx`, `components/contact.tsx` |
| Site metadata | `app/layout.tsx` |
| Social links | `components/contact.tsx` |
| Skills | `components/about.tsx` |
| Work experience | `app/work/page.tsx` |
| Projects | `app/projects/page.tsx` |
| Blog posts | `content/blog/*.ts` and `lib/blog-data.ts` |
| Interests | `app/interests/page.tsx` |
| Theme colors | `app/globals.css` |
| Resume | `public/resume.pdf` |

---

## Technology Stack

- **Framework:** Next.js 16 with App Router
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4
- **UI Components:** Custom components
- **Icons:** Lucide React
- **Fonts:** Geist Sans and Geist Mono
- **Theme Management:** CSS variables with React Context

---

## Troubleshooting

### Build Failures

Clear the build cache and reinstall dependencies:

```bash
rm -rf .next
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm build
```

### Style Issues

Verify that `app/globals.css` is imported in `app/layout.tsx` and that Tailwind CSS v4 is properly installed in devDependencies.

### Blog Post Not Displaying

1. Confirm the blog post is properly exported from its file
2. Verify it is imported in `lib/blog-data.ts`
3. Check that the slug key matches between the import and the blogPosts object

### Theme Toggle Issues

Ensure `ThemeProvider` wraps all page content and that localStorage is enabled in your browser.

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

The MIT License allows you to:
- Use this template for personal or commercial projects
- Modify and customize it without restriction
- Distribute your modified versions
- No attribution required in your deployed portfolio (though appreciated)

---

## Additional Notes

- Test all changes locally with `pnpm build` before deploying
- Commit changes frequently to maintain version history
- All content files use TypeScript for type safety
- The blog system supports multiple content block types for flexibility
