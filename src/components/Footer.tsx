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
