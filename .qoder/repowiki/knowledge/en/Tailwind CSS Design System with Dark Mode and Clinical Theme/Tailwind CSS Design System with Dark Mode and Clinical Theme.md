---
kind: frontend_style
name: Tailwind CSS Design System with Dark Mode and Clinical Theme
category: frontend_style
scope:
    - '**'
source_files:
    - frontend/tailwind.config.js
    - frontend/src/index.css
    - frontend/postcss.config.js
    - frontend/package.json
    - frontend/src/App.js
    - frontend/src/components/layout/Header.js
    - frontend/src/components/layout/Sidebar.js
---

The H1MS frontend uses Tailwind CSS v3.4 as its primary styling system, configured through a centralized `tailwind.config.js` that extends the default theme with a custom `clinical` color palette (sky-blue tones: 50–900) and specialized dark slate variants (850, 950). The design system is built on three core pillars: utility-first CSS via Tailwind, PostCSS processing with Autoprefixer, and React component composition.

**Theme Architecture**: The theme defines a medical-appropriate color scheme centered on sky/clinical blues (`#0ea5e9`, `#0284c7`, `#0369a1`) for primary actions and branding, paired with slate grays for neutral UI elements. Typography uses Manrope as the primary sans-serif font with IBM Plex Mono for monospace needs. Dark mode is implemented via Tailwind's `darkMode: 'class'` strategy, toggled at the root `<div>` level in `App.js` by adding/removing the `dark` class, affecting all descendant components uniformly.

**Global Styles**: `src/index.css` establishes base styles using Tailwind's layer system (`@tailwind base/components/utilities`), applies global body styling with automatic light/dark background transitions, and defines custom utilities including tabular numbers for medical data display, a thin custom scrollbar styled for dense clinical lists, and a `pulse-badge` animation for live indicators.

**Component Styling Pattern**: Components follow a consistent pattern of inline Tailwind classes with dark mode variants using `dark:` prefixes. Layout components (`Header.js`, `Sidebar.js`) demonstrate the standard structure: white/light backgrounds with `dark:bg-[#0F172A]` for dark mode, consistent border colors (`border-slate-200 dark:border-slate-800`), and hover states with `hover:bg-slate-100 dark:hover:bg-slate-800`. Navigation items use conditional className construction based on active state with left-border accents (`border-l-4 border-sky-500`).

**Design Tokens & Conventions**: Consistent spacing uses Tailwind's scale (p-3, p-4, gap-2, gap-3), typography follows a hierarchy from text-xs (10px) to text-lg with specific font weights (font-bold, font-semibold, font-extrabold). Colors are applied through semantic naming: sky-500/600 for primary actions, emerald for success/WhatsApp integration, amber for IPD status, and red for destructive actions. All interactive elements include transition animations (`transition-colors duration-150`) and focus states (`focus:ring-2 focus:ring-sky-500`).

**Utility Libraries**: The project leverages `clsx` and `tailwind-merge` for conditional class composition, `lucide-react` for consistent iconography, and `sonner` for toast notifications positioned top-right with rich colors. Responsive design uses Tailwind's breakpoint system (hidden md:block patterns) without media queries.