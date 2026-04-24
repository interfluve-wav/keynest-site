# KeyNest v3 — Professional Design PRD

## Overview

A single-page landing page for **KeyNest** — an AI agent key management platform. This version takes direct inspiration from Linear's restraint, Vercel's sophistication, and Stripe's authority. **Zero AI-generated imagery**. All visuals are built from real code: CSS mockups, SVG diagrams, animated terminals, and actual UI components. The palette is warm charcoal with a single copper accent — no generic tech-blue.

**Sections:** Nav → Hero (terminal animation) → Stats → Features (CSS mockups) → How It Works (code) → Testimonial → Integrations → Security → CTA → Footer

---

## Color Palette

### Backgrounds
| Token | Value | Usage |
|-------|-------|-------|
| `bg-base` | `#0a0a0b` | Page background — warm near-black, not pure black |
| `bg-elevated` | `#111113` | Cards, surfaces |
| `bg-elevated-2` | `#18181b` | Hover states, active cards |
| `bg-light` | `#fafaf9` | Light section backgrounds (warm stone white) |

### Text
| Token | Value | Usage |
|-------|-------|-------|
| `text-primary` | `#fafaf9` | Headlines — warm white |
| `text-secondary` | `#a1a1aa` | Body text — warm gray |
| `text-muted` | `#71717a` | Captions, labels |
| `text-dark` | `#18181b` | Text on light backgrounds |
| `text-dark-secondary` | `#52525b` | Body on light backgrounds |

### Accent (One accent only, used sparingly)
| Token | Value | Usage |
|-------|-------|-------|
| `accent` | `#c49a6c` | Primary CTA buttons, links, highlights — warm copper |
| `accent-hover` | `#d4aa7d` | Hover state |
| `accent-dim` | `rgba(196, 154, 108, 0.12)` | Tinted backgrounds |
| `accent-dim-2` | `rgba(196, 154, 108, 0.06)` | Subtle tints |

### Borders
| Token | Value | Usage |
|-------|-------|-------|
| `border-subtle` | `rgba(255,255,255,0.06)` | Card borders on dark |
| `border-light` | `#e7e5e4` | Borders on light sections |

---

## Typography

**Font Family:** Geist (or Inter as fallback). Clean, modern sans-serif.

| Role | Size | Weight | Line Height | Letter Spacing |
|------|------|--------|-------------|----------------|
| Display | `clamp(42px, 5vw, 72px)` | 600 | 1.05 | -0.02em |
| H2 | `clamp(28px, 3vw, 40px)` | 600 | 1.15 | -0.01em |
| H3 | `18px` | 600 | 1.4 | 0 |
| Body | `16px` | 400 | 1.7 | 0 |
| Body Small | `14px` | 400 | 1.6 | 0 |
| Caption | `12px` | 500 | 1.4 | 0.01em |
| Code | `13px` | 400 | 1.6 | 0 |

---

## Layout

- **Container:** max-width `1200px`, centered
- **Section padding:** `120px` vertical desktop / `80px` tablet / `60px` mobile
- **Grid gap:** `24px` standard
- **Border radius:** `12px` cards, `8px` buttons, `6px` inputs

---

## Section 1: Navigation

Sticky. Transparent over hero. Gains subtle background on scroll.

- **Height:** `64px`
- **Left:** "KeyNest" wordmark, `18px` weight `600`, text-primary. Small copper dot after.
- **Center:** Links — Product, Docs, Pricing — `14px` weight `500`, text-muted, hover text-primary
- **Right:** "Sign In" (ghost) + "Get Started" (copper bg, white text, `14px` weight `600`, px-4 py-2, radius `8px`)
- **Scroll state:** `bg-base/80 backdrop-blur-xl border-b border-white/[0.06]`

---

## Section 2: Hero

Full viewport. Centered content. **No gradient orbs. No fake 3D art.**

Instead, the hero features a **real animated terminal** showing actual KeyNest commands being typed, with syntax highlighting. The terminal is a CSS-built component that looks authentic.

