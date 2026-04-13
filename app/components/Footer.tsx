export function Footer() {
  return (
    <footer
      className="footer-padding-responsive px-4 sm:px-6 lg:px-8 text-center text-sm border-t transition-colors duration-200"
      style={{
        backgroundColor: 'var(--color-bg-warm-light)',
        borderColor: 'var(--color-border-subtle)',
        color: 'var(--color-text-secondary)',
      }}
    >
      <p style={{ color: 'var(--color-text-muted)' }}>
        &copy; {new Date().getFullYear()} Stewardship in Action. All rights reserved.
      </p>
    </footer>
  );
}
