export function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "var(--color-white)",
        borderTop: "1px solid rgba(0,0,0,0.05)",
        paddingTop: "48px",
        paddingBottom: "48px",
        paddingInline: "var(--h-padding-mobile)",
      }}
    >
      <div
        className="mx-auto flex flex-col sm:flex-row items-center justify-between gap-4"
        style={{ maxWidth: "var(--content-max-width)" }}
      >
        <p
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "14px",
            fontWeight: 400,
            color: "var(--color-gray-500)",
            margin: 0,
          }}
        >
          &copy; {new Date().getFullYear()} Stewardship in Action. All rights reserved.
        </p>
        <nav aria-label="Footer navigation">
          <ul className="flex items-center gap-6" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {["About", "Team", "Contact"].map((label) => (
              <li key={label}>
                <a
                  href="#"
                  className="footer-link"
                  style={{
                    fontFamily: "var(--font-primary)",
                    fontSize: "14px",
                    fontWeight: 400,
                    color: "var(--color-gray-500)",
                    textDecoration: "none",
                    transition: "color 200ms ease",
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
