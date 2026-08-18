import { Search, Bug, Code2, Rocket } from 'lucide-react'

const FEATURES = [
  {
    icon: Search,
    command: 'devpilot explain ./src',
    title: 'Understand any codebase',
    description:
      'Ask questions in plain language and get answers grounded in your actual code, not generic documentation.',
  },
  {
    icon: Bug,
    command: 'devpilot trace --error',
    title: 'Debug with context',
    description:
      'DevPilot traces errors back through your call stack and surfaces the root cause, not just the stack trace.',
  },
  {
    icon: Code2,
    command: 'devpilot generate handler',
    title: 'Generate production-ready code',
    description:
      'Get suggestions that match your existing patterns, types, and conventions — ready to review, not rewrite.',
  },
  {
    icon: Rocket,
    command: 'devpilot review --diff',
    title: 'Ship with confidence',
    description:
      'Review AI-suggested changes as diffs before they touch your codebase, with full context on what changed and why.',
  },
]

export default function Features() {
  return (
    <section id="features" className="border-b border-border">
      <div className="mx-auto max-w-container px-6 py-16 lg:px-10 lg:py-24">
        <div className="mb-12 max-w-lg">
          <p className="mb-3 font-mono text-xs text-accent">
            <span aria-hidden="true">$ </span>devpilot --capabilities
          </p>
          <h2 className="font-display text-3xl font-semibold leading-tight text-primary sm:text-4xl">
            Built for how developers actually work
          </h2>
        </div>

        <div className="border-t border-border">
          {FEATURES.map(({ icon: Icon, command, title, description }) => (
            <div
              key={title}
              className="grid grid-cols-1 gap-4 border-b border-border py-8 sm:grid-cols-[220px_1fr] sm:gap-8 lg:grid-cols-[280px_1fr]"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent">
                  <Icon size={16} strokeWidth={2} />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-secondary">{command}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-primary">{title}</h3>
                </div>
              </div>
              <p className="max-w-lg text-sm leading-relaxed text-secondary sm:text-base sm:pt-0.5">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
