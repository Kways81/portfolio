import { motion } from 'framer-motion'
import { skills } from '../data/skills'

const groups = ['Languages', 'Frameworks', 'Tools'] as const

const devIconMap: Record<string, string> = {
  typescript: 'typescript',
  javascript: 'javascript',
  python: 'python',
  html5: 'html5',
  css3: 'css3',
  react: 'react',
  expo: 'expo',
  postgresql: 'postgresql',
  git: 'git',
  vscode: 'vscode',
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' as const, delay: i * 0.05 },
  }),
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-3xl sm:text-4xl font-semibold tracking-tight mb-12"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
        >
          Skills
        </motion.h2>

        <div className="flex flex-col gap-10">
          {groups.map((group) => {
            const groupSkills = skills.filter((s) => s.group === group)
            return (
              <div key={group}>
                <p
                  className="text-xs uppercase tracking-widest mb-5"
                  style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
                >
                  {group}
                </p>
                <div className="flex flex-wrap gap-4">
                  {groupSkills.map((skill, i) => (
                    <motion.div
                      key={skill.name}
                      custom={i}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: '-40px' }}
                      className="flex flex-col items-center gap-2 p-4 rounded-lg border w-24 transition-colors duration-150"
                      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
                    >
                      <img
                        src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${devIconMap[skill.icon]}/${devIconMap[skill.icon]}-original.svg`}
                        alt={skill.name}
                        width={36}
                        height={36}
                        onError={(e) => {
                          e.currentTarget.src = `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${devIconMap[skill.icon]}/${devIconMap[skill.icon]}-plain.svg`
                        }}
                      />
                      <span
                        className="text-xs text-center leading-tight"
                        style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
                      >
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
