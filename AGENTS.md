<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# my-portfolio — Agent Rules

## Purpose

- Personal portfolio site for **Haeley Haesoo Lee**
- Not a plain resume page — build an **AI-era branding site** that communicates identity, taste, and professional narrative
- Prioritize clarity, editorial storytelling, and memorable first impressions over listing facts

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 (App Router) |
| UI | ShadCN UI |
| Icons | Lucide React |
| Styling | Tailwind CSS v4 |

### Stack Rules

- Use **App Router** conventions (`app/` directory, Server Components by default)
- Prefer **ShadCN components** over custom one-off UI; extend ShadCN before building from scratch
- Use **Lucide** for all icons; do not mix icon libraries
- Add ShadCN via its CLI when introducing new primitives — follow official setup for this repo
- Keep dependencies minimal; avoid adding libraries that duplicate ShadCN or Lucide capabilities

## Design Principles

### Mood

- **Apple-like cleanliness** — generous whitespace, restrained color, crisp hierarchy
- **Linear-level polish** — consistent spacing, alignment, and interaction states; nothing feels accidental

### UI Guidelines

1. **ShadCN first** — Button, Card, Separator, Badge, etc. before custom markup
2. **Typography hierarchy** — one clear hero statement, scannable sections, limited font sizes per view
3. **Monochrome base** — neutral palette with one accent at most; avoid decorative noise
4. **Motion with restraint** — subtle transitions only; no gratuitous animation
5. **Responsive by default** — mobile-first layout, refined at `md` and `lg` breakpoints
6. **Accessibility** — semantic HTML, visible focus states, meaningful `aria-label`s on icon-only controls

### What to Avoid

- Resume-style bullet dumps without visual structure
- Heavy gradients, glassmorphism, or trendy effects that clash with Apple/Linear aesthetics
- Custom button/input styles when ShadCN equivalents exist
- Inline styles except for truly dynamic values

## Project Structure

```
app/
  layout.tsx      # Root layout, fonts, metadata
  page.tsx        # Landing sections (Hero, About, Experience, Contact)
  globals.css     # Tailwind + design tokens
components/
  ui/             # ShadCN primitives (generated)
  ...             # Feature sections as needed
lib/
  utils.ts        # cn() helper for ShadCN
```

- Extract reusable sections into `components/` when a page grows beyond ~150 lines
- Co-locate section-specific data (copy, experience entries) near the component or in a typed `content/` module

## Coding Conventions

- **TypeScript** everywhere; explicit types for props and content models
- **Server Components** unless client interactivity is required (`"use client"`)
- Use **`cn()`** from `lib/utils.ts` for conditional Tailwind classes
- Content changes should not require hunting through JSX — prefer typed constants or content files
- Match existing naming: PascalCase components, kebab-case files in `components/ui/`

## Content Tone

- Professional, confident, human — not corporate boilerplate
- Lead with **who she is and how she works**, not just job titles
- English copy is primary; keep sentences concise and editorial

## Before Shipping Changes

1. Run `npm run build` — must pass without TypeScript errors
2. Check layout at mobile and desktop widths
3. Confirm new UI uses ShadCN + Lucide where applicable
4. Do not commit secrets (`.env`, credentials)
