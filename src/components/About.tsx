import { motion } from 'framer-motion'

const facts = [
  { label: 'University', value: 'Your University' },
  { label: 'Year', value: '2nd Year' },
  { label: 'Location', value: 'United Kingdom' },
  { label: 'Currently building', value: 'Gym Session Tracker', link: 'https://github.com/Kways81/gym-tracker' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6"
      style={{ backgroundColor: 'var(--bg-subtle)' }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="text-3xl sm:text-4xl font-semibold tracking-tight mb-12"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
        >
          About
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Bio */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <p
              className="text-base leading-relaxed"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
            >
              I'm a Computer Science student with a passion for building software that's both
              functional and thoughtfully designed. I enjoy working across the full stack —
              from crafting smooth mobile experiences with React Native to building web apps
              with React and TypeScript.
            </p>
            <p
              className="text-base leading-relaxed mt-4"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
            >
              Outside of code, I'm interested in fitness, productivity systems, and finding
              ways to use technology to solve everyday problems.
            </p>
          </motion.div>

          {/* Quick facts */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="flex flex-col gap-4"
          >
            {facts.map(({ label, value, link }) => (
              <div
                key={label}
                className="flex items-start gap-4 pb-4 border-b"
                style={{ borderColor: 'var(--border)' }}
              >
                <span
                  className="text-xs uppercase tracking-widest pt-0.5 w-36 shrink-0"
                  style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
                >
                  {label}
                </span>
                {link ? (
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm underline underline-offset-2 transition-colors duration-150"
                    style={{ fontFamily: 'var(--font-body)', color: 'var(--text)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text)')}
                  >
                    {value}
                  </a>
                ) : (
                  <span
                    className="text-sm"
                    style={{ fontFamily: 'var(--font-body)', color: 'var(--text)' }}
                  >
                    {value}
                  </span>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
