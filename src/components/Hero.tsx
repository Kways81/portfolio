import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative overflow-hidden"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          opacity: 0.4,
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-6">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-none"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--text)' }}
        >
          Hi, I'm Kevin.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          className="text-xl sm:text-2xl font-medium"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--text-muted)' }}
        >
          Computer Science student &amp; software developer.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
          className="text-base sm:text-lg max-w-lg"
          style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
        >
          I build clean, useful apps for the web and mobile.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 mt-2"
        >
          <a
            href="#projects"
            className="px-6 py-3 text-sm font-medium rounded-md transition-colors duration-200"
            style={{
              backgroundColor: 'var(--accent)',
              color: '#fff',
              fontFamily: 'var(--font-body)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--accent-hover)')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--accent)')}
          >
            View my work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 text-sm font-medium rounded-md border transition-colors duration-200"
            style={{
              borderColor: 'var(--border)',
              color: 'var(--text)',
              fontFamily: 'var(--font-body)',
              backgroundColor: 'transparent',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-subtle)')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
          >
            Get in touch
          </a>
        </motion.div>
      </div>
    </section>
  )
}
