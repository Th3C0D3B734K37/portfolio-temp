/**
 * DESIGN SYSTEM SPECIFICATION
 *
 * This component documents the design philosophy and specifications
 * for the portfolio website.
 */

export const DESIGN_SYSTEM_SPEC = `
# Gayathra Bhatt Portfolio - Design System Specification

## Design Philosophy
Ultra-minimal brutalist aesthetic with generous whitespace, refined typography, and thoughtful color palette.
Inspired by rudransh joshi's portfolio (rudra.xd). The design feels like a piece of art - quiet, confident, readable.

## Color System

### Dark Theme (Default)
- Background: #000000 (pure black)
- Foreground: #E6E0D6 (warm off-white)
- Muted: rgba(230, 224, 214, 0.6) (60% opacity foreground)
- Accent: #22C55E (vibrant green) - used sparingly for interactive states only
- Border: rgba(230, 224, 214, 0.1) (subtle 10% dividers)

### Light Theme
- Background: #E6E0D6 (warm beige, not pure white)
- Foreground: #1a1a1a (near black)
- Muted: rgba(26, 26, 26, 0.6)
- Accent: #9B2C2C (deep red/burgundy) - mirrors green's role in dark theme
- Border: rgba(26, 26, 26, 0.1)

**Color Rules:**
- Total 5 colors per theme maximum
- Green in dark = Red in light for ALL interactive elements
- No gradients, no shadows, no decorative colors
- Accent color only for: hover states, active links, "bhatt" in logo

## Typography

### Font Stack
- Primary: System UI fonts (sans-serif)
- Fallback: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif
- Monospace: For numbers in lists (font-mono class)

### Type Scale (Desktop)
- Hero name: 32px (2xl), font-weight: 400
- Section headers: 20px (xl), font-weight: 400
- Body text: 15px, line-height: 1.6
- Small metadata: 12-13px (xs/sm)
- Tiny labels: 10-11px for dates/numbers

### Type Scale (Mobile)
- Same sizes, no bold weight anywhere
- line-height: 1.5-1.7 for readability
- text-balance for headers to prevent orphans

**Typography Rules:**
- NEVER use font-weight > 400 (no bold text anywhere)
- Maximum 1 font family (no decorative fonts)
- Line-height: 1.5-1.7 for body text
- Letter-spacing: default (no adjustments)

## Layout System

### Container Specifications
- Max-width: 768px (max-w-3xl)
- Horizontal padding: 20px mobile (px-5), 32px desktop (px-8)
- Vertical sections: 80px mobile (py-20), 128px desktop (py-32)
- Content frame: ALL content aligns with navigation left/right edges

### Spacing Scale
- Section gaps: 48px (space-y-12)
- Component gaps: 32px (space-y-8)
- Tight groupings: 8px (space-y-2)
- List items: 32px between (space-y-8)

### Layout Method Priority
1. Flexbox for most layouts (flex, items-center, justify-between)
2. CSS Grid only for true 2D layouts (never used in this project)
3. NO absolute positioning except theme toggle (fixed top-right)

## Component Patterns

### Navigation
- Fixed top: Logo left, theme toggle right
- Logo: "gayathra.bhatt" - only "bhatt" gets accent color on hover
- Height: ~60px with padding
- Background: transparent
- Theme toggle: Sun/moon icon, top-right corner

### Hero Section
- Name, tagline, fun fact box, internal navigation links
- Fun fact: border box with small icon, muted text
- Navigation links: Inline, pipe-separated, hover with accent
- No CTA buttons, just clean text links

### Content Lists (Work, Certifications, etc.)
- Numbered lists: "1." in monospace, muted color
- Title: normal weight, accent on hover
- Description: smaller, muted color
- Metadata: tiny, extra muted (opacity 50%)
- External links: "source ↗" and similar, underline on hover

### Blog Structure
- List page: Numbered posts, title + description + date
- Post page: Large title, date, paragraphs with generous spacing
- Paragraph spacing: 24px (space-y-6)
- Back link: "← back to blog" with accent hover

### Footer
- Social icons only (GitHub, LinkedIn, Mail)
- Centered, minimal spacing
- Icons: outline style, 16-18px, accent on hover
- Padding: 24px bottom

## Responsive Behavior

### Breakpoints
- Mobile-first: Default styles
- Desktop: md: prefix (768px+)
- No tablet-specific styles

### Mobile Optimizations
- Same font sizes (do NOT reduce)
- Increased line-height for readability
- Reduced padding: 20px → 32px on desktop
- Navigation links stay horizontal if space allows
- No hamburger menu (simple inline links)

## Interaction Design

### Hover States
- Text links: color transition to accent (0.2s ease)
- No underlines by default
- Underline on hover for external links only
- Cursor: pointer only on interactive elements

### Transitions
- Color transitions: 200ms ease
- No scale transforms
- No opacity animations
- Hardware-accelerated: will-change: color

### Focus States
- Browser default focus rings
- Accent color outline for keyboard navigation

## Content Guidelines

### Tone of Voice
- Conversational, lowercase, casual but smart
- No corporate speak, no buzzwords
- Honest about skills and experience
- Fun facts and personality, not achievements
- "i built this" not "Led development of..."

### Copy Examples
- DON'T: "Spearheaded cybersecurity initiatives"
- DO: "messing with splunk logs and learning mitre att&ck"
- DON'T: "Extensive experience in..."
- DO: "spent time breaking and fixing things with..."

### Blog Writing Style
- Short paragraphs (1-3 sentences)
- No jargon without explanation
- Personal experience, not tutorials
- "i did this and learned that" format

## Technical Implementation

### Framework
- Next.js 16 App Router
- React Server Components where possible
- Client components: "use client" only when needed (theme, navigation)

### Styling
- Tailwind CSS v4 (inline theme in globals.css)
- No component library (custom everything)
- CSS variables for colors via OKLCH color space
- System fonts only (no external font imports)

### File Structure
\`\`\`
app/
  page.tsx (homepage with hero + nav links)
  layout.tsx (theme provider, metadata)
  globals.css (theme variables, reset)
  work/page.tsx
  certifications/page.tsx
  interests/page.tsx
  blog/
    page.tsx (list)
    [slug]/page.tsx (individual posts)
components/
  navigation.tsx
  hero.tsx
  contact.tsx (footer)
  theme-provider.tsx
\`\`\`

### Performance
- Static generation where possible
- No external dependencies for UI
- Minimal JavaScript (only theme toggle needs JS)
- No images for icons (use lucide-react SVGs)

## Quality Checklist

Before shipping, verify:
- [ ] No font-weight > 400 anywhere
- [ ] Green in dark theme = Red in light theme
- [ ] All content aligns with nav frame edges
- [ ] Mobile: readable without zooming
- [ ] No cliché corporate language
- [ ] Footer at bottom with minimal spacing
- [ ] Theme toggle works instantly (no flash)
- [ ] All links have accent hover states
- [ ] Spacing feels generous but not excessive
- [ ] Content is fun to read, not boastful

## This Is Not

- A flashy portfolio with animations
- A design with gradients or shadows
- Corporate or professional-looking
- Mobile app-style with hamburger menus
- Colorful or decorative
- Using > 5 colors per theme
- Showing off with big headings and bold text

## This Is

- Quiet confidence
- Readable art
- Generous whitespace
- Thoughtful typography
- Personality without ego
- Fast and minimal
- Works perfectly on phone and laptop
- Something you want to read, not skim
`
