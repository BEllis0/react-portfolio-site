# Portfolio Site — Design Specification

## Overview
Single scrolling page personal portfolio. React + TypeScript + TailwindCSS. Static build hosted on S3.

## Sections (top to bottom)
1. **Hero** — "Brandon Ellis / Web Developer", animated tagline, Resume + Contact CTA buttons
2. **About** — Headshot, bio paragraphs, social links (GitHub, LinkedIn, CodePen, Tableau)
3. **Projects** — 9 web applications as bento grid cards with screenshots, descriptions, tech stack, GitHub links
4. **Contact/Footer** — Email, phone, social links, copyright

## Visual Design

| Element | Choice |
|---|---|
| Hero background | Particle/mesh animation (tsParticles) |
| Navigation | Fixed side dot indicators (scroll spy) |
| Projects layout | Bento grid with glassmorphic hover overlays |
| Scroll animations | GSAP ScrollTrigger (cinematic pin/scale/morph) |
| Aesthetic | Dark + neon/cyberpunk — glow effects, neon accent highlights on hover, terminal/code-style headings |

## Design Details

### Hero
- Name glows over a living particle network
- Animated typing or glitch effect for the tagline
- CTA buttons with neon border glow on hover

### About
- Clean layout with headshot
- Bio text in modern sans-serif
- Social links as glowing icon pills

### Projects (Bento Grid)
- Asymmetric grid — featured projects (Log Inspector, Spotify Dashboard, Watchlists.io) get large tiles
- Screenshots visible at rest
- Hover triggers neon-bordered glassmorphic overlay with description + tech stack + links

### Contact/Footer
- Minimal section with neon-underlined email/social links
- Subtle glow pulse on hover

### Scroll Animations (GSAP)
- Sections pin and reveal
- Project cards stagger in
- Text elements scale/fade with parallax

## Tech Stack
- React 18 + TypeScript
- TailwindCSS (custom dark theme, neon accent utilities)
- tsParticles (hero background)
- GSAP + ScrollTrigger (scroll animations)
- Lucide React (icons)

## Color Palette
- Background: dark grays/blacks (#0a0a0a, #111111, #1a1a1a)
- Primary accent: #7aa3c1 (light blue, carried from original site)
- Neon glow: cyan/blue variations for hover states
- Text: white (#ffffff) and muted gray (#a0a0a0)

## Content Sources (Cloudinary URLs)
- Headshot: `https://res.cloudinary.com/btdigital/image/upload/v1587236681/26017635.jpg`
- Resume PDF: `https://res.cloudinary.com/btdigital/image/upload/v1647639233/resume/Brandon_Ellis_Resume.pdf`
- Banner BG: `https://res.cloudinary.com/btdigital/image/upload/v1574379949/Malaysia-towers-abstract-color-2_lxpqeb.png`
- Client logos and project screenshots — see data file

## Social Links
- GitHub: https://github.com/BEllis0
- LinkedIn: https://www.linkedin.com/in/brandon-t-ellis
- CodePen: https://codepen.io/BrandonEllis
- Tableau: https://public.tableau.com/profile/brandon3955

## Contact Info
- Email: brandonellis.email@gmail.com
- Phone: +1 (518) 354-3096

## Bio Text
> I am a senior software engineer with 6+ years of experience building scalable SaaS platforms, cloud infrastructure, and full-stack applications. Currently serving as a Technical Lead at Panasonic's Smart Mobility Office, where I architect and ship EV smart charging and fleet management products on AWS.

> My journey began with formal training at Hack Reactor (Galvanize) in 2020, followed by roles at Lumen Technologies and Panasonic. I also run BT Digital, a consulting business focused on web development for nonprofits and small businesses. I'm passionate about building robust, event-driven architectures and leading small, highly effective engineering teams.

## Experience
- Senior Software Engineer - Technical Lead | Panasonic - Smart Mobility Office | April 2024 - Present
- Full Stack Software Engineer | Panasonic - Smart Mobility Office | April 2022 - April 2024
- Front End Developer / Tag Implementation Engineer | Lumen Technologies | July 2020 - March 2022
- Founder, Consultant | BT Digital | Sept 2017 - Present

## Certifications
- AWS Certified Developer Associate (2024 - 2027)
- AWS Certified Cloud Practitioner (2022 - 2025)

## Education
- Galvanize | Hack Reactor Software Engineering Immersive | 2020
- SUNY Oneonta | B.S. Sociology | Cum Laude | 2016

## Projects (9 Web Applications)
1. Log Inspector — error monitoring hub
2. Logger — browser debugging tool (npm package)
3. Website Performance Chrome Extension
4. Spotify Dashboard — library cleaning + metrics
5. Watchlists.io | Stock App — real-time charting + watchlists
6. Portfolio (this website)
7. Amazon Prime Video Clone — service-oriented architecture
8. Weather App — React + Open Weather Map API
9. Image Editor — jQuery + CSS3 filters
