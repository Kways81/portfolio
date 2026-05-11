# Vibecode Projects Site — Design

## Goal

Replace the generic portfolio with a focused project showcase: a single-page site where Kevin displays his vibe-coded projects with links to their GitHub repos.

## Sections

### Navbar
- Left: "KA" logo (links to top of page)
- Right: GitHub profile link (`github.com/Kways81 ↗`)
- No section nav links — the page is a single scroll

### Hero
- Small uppercase label: `vibecode projects`
- Short tagline: *"Things I built while vibing with AI."*
- No CTA buttons

### Projects List
- Vertical list of project rows, separated by dividers
- Each row: project name + description on the left, GitHub link on the right
- Tags (tech stack) displayed beneath the description
- Data sourced from existing `src/data/projects.ts`

### Footer
- Single line: `Kevin Asamoah` (or just `KA`)

## Removed Sections
- About
- Skills
- Contact

## Files to change
- `src/components/Hero.tsx` — rewrite copy and layout
- `src/components/Navbar.tsx` — remove section links, add GitHub profile link
- `src/components/Projects.tsx` — restyle as vertical list
- `src/components/ProjectCard.tsx` — restyle as horizontal list row
- `src/components/Footer.tsx` — simplify to one line
- `src/App.tsx` — remove About, Skills, Contact imports and usage
- `src/data/projects.ts` — no changes needed

## Files to delete
- `src/components/About.tsx`
- `src/components/Skills.tsx`
- `src/components/Contact.tsx`
- `src/data/skills.ts`
