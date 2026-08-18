import { useState } from 'react'
import { Sparkles, Check } from 'lucide-react'

const BEFORE = [
  { text: 'const user = await getUser(id)', type: 'context' },
  { text: 'return user.name', type: 'context' },
]

const AFTER_ADDED = [
  { text: 'if (!user) {', type: 'add' },
  { text: '  return "User not found"', type: 'add' },
  { text: '}', type: 'add' },
]

export default function DebugDemo() {
  const [isFixed, setIsFixed] = useState(false)

  return (
    <section className="border-b border-border" aria-labelledby="debug-demo-heading">
      <div className="mx-auto max-w-container px-6 py-16 lg:px-10 lg:py-24">
        <div className="mb-10 max-w-lg">
          <p className="mb-3 font-mono text-xs text-diff-add">
            <span aria-hidden="true">+ </span>try it yourself
          </p>
          <h2 id="debug-demo-heading" className="font-display text-3xl font-semibold leading-tight text-primary sm:text-4xl">
            See DevPilot catch a bug before it ships
          </h2>
          <p className="mt-3 text-sm text-secondary sm:text-base">
            This function crashes when a user doesn't exist. Apply DevPilot's suggested fix below.
          </p>
        </div>

        <div className="max-w-xl overflow-hidden rounded-lg border border-border bg-surface">
          {/* chrome */}
          <div className="flex items-center justify-between border-b border-border bg-surface-raised px-4 py-2.5">
            <span className="font-mono text-xs text-secondary">user.controller.ts</span>
            <span
              className={`flex items-center gap-1.5 font-mono text-[11px] transition-opacity duration-300 ${
                isFixed ? 'opacity-100 text-diff-add' : 'opacity-0'
              }`}
            >
              <Check size={12} />
              AI suggestion applied
            </span>
          </div>

          {/* code */}
          <div className="p-5 font-mono text-[13px] leading-7">
            <div className="text-primary/90">
              <div>const user = await getUser(id)</div>

              <div
                className="grid transition-all duration-300 ease-out"
                style={{
                  gridTemplateRows: isFixed ? '1fr' : '0fr',
                  opacity: isFixed ? 1 : 0,
                }}
              >
                <div className="overflow-hidden">
                  {AFTER_ADDED.map((line, i) => (
                    <div
                      key={i}
                      className="flex gap-2 rounded-sm bg-diff-add-bg pl-1 text-diff-add"
                    >
                      <span aria-hidden="true" className="select-none text-diff-add/70">+</span>
                      <span>{line.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>return user.name</div>
            </div>
          </div>

          {/* action */}
          <div className="flex items-center justify-between border-t border-border px-5 py-4">
            <p className="text-xs text-secondary">
              {isFixed ? 'Null check prevents a runtime crash.' : 'Missing a check for a null user.'}
            </p>
            <button
              type="button"
              onClick={() => setIsFixed((f) => !f)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-xs font-medium text-bg transition-colors hover:bg-accent-dim"
            >
              <Sparkles size={13} />
              {isFixed ? 'Undo fix' : 'Fix with DevPilot'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
