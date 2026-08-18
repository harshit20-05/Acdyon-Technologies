import { Folder, FileCode, ChevronDown, ChevronRight, Sparkles, GitBranch, Circle } from 'lucide-react'

const TREE = [
  { name: 'src', type: 'folder', depth: 0, open: true },
  { name: 'services', type: 'folder', depth: 1, open: true },
  { name: 'payments.service.ts', type: 'file', depth: 2 },
  { name: 'notifications.service.ts', type: 'file', depth: 2 },
  { name: 'routes', type: 'folder', depth: 1, open: false },
  { name: 'index.ts', type: 'file', depth: 1, active: true },
]

const CHAT = [
  { from: 'ai', text: 'This route has no rate limiting. Want me to add it?' },
  { from: 'user', text: 'Yes, use the existing middleware.' },
  { from: 'ai', text: 'Done — applied rateLimiter to 3 endpoints.' },
]

export default function WorkspacePreview() {
  return (
    <section id="product" className="border-b border-border">
      <div className="mx-auto max-w-container px-6 py-16 lg:px-10 lg:py-24">
        <div className="mb-12 max-w-lg">
          <p className="mb-3 font-mono text-xs text-accent">
            <span aria-hidden="true">$ </span>devpilot workspace
          </p>
          <h2 className="font-display text-3xl font-semibold leading-tight text-primary sm:text-4xl">
            One workspace, from question to shipped code
          </h2>
          <p className="mt-3 text-sm text-secondary sm:text-base">
            Your files, an AI that reads them, and a running log of exactly what changed.
          </p>
        </div>

        <div
          id="workspace"
          className="overflow-hidden rounded-lg border border-border bg-surface shadow-2xl shadow-black/30"
          role="img"
          aria-label="DevPilot workspace showing a file explorer, code editor, AI chat, and activity log"
        >
          <div className="flex items-center gap-2 border-b border-border bg-surface-raised px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-diff-remove/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-diff-add/60" />
            <span className="ml-2 font-mono text-xs text-secondary">devpilot — workspace</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[180px_1fr_220px]">
            {/* File tree */}
            <div className="hidden border-r border-border bg-bg/40 p-3 md:block">
              <p className="mb-2 px-1 font-mono text-[10px] uppercase tracking-wider text-secondary">
                Files
              </p>
              <ul className="space-y-0.5">
                {TREE.map((item) => (
                  <li
                    key={item.name}
                    className={`flex items-center gap-1.5 rounded px-1.5 py-1 font-mono text-xs ${
                      item.active ? 'bg-accent/10 text-accent' : 'text-secondary'
                    }`}
                    style={{ paddingLeft: `${item.depth * 12 + 6}px` }}
                  >
                    {item.type === 'folder' ? (
                      <>
                        {item.open ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
                        <Folder size={12} />
                      </>
                    ) : (
                      <FileCode size={12} />
                    )}
                    <span className="truncate">{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Editor + suggested change */}
            <div className="border-r border-border p-4">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-secondary">
                index.ts
              </p>
              <div className="space-y-1 font-mono text-[12.5px] leading-6 text-primary/85">
                <div>router.post('/checkout', handleCheckout)</div>
                <div>router.post('/webhook', handleWebhook)</div>
              </div>
              <div className="mt-3 space-y-0.5 rounded-md border border-diff-add/20 bg-diff-add-bg p-2 font-mono text-[12px]">
                <div className="flex gap-2 text-diff-add">
                  <span aria-hidden="true">+</span>
                  <span>router.use(rateLimiter)</span>
                </div>
                <div className="flex gap-2 text-diff-add">
                  <span aria-hidden="true">+</span>
                  <span>router.post('/checkout', rateLimiter, handleCheckout)</span>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1.5 font-mono text-[11px] text-secondary">
                <GitBranch size={12} />
                3 files changed · pending review
              </div>
            </div>

            {/* AI chat + activity */}
            <div className="flex flex-col bg-surface-raised p-3">
              <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-secondary">
                <Sparkles size={11} className="text-accent" />
                AI Chat
              </p>
              <div className="flex-1 space-y-2.5">
                {CHAT.map((m, i) => (
                  <div
                    key={i}
                    className={`rounded-md px-2.5 py-1.5 text-[12px] leading-snug ${
                      m.from === 'ai'
                        ? 'bg-bg/60 text-secondary'
                        : 'bg-accent/10 text-primary/90'
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-1.5 border-t border-border pt-3 font-mono text-[10px] text-diff-add">
                <Circle size={7} fill="currentColor" />
                Synced with local repo
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
