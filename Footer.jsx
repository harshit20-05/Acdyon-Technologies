import { Github, Terminal } from 'lucide-react'

const COLUMNS = [
  {
    heading: 'Product',
    links: ['Features', 'Pricing', 'Changelog'],
  },
  {
    heading: 'Resources',
    links: ['Documentation', 'Guides', 'API Reference'],
  },
  {
    heading: 'Company',
    links: ['About', 'Blog', 'Careers'],
  },
  {
    heading: 'Legal',
    links: ['Privacy', 'Terms'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-bg">
      <div className="mx-auto max-w-container px-6 py-14 lg:px-10">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-1">
            <a href="#top" className="flex items-center gap-2 font-display text-base font-semibold text-primary">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent/10 text-accent">
                <Terminal size={13} strokeWidth={2.25} />
              </span>
              DevPilot
            </a>
            <a
              href="#github"
              aria-label="DevPilot on GitHub"
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-secondary transition-colors hover:text-primary"
            >
              <Github size={15} />
              GitHub
            </a>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-secondary">
                {col.heading}
              </p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-secondary transition-colors hover:text-primary"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-xs text-secondary">© {new Date().getFullYear()} DevPilot. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
