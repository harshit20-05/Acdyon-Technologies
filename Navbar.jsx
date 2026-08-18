import { useState } from 'react'
import { Menu, X, Terminal } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Product', href: '#product' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Resources', href: '#resources' },
]

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-container items-center justify-between px-6 py-4 lg:px-10"
        aria-label="Primary"
      >
        {/* Logo */}
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold text-primary">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent/10 text-accent">
            <Terminal size={16} strokeWidth={2.25} />
          </span>
          DevPilot
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm text-secondary transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-6 md:flex">
          <a href="#signin" className="text-sm text-secondary transition-colors hover:text-primary">
            Sign In
          </a>
          <a
            href="#start"
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent-dim"
          >
            Start Building
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-md text-primary md:hidden"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="border-t border-border bg-bg md:hidden">
          <ul className="flex flex-col gap-1 px-6 py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="block py-2.5 text-sm text-secondary transition-colors hover:text-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2 flex flex-col gap-3 border-t border-border pt-4">
              <a href="#signin" className="text-sm text-secondary hover:text-primary">
                Sign In
              </a>
              <a
                href="#start"
                className="rounded-md bg-accent px-4 py-2.5 text-center text-sm font-medium text-bg"
              >
                Start Building
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