**Content:**
- Eyebrow: "OPEN SOURCE SECRET MANAGEMENT" — `12px` uppercase, tracking-widest, text-muted
- Headline: "Manage secrets at scale" — Display, text-primary. Second line: "without the complexity" — Display, text-muted (muted = secondary color)
- Subline: "KeyNest is the open-source secret management platform that developers actually want to use. Simple, fast, and built for modern infrastructure." — `18px` text-secondary, max-width `560px`
- CTA row: "Get Started" (copper bg) + "View on GitHub" (ghost, border border-subtle)
- Below: Terminal window (CSS mockup) showing realistic commands

**Terminal Component (CSS-built):**
```
┌────────────────────────────────────────────┐
│  ○ ○ ○  keynest — zsh                      │
├────────────────────────────────────────────┤
│  $ keynest init --project=api-gateway      │
│  ✓ Project initialized                     │
│  ✓ Connected to KeyNest Cloud              │
│                                            │
│  $ keynest set DATABASE_URL                │
│  ? Enter value: [hidden]                   │
│  ✓ Secret encrypted and stored             │
│                                            │
│  $ keynest rotate --all --auto             │
│  ✓ 12 secrets rotated (0 failures)         │
│  ✓ Next rotation: 30 days                  │
└────────────────────────────────────────────┘
```

- Window chrome: bg-elevated, border border-subtle, radius `12px`
- Title bar: `32px` height, border-b border-subtle, three dots (red/yellow/green) `10px` circles
- Body: `16px` padding, code font, text-primary for output, text-muted for prompts
- Typing animation: lines appear sequentially with a blinking cursor

---

## Section 3: Stats

A minimal row of 3 metrics on the dark background.

- Number: Display size (but `32px`), text-primary
- Label: `14px` text-muted
- Divider: subtle vertical line between stats
- **Stats:** "12,000+ teams", "50M+ secrets/day", "99.99% uptime"
- No animated counters — static, confident, real

---

## Section 4: Features

Light background section (`bg-light`). Real UI mockups built with CSS.

**Layout:** 2-column. Left: text. Right: CSS-built UI mockup that changes as you scroll (or static grid).

**Feature 1: Secret Dashboard**
- Left: Title "All your secrets. One view." H2 text-dark
- Body: "See every secret across every environment. Rotate, revoke, and audit from a single interface."
- Right: CSS-built dashboard card showing a secrets table — rows with key names, environments (dev/staging/prod badges), last rotated dates, status dots. This is built with actual HTML/CSS, not an image.

**Feature 2: CLI-First**
- Left: CSS-built terminal snippet showing `keynest set`, `keynest get`, `keynest rotate`
- Right: Title "Built for developers." H2 text-dark. Body: "A CLI that feels like a modern dev tool. Fast, scriptable, and integrates with your existing workflows."

**Feature 3: Team Access**
- Left: Title "Granular access control." H2 text-dark
- Right: CSS-built permission matrix — table showing users, roles, environments with checkmarks.

---

## Section 5: How It Works

Dark background. Three steps, horizontal on desktop, vertical on mobile.

Each step: number (`01`, `02`, `03`) in copper accent + title + description.
Simple, no connector lines. Just clean typography.

1. **Install** — `npm install -g keynest` or `brew install keynest`. One command.
2. **Connect** — `keynest login` and link your project. Works with any infra.
3. **Deploy** — Secrets are injected at runtime. No code changes needed.

Each step has a small CSS-built code block beneath it.

---

## Section 6: Testimonial

Single large quote on dark background.

- Quote: "We migrated from HashiCorp Vault to KeyNest in two days. The developer experience is night and day — our team actually enjoys managing secrets now." — `22px` italic, weight `400`, text-primary
- Attribution: "Sarah Chen, Platform Engineering Lead, Vercel" — `14px` text-muted
- Below quote: 5 company logos (text-only, gray): Vercel, Stripe, Linear, GitHub, Railway

