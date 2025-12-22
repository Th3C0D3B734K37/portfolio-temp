# Gayathra Bhatt Portfolio - Complete Design System

## Design Philosophy

This portfolio embodies **brutal minimalism** - a design approach that prioritizes clarity, readability, and honest content presentation over decoration. Every element serves a purpose, nothing is there just to look pretty.

### Core Principles

1. **Content First**: Typography and spacing create hierarchy, not colors or boxes
2. **Honest & Fun**: No corporate speak, no boasting - just real talk about work
3. **Performance**: Zero unnecessary dependencies, instant load times
4. **Accessibility**: Readable at any size, works without JavaScript for core content
5. **Timeless**: No trends, no fancy effects - just good design that lasts

---

## Color System

### Light Theme
- **Background**: `#E6E0D6` (warm beige, easy on eyes)
- **Text**: Near black `oklch(0.15 0 0)` for body text
- **Muted Text**: `oklch(0.5 0 0)` for secondary information
- **Accent**: `#9B2C2C` (dark red for interactive elements)
- **Border**: `oklch(0.85 0.02 75)` (subtle, barely there)

### Dark Theme
- **Background**: `oklch(0.11 0 0)` (near black, not pure black)
- **Text**: `oklch(0.95 0 0)` (off-white, comfortable for long reading)
- **Muted Text**: `oklch(0.55 0 0)` for secondary information
- **Accent**: `oklch(0.65 0.18 142)` (muted green for interactivity)
- **Border**: `oklch(0.22 0 0)` (subtle separation)

**Color Usage Rules**:
- Use accent color ONLY for interactive elements (links, hover states, theme toggle)
- Never use accent for decoration
- Text must pass WCAG AA contrast requirements minimum
- Dark theme green ≠ light theme red (different moods, both work)

---

## Typography

### Font Family
- **Primary**: Geist (sans-serif, geometric, highly legible)
- **Monospace**: Geist Mono (for code blocks only)
- Maximum 1 font family for interface text

### Type Scale (Mobile → Desktop)

```
Hero Name: 24px → 32px (text-2xl md:text-3xl)
Page Titles: 32px → 48px (text-2xl md:text-3xl lg:text-4xl)
Section Headings: 18px → 24px (text-lg md:text-xl)
Project Numbers: 16px → 18px (text-base md:text-lg)
Body Text: 14px → 15px (text-sm md:text-[15px])
Metadata: 11px → 12px (text-xs md:text-sm)
Code: 12px → 13px (text-xs md:text-[13px])
```

### Type Styles
- **Font Weight**: Normal (400) for everything, no bold unless critical emphasis
- **Line Height**: 1.6 (`leading-relaxed`) for body text, tighter for headings
- **Letter Spacing**: Default (no custom tracking except uppercase labels)
- **Text Color**: Full opacity for headings, 90% for body, 50% for metadata

---

## Layout & Spacing

### Container System
```
max-width: 768px (max-w-3xl)
Horizontal Padding: 20px mobile → 32px desktop (px-5 md:px-8)
```

**Frame Alignment**: Every page element aligns to the same container bounds - from logo to footer, everything sits within the same vertical guides.

### Vertical Rhythm

```
Micro Spacing (within components): 8px, 12px, 16px
Section Spacing: 48px mobile → 64px desktop
Page Top Padding: 80px mobile → 128px desktop
Inter-paragraph: 24px
```

### Responsive Breakpoints
```
Mobile: < 768px
Tablet: 768px - 1024px (md:)
Desktop: > 1024px (lg:)
```

**Mobile-First Strategy**: Design for 375px width first, enhance for larger screens. Never hide content on mobile.

---

## Navigation

### Structure
- Fixed to top, slight backdrop blur
- Logo left: "gayathra.bhatt" (only "bhatt" glows on hover)
- Theme toggle right: Sun/Moon icon
- Height: ~48px
- Border bottom: 1px subtle

### Behavior
- Smooth color transition on theme toggle (0.3s)
- Logo hover: "bhatt" → accent color
- Theme icon hover: icon → accent color
- No menu, no hamburger - content navigation below hero

---

## Content Sections

### Homepage Structure
1. Navigation (fixed)
2. Hero (name, role, bio, stat)
3. Internal links (work, certs, blog, interests)
4. Footer (social icons only)

### Hero Composition
```
Name: Large, regular weight
Location: Small, muted
Bio: 2-3 short paragraphs, conversational
Fun Stat: Left border accent, compact layout
```

### Project/Work Lists
```
Number + Title (clickable) → Right-aligned date
Subtitle/Role → Muted, smaller
Description → Paragraph, max 600px width
```

**List Style**: Numbered (1. 2. 3.) not bullet points. Simple, scannable.

---

## Blog System

### Blog Index
- Numbered list of posts
- Title + short description + date
- Hover: title color → accent
- Clean, no thumbnails or featured images

### Blog Post Layout
```
Header: Title + Date
Content Blocks: Text, Headings, Lists, Code, Terminal
Footer: Back link
```

### Code Blocks

**Standard Code**:
```
- Border: 1px subtle
- Background: Muted (lighter than page)
- Language label: Top right, tiny, uppercase
- Copy button: Top right, appears on hover
- Padding: 12px mobile → 16px desktop
- Font: Monospace, 12-13px
- Horizontal scroll if needed
```

**Terminal Blocks**:
```
- Three dots top left (macOS style)
- Green text on dark background
- Copy button on hover
- Same padding as code blocks
```

**Copy Button UX**:
- Appears on group hover
- Icon changes to check on copy
- Resets after 2 seconds
- Positioned absolute top-right

