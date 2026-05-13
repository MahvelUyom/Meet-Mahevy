## 1. TECHNOLOGY STACK
 
- **Framework**: React (Vite)
- **Styling**: Tailwind CSS + custom CSS variables
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Google Fonts — `DM Sans` (body, UI), `Syne` (display/headings)
- **Chatbot AI**: Anthropic Claude API (`claude-sonnet-4-20250514`)
- **Real-time Stats**: YouTube Data API v3 + Instagram Basic Display API (or proxy endpoint)
- **Deployment**: Static export / Vercel-ready
---
 
## 2. COLOR PALETTE & DESIGN TOKENS
 
```css
:root {
  --bg-primary: #080B12;        /* Deep navy-black */
  --bg-secondary: #0D1117;      /* Card backgrounds */
  --bg-glass: rgba(255,255,255,0.04);
  --accent-primary: #00D4FF;    /* Electric cyan */
  --accent-secondary: #7B61FF;  /* Violet-purple */
  --accent-glow: rgba(0, 212, 255, 0.15);
  --text-primary: #F0F4FF;      /* Soft white */
  --text-secondary: #8892A4;    /* Muted grey-blue */
  --text-muted: #4A5568;
  --border-subtle: rgba(255,255,255,0.07);
  --gradient-hero: linear-gradient(135deg, #00D4FF 0%, #7B61FF 100%);
  --gradient-card: linear-gradient(145deg, rgba(0,212,255,0.05), rgba(123,97,255,0.05));
  --font-display: 'Syne', sans-serif;
  --font-body: 'DM Sans', sans-serif;
}
```
 
**Rule**: Background is always dark. Text is always light. Cyan and violet are the only accent colors. No white backgrounds anywhere. Glass morphism cards with `backdrop-filter: blur(12px)`.
 
---

## 10. PERFORMANCE & SEO
 
- Meta title: `Uyom Marvellous — Vibecoder & AI Builder`
- Meta description: `I build AI workforces, workflows & chatbots that automate your business. 2+ years of vibe coding experience.`
- OG image: generate from hero section
- Lazy load images
- Preload Google Fonts
- Core Web Vitals target: LCP < 2.5s, CLS < 0.1
---
 
## 3. TYPOGRAPHY
 
| Role | Font | Weight | Size (mobile → desktop) |
|------|------|--------|--------------------------|
| Hero Name | Syne | 800 | 2.8rem → 5rem |
| Section Headers | Syne | 700 | 1.8rem → 2.8rem |
| Subheadings | DM Sans | 600 | 1.1rem → 1.4rem |
| Body | DM Sans | 400 | 0.95rem → 1.05rem |
| Labels / Tags | DM Sans | 500 | 0.75rem → 0.85rem |
| Nav | DM Sans | 500 | 0.9rem |
 
All body text uses `font-feature-settings: 'ss01', 'cv01'` for refined rendering. Line height: 1.6 for body, 1.1 for display.
 
---
 
## 4. ANIMATIONS (CRITICAL — IMPLEMENT ALL)
 
### A. Typewriter / Word-Morph Effect (Hero)
The hero subtitle cycles through words: **"Vibecoder"** → **"AI Builder"** → **"Automation Architect"** → **"Workflow Engineer"** → **"Chatbot Creator"**
 
Animation behavior:
1. Display current word fully
2. Delete characters one by one (backspace effect), ~80ms per character
3. Pause 300ms
4. Type next word character by character, ~60ms per character
5. Pause 2000ms, then repeat cycle
```js
// Implement with useState + useEffect + setInterval
// Use a cursor blink "|" that appears during typing/deleting
// Cursor: blinking cyan color var(--accent-primary)
```
 
### B. Scroll-Triggered Reveals
- Every section fades in + slides up 30px when entering viewport
- Use Framer Motion `whileInView={{ opacity: 1, y: 0 }}` with `initial={{ opacity: 0, y: 30 }}`
- `viewport={{ once: true, margin: "-80px" }}`
- Stagger children with `0.1s` delay increments
### C. Hero Particle Background
Render 40 small dots (2–4px) on a canvas or with CSS, drifting slowly. Connect nearby dots with thin lines (opacity ~0.15). Dots are cyan/violet colored. Canvas stays behind all content with `z-index: 0`.
 
### D. Navigation
- Fixed top nav, starts transparent
- On scroll > 60px: apply `backdrop-filter: blur(20px)` + subtle border bottom
- Smooth transition: `transition: all 0.3s ease`
- Mobile: hamburger menu that slides in from the right (full-screen overlay)
### E. Card Hover States
- Cards lift: `transform: translateY(-4px)`
- Border glow: `box-shadow: 0 0 20px var(--accent-glow)`
- Transition: `0.25s ease`
### F. Stat Counter Animation
- When stats section enters viewport, numbers count up from 0 to final value
- Duration: 1.5s, ease-out curve
- Format large numbers with `K` suffix (e.g., 12,400 → "12.4K")
### G. Tool Icons
- Hover: rotate 5deg + scale 1.1 + glow effect
- Entry: stagger in with bounce easing
---
 
## 5. PAGE SECTIONS (IN ORDER)
 
---
 
### SECTION 1: NAVIGATION
 
```
[Logo: "UM" monogram — cyan gradient]   [Home] [About] [Projects] [Contact]   [Hire Me →]
```
 
- Mobile: hamburger replaces links
- "Hire Me" button: cyan gradient, rounded-full, subtle glow on hover
- Smooth scroll to sections on click
- Active section highlighted in nav (cyan underline)
---
 
### SECTION 2: HERO
 
**Layout (mobile-first, full viewport height)**:
 