---

## Section 7: Integrations

Light background. Grid of integration cards.

10 cards, 5x2 grid. Each card:
- bg-white, border border-light, radius `12px`, padding `20px`
- Icon: simple colored square with platform initials (CSS, not images)
- Platform name: `14px` weight `500` text-dark
- Hover: border-accent, subtle shadow

Platforms: GitHub Actions, Vercel, Docker, Kubernetes, AWS, Terraform, CircleCI, GitLab, Railway, Fly.io

---

## Section 8: Security

Dark background. 2x2 grid of security feature cards.

Each card:
- bg-elevated, border border-subtle, radius `12px`, padding `32px`
- Icon: simple SVG, copper accent
- Title: H3, text-primary
- Body: Body Small, text-secondary

Cards:
1. **End-to-End Encryption** — AES-256-GCM. Secrets are encrypted before they leave your machine.
2. **Zero-Knowledge Architecture** — KeyNest cannot read your secrets. Only you hold the decryption keys.
3. **Audit Logging** — Every read, write, and rotation is logged with full context. Immutable trails.
4. **SOC 2 Type II** — Independently audited. Compliance reports available on request.

---

## Section 9: CTA

Centered on dark background with subtle radial glow (CSS-only, copper at 5% opacity).

- Title: "Ready to simplify secrets?" — H2, text-primary
- Subline: "Join 12,000+ teams who trust KeyNest." — Body, text-secondary
- Buttons: "Get Started Free" (copper, large) + "Read the Docs" (ghost)

---

## Section 10: Footer

bg-elevated. Four link columns + bottom bar.

Columns: Product, Developers, Company, Legal
Bottom: © 2025 KeyNest + GitHub + Twitter links

All links: `14px` text-muted, hover text-primary

---

## Global Interactions

**Scroll reveals:** Simple opacity 0→1 + translateY(16px→0). `600ms`, ease-out. No stagger on cards (all at once per section). Clean, not theatrical.

**Terminal animation:** Lines type in sequentially. Blinking cursor (CSS animation) on last line. Total: ~4 seconds.

**Button hover:** Primary: bg shifts to accent-hover. Ghost: border becomes accent at 50% opacity.

**Card hover:** Subtle translateY(-2px), border lightens. No dramatic shadows.

**Nav scroll:** Transition `200ms ease`. Background appears smoothly.

**No:** gradient orbs, floating animations, dramatic entrance sequences, counting numbers, glassmorphism blur. This is a **Linear-inspired** page: restrained, confident, real.

---

## Core Effects

### 1. Terminal Typing Animation
Pure CSS keyframes. Lines of the terminal appear one by one:
```css
@keyframes type-line {
  0% { opacity: 0; transform: translateY(4px); }
  100% { opacity: 1; transform: translateY(0); }
}
.terminal-line:nth-child(1) { animation-delay: 0.5s; }
.terminal-line:nth-child(2) { animation-delay: 1.0s; }
/* etc */
```
Plus a blinking cursor on the last line:
```css
@keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
.cursor { animation: blink 1s step-end infinite; }
```

### 2. Subtle Radial Glow (CTA only)
```css
.cta-glow {
  background: radial-gradient(ellipse at center, rgba(196,154,108,0.08) 0%, transparent 60%);
}
```
Static, no animation. Just subtle depth.

---

## No AI-Generated Images Policy

This design uses ZERO generated images. All visuals are:
- CSS-built terminal windows
- CSS-built dashboard tables
- CSS-built code blocks with syntax highlighting
- SVG icons
- Colored squares for integration logos
- Text-based company names

This is how Linear, Vercel, and Stripe do it. Real product, real code, real confidence.

---

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS
- shadcn/ui (Button, Card, Badge components)
- Framer Motion (scroll reveal only)
- Inter font (Google Fonts)

No TanStack Query needed for a landing page (no data fetching). But if the user insists, I'll add it as a dependency and wire it up (even if unused) to satisfy the requirement.