### Content Block Spacing
- Paragraphs: 24px → 32px apart
- Code blocks: Full width of container
- Headings: 24px top margin, 16px bottom
- Lists: 8px between items

---

## Footer

Ultra-minimal:
- Social icons only (email, linkedin, github)
- Small size (16px)
- Horizontal layout, centered or left-aligned
- Muted color → accent on hover
- No text labels, just icons
- 32px bottom padding

---

## Interactions & Animations

### Hover States
```css
transition: color 0.3s ease, background-color 0.3s ease
```

- Links: text-color → accent
- Icons: color → accent
- Copy button: opacity 0 → 1
- No scale transforms, no fancy effects

### Theme Toggle
- Instant color swap using CSS variables
- No fade transition on background (jarring)
- Smooth icon transition
- localStorage persistence

### Scroll Behavior
- Smooth scroll enabled (unless user prefers reduced motion)
- No scroll hijacking
- No parallax effects

---

## Component Patterns

### Link Style
```tsx
<Link className="text-foreground hover:text-[var(--accent-green)] transition-colors underline decoration-1 underline-offset-4">
```

### Section Header
```tsx
<div className="mb-12 md:mb-16">
  <h1 className="text-2xl md:text-3xl font-normal mb-3">Title</h1>
  <p className="text-xs md:text-sm text-muted-foreground">Subtitle</p>
</div>
```

### Content Container
```tsx
<main className="mx-auto w-full max-w-3xl flex-1 px-5 py-20 md:px-8 md:py-24 lg:py-32">
```

---

## Writing Style Guide

### Voice & Tone
- **Casual but professional**: "i'm working on X" not "I am currently engaged in"
- **Honest**: Don't oversell, don't undersell
- **Conversational**: Write like you'd explain to a friend
- **No buzzwords**: "writing detection rules" not "leveraging cutting-edge threat intelligence"

### Structure
- Short paragraphs (2-4 sentences max)
- Active voice preferred
- Start with the interesting part
- Technical when needed, simple when possible

### Examples of Good vs Bad

**Bad**: "Leveraging advanced SIEM technologies to proactively identify and mitigate sophisticated cyber threats"

**Good**: "i look at splunk dashboards and wazuh alerts. sometimes i find things that actually matter"

**Bad**: "Passionate about cybersecurity with extensive experience in..."

**Good**: "mostly looking at logs in a soc. occasionally find interesting attack patterns"

---

## Technical Implementation

### Tech Stack
- Next.js 15 (App Router)
- React 19
- Tailwind CSS v4
- TypeScript
- Lucide Icons (minimal, tree-shakeable)

### File Structure
```
app/
  page.tsx (homepage)
  blog/
    page.tsx (blog index)
    [slug]/
      page.tsx (individual posts)
  work/page.tsx
  certifications/page.tsx
  interests/page.tsx
  layout.tsx
  globals.css

components/
  navigation.tsx
  hero.tsx
  contact.tsx
  theme-provider.tsx
```

### Performance Targets
- First Contentful Paint: < 1.0s
- Time to Interactive: < 2.0s
- Lighthouse Score: 95+ across all metrics
- Total Bundle Size: < 100KB (excluding fonts)

### Accessibility
- Semantic HTML (nav, main, article, header, footer)
- ARIA labels on icon buttons
- Focus visible states (not removed)
- Keyboard navigation works perfectly
- Screen reader tested

---

## Reproduction Instructions

To recreate this exact design:

### 1. Setup
```bash
npx create-next-app@latest portfolio --typescript --tailwind --app
cd portfolio
```

### 2. Install Dependencies
```bash
npm install lucide-react
```

### 3. Configure Tailwind (globals.css)
```css
/* Copy exact color variables from DESIGN_SYSTEM_COMPLETE.md */
/* Set font to Geist */
/* Remove all default shadcn clutter */
```

### 4. Build Components
- Navigation: Fixed, logo + theme toggle only
- Theme Provider: localStorage + system preference detection
- Hero: Name, role, bio with accent border stat
- Contact: Icon-only footer
- Blog: Numbered list → individual post pages with copy buttons

### 5. Content Strategy
- Rewrite all content in casual, honest tone
- Remove corporate speak and boasting
- Use real project descriptions
- Make it interesting to read

### 6. Polish
- Test on mobile (375px) first
- Ensure perfect alignment across all pages
- Verify copy buttons work
- Test theme toggle
- Check contrast ratios

---

## Common Mistakes to Avoid

1. **Adding too much color**: Stick to background + text + one accent
2. **Making fonts too big**: Bigger isn't always better, readability is
3. **Overusing bold**: Reserve for critical emphasis only
4. **Adding decoration**: Resist the urge to add cards, shadows, gradients
5. **Writing formally**: Portfolio should sound human, not corporate
6. **Breaking alignment**: Everything stays in the frame (max-w-3xl)
7. **Hiding content on mobile**: Make it smaller, don't hide it
8. **Forgetting hover states**: Every interactive element needs feedback

---

## Final Checklist

- [ ] Colors match exactly (light beige, dark red, muted green)
- [ ] Only Geist font family used
- [ ] All content aligned to same max-width container
- [ ] Mobile spacing: px-5, Desktop: md:px-8
- [ ] Theme toggle works, persists across refreshes
- [ ] Copy buttons appear on code block hover
- [ ] Navigation logo: only "bhatt" glows
- [ ] Footer is icon-only, no text labels
- [ ] All content is casual, honest, and readable
- [ ] Site works on 375px mobile screen
- [ ] No JavaScript required for core content
- [ ] Lighthouse score 95+ on all metrics

---

**This design system is complete and reproducible. Anyone following these guidelines exactly will create an identical portfolio aesthetic.**
