const socials = [
  { label: 'GitHub', href: 'https://github.com/Kways81' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/kevin-asamoah' },
  { label: 'Email', href: 'mailto:akkevinasamoah@gmail.com' },
]

export default function Footer() {
  return (
    <footer
      className="py-8 px-6 border-t"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p
          className="text-xs"
          style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
        >
          © {new Date().getFullYear()} Kevin Asamoah
        </p>
        <div className="flex items-center gap-6">
          {socials.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="text-xs transition-colors duration-150"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
