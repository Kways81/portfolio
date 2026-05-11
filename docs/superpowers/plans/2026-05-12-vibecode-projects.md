# Vibecode Projects Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the generic portfolio into a focused vibecode projects showcase — a single-page site with a punchy hero and a vertical list of projects.

**Architecture:** Remove About, Skills, and Contact sections entirely. Rewrite Navbar, Hero, ProjectCard, Projects, and Footer components. No new dependencies — keeps existing Tailwind, framer-motion, and CSS token system.

**Tech Stack:** React 18, TypeScript, Tailwind CSS, framer-motion, Vite

---

### Task 1: Simplify App.tsx

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: Replace App.tsx with the slimmed-down version**

```tsx
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
      </main>
      <Footer />
    </>
  )
}

export default App
```

- [ ] **Step 2: Verify the build compiles**

Run: `npm run build`
Expected: Build succeeds with no TypeScript errors. About/Skills/Contact still exist as files so no missing-module errors yet.

- [ ] **Step 3: Commit**

```bash
git add src/App.tsx
git commit -m "refactor: remove about/skills/contact from app layout"
```

---

### Task 2: Rewrite Navbar

**Files:**
- Modify: `src/components/Navbar.tsx`

- [ ] **Step 1: Replace Navbar.tsx**

```tsx
import { useEffect, useState } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        backgroundColor: scrolled ? 'rgba(255,255,255,0.85)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      }}
    >
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="text-lg font-semibold tracking-tight"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
        >
          KA
        </a>
        <a
          href="https://github.com/Kways81"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm transition-colors duration-150"
          style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
        >
          GitHub ↗
        </a>
      </nav>
    </header>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Navbar.tsx
git commit -m "refactor: simplify navbar to logo + github link"
```

---

### Task 3: Rewrite Hero

**Files:**
- Modify: `src/components/Hero.tsx`

- [ ] **Step 1: Replace Hero.tsx**

```tsx
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative overflow-hidden"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          opacity: 0.4,
        }}
      />
      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-4">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-xs uppercase tracking-widest"
          style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
        >
          vibecode projects
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-tight"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
        >
          Things I built while<br />vibing with AI.
        </motion.h1>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Hero.tsx
git commit -m "refactor: rewrite hero for vibecode projects site"
```

---

### Task 4: Restyle ProjectCard as a list row

**Files:**
- Modify: `src/components/ProjectCard.tsx`

- [ ] **Step 1: Replace ProjectCard.tsx**

```tsx
import type { Project } from '../data/projects'

interface Props {
  project: Project
}

export default function ProjectCard({ project }: Props) {
  return (
    <div
      className="flex items-start justify-between gap-6 py-6 border-b"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="flex flex-col gap-2 flex-1">
        <h3
          className="text-base font-semibold tracking-tight"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
        >
          {project.name}
        </h3>
        <p
          className="text-sm leading-relaxed"
          style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
        >
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs rounded-full border"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--text-muted)',
                borderColor: 'var(--border)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm shrink-0 transition-colors duration-150 mt-0.5"
          style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
        >
          GitHub ↗
        </a>
      )}
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/ProjectCard.tsx
git commit -m "refactor: restyle project card as horizontal list row"
```

---

### Task 5: Restyle Projects section

**Files:**
- Modify: `src/components/Projects.tsx`

- [ ] **Step 1: Replace Projects.tsx**

```tsx
import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="max-w-3xl mx-auto">
        <div
          className="border-t"
          style={{ borderColor: 'var(--border)' }}
        />
        {projects.map((project, i) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: i * 0.06 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Projects.tsx
git commit -m "refactor: restyle projects section as vertical list"
```

---

### Task 6: Simplify Footer

**Files:**
- Modify: `src/components/Footer.tsx`

- [ ] **Step 1: Replace Footer.tsx**

```tsx
export default function Footer() {
  return (
    <footer
      className="py-8 px-6 text-center"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <p
        className="text-xs"
        style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
      >
        © {new Date().getFullYear()} Kevin Asamoah
      </p>
    </footer>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Footer.tsx
git commit -m "refactor: simplify footer to copyright line"
```

---

### Task 7: Delete unused files

**Files:**
- Delete: `src/components/About.tsx`
- Delete: `src/components/Skills.tsx`
- Delete: `src/components/Contact.tsx`
- Delete: `src/data/skills.ts`

- [ ] **Step 1: Delete the files**

```bash
rm src/components/About.tsx src/components/Skills.tsx src/components/Contact.tsx src/data/skills.ts
```

- [ ] **Step 2: Verify the build still passes**

Run: `npm run build`
Expected: Build succeeds with no errors.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "chore: delete unused about/skills/contact components and skills data"
```
