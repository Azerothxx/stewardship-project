export function Footer() {
  return (
    <footer
      className="py-8 px-4 sm:px-6 lg:px-8 text-center text-sm border-t"
      style={{
        backgroundColor: 'var(--color-neutral-100)',
        borderColor: 'var(--color-neutral-200)',
        color: 'var(--color-neutral-600)',
      }}
    >
      <p>
        &copy; {new Date().getFullYear()} Stewardship App. All rights reserved.
      </p>
    </footer>
  );
}