```
[Particle canvas background]
 
  👋 Hey, I'm
 
  UYOM
  MARVELLOUS
 
  [Typewriter]: Vibecoder | AI Builder | ...
 
  2+ years building AI workforces,
  workflows & chatbots that actually work.
 
  [Get In Touch →]   [View Projects ↓]
 
  ─────────────────────────────
  [YouTube Icon: X subs]  [Instagram Icon: X followers]
  ─────────────────────────────
```
 
- "UYOM MARVELLOUS" in Syne 800, massive, with a subtle gradient shimmer animation across the letters
- Typewriter word in cyan accent color
- The two CTA buttons: primary (solid cyan gradient) + secondary (ghost border)
- Real-time subscriber/follower counters below — live fetched, displayed with icons
---
 
### SECTION 3: ABOUT ME
 
**Heading**: `Who I Am`
 
**Layout**: Two-column on tablet+, single column mobile
 
**Left column — Bio card** (glass morphism):
```
[Avatar placeholder: gradient circle with "UM" initials, 120px]
 
Uyom Marvellous
Vibecoder & AI Workforce Builder
📍 Nigeria
 
2+ years of experience turning ideas into intelligent digital products.
I specialize in building AI workforces, automated workflows, and smart
chatbots using the latest no-code and AI-powered tools.
 
I believe the future belongs to those who can speak the language of AI
— and I'm here to help businesses speak it fluently.
```
 
**Right column — Skills/Tools** (glass cards grid, 2 cols):
 
| Tool | Tag |
|------|-----|
| 🧬 Lovable | AI Dev |
| ⚡ Claude Code | AI Coding |
| 🖱️ Cursor | AI IDE |
| 🔁 Replit | Cloud Dev |
| 🏗️ Base44 | App Builder |
 
Each tool card: icon + name + tag, hover glow effect.
 
**Below tools — Experience badges**:
```
[🤖 AI Workforces]  [🔄 Workflows]  [💬 Chatbots]  [⚡ Automation]
```
 
---
 
### SECTION 4: REAL-TIME STATS
 
**Heading**: `By The Numbers`
 
**Four stat cards** in a 2×2 grid (mobile) or 4-column row (desktop):
 
| Stat | Icon | Label |
|------|------|-------|
| YouTube Subscribers | ▶ | YouTube Subscribers |
| Instagram Followers | 📷 | Instagram Followers |
| Projects Built | 🚀 | Projects Built |
| Years Experience | ⏱️ | Years Vibe Coding |
 
- YouTube and Instagram stats: fetched live via API
- "Projects Built" and "Years Experience": hardcoded (set "10+" and "2+" respectively)
- All cards: glass morphism, animated count-up on scroll entry
- Show a pulsing green dot next to live stats with label "Live"
**API Integration Notes**:
```
YouTube: GET https://www.googleapis.com/youtube/v3/channels
  ?part=statistics&id={CHANNEL_ID}&key={YT_API_KEY}
  → data.items[0].statistics.subscriberCount
 
Instagram: Use Instagram Basic Display API or a proxy
  → followers_count field
```
 
Store API keys in `.env`:
```
VITE_YT_API_KEY=
VITE_YT_CHANNEL_ID=
VITE_IG_ACCESS_TOKEN=
VITE_ANTHROPIC_API_KEY=
```
 
---
 
### SECTION 5: PROJECTS
 
**Heading**: `What I've Built`
 
**Filter tabs** (scrollable horizontal on mobile):
```
[All]  [AI Chatbots]  [Workflows]  [Web Apps]  [Automation]
```
 
**Project cards** (single column mobile, 2-col tablet, 3-col desktop):
 
Each card contains:
```
[Project thumbnail / gradient placeholder with project icon]
 
PROJECT NAME
Short 1-2 line description of what the project does.
 
[Tag1] [Tag2] [Tag3]
 
[View Project →]   [Live Demo ↗]
```
 
**Placeholder projects** (populate with real data later):
 
1. **VoiceFlow AI Assistant** — AI chatbot with voice capabilities built with Claude + Lovable. Tags: AI, Chatbot, Voice
2. **AutoAgent CRM** — AI workforce that handles lead nurturing autonomously. Tags: AI Workforce, Automation, CRM
3. **ContentFlow** — Automated content pipeline from idea to published post. Tags: Workflow, Automation, Content
4. **SmartDesk Pro** — AI-powered customer support system with escalation logic. Tags: Chatbot, Support, AI
5. **FlowBridge** — No-code workflow connector between 15+ apps. Tags: Workflow, No-code, Integration
6. **MarketBot** — Instagram DM automation + AI response system. Tags: Automation, Instagram, AI
Cards animate in with stagger on scroll. Hover: border glow + lift.
 
---
 
### SECTION 6: CONNECT
 
**Heading**: `Let's Work Together`
 
**Subtext**: 
```
Whether you need a chatbot, an AI workforce, or a fully automated workflow —
I build solutions that work while you sleep.
```
 
**Social links grid (2×2 on mobile)**:
 
| Platform | Icon | Handle/Link | CTA |
|----------|------|-------------|-----|
| YouTube | ▶ | Uyom Marvellous | Subscribe |
| Instagram | 📷 | @handle | Follow |
| WhatsApp | 💬 | +234XXXXXXXXX | Message Me |
| Email | ✉️ | hello@uyommarvellous.com | Send Email |
 
Each is a glass card with hover glow, clicking opens the correct link.
 
**Below grid**: 
```
[Large CTA card — gradient border]
Ready to automate your business with AI?
[Book a Free Discovery Call →]
```
 
---
 
### SECTION 7: FOOTER
 
```
UM                        [YouTube] [Instagram] [WhatsApp] [Email]
© 2025 Uyom Marvellous
 
---