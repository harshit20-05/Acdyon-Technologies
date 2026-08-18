import { Folder, FileCode, ChevronRight, Sparkles, Circle } from 'lucide-react'

const FILES = [
  { name: 'components', type: 'folder', open: true },
  { name: 'auth.service.ts', type: 'file', active: false },
  { name: 'user.controller.ts', type: 'file', active: true },
  { name: 'db.client.ts', type: 'file', active: false },
]

const CODE_LINES = [
  { n: 1, text: 'export async function getUserById(id: string) {' },
  { n: 2, text: '  const user = await db.users.find(id)' },
  { n: 3, text: '  return user.name' },
  { n: 4, text: '}' },
]

export default function ProductPreview() {
  return (
    <div
      className="w-full overflow-hidden rounded-lg border border-border bg-surface shadow-2xl shadow-black/40"
      role="img"
      aria-label="DevPilot product interface showing a code editor with an AI assistant suggesting a fix"
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-border bg-surface-raised px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-diff-remove/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-diff-add/60" />
        <span className="ml-2 font-mono text-xs text-secondary">user.controller.ts — DevPilot</span>
      </div>

      <div className="flex h-[340px]">
        {/* File sidebar */}
        <div className="hidden w-40 shrink-0 border-r border-border bg-bg/40 p-3 sm:block">
          <p className="mb-2 px-1 font-mono text-[10px] uppercase tracking-wider text-secondary">
            Explorer
          </p>
          <ul className="flex flex-col gap-0.5">
            {FILES.map((f) => (
              <li key={f.name}>
                <div
                  className={`flex items-center gap-1.5 rounded px-1.5 py-1 text-xs ${
                    f.active ? 'bg-accent/10 text-accent' : 'text-secondary'
                  }`}
                >
                  {f.type === 'folder' ? (
                    <>
                      <ChevronRight size={11} className="shrink-0" />
                      <Folder size={12} className="shrink-0" />
                    </>
                  ) : (
                    <FileCode size={12} className="ml-4 shrink-0" />
                  )}
                  <span className="truncate font-mono">{f.name}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Editor */}
        <div className="flex-1 overflow-hidden bg-bg/20 p-4">
          <div className="font-mono text-[13px] leading-6">
            {CODE_LINES.map((line) => (
              <div key={line.n} className="flex gap-4">
                <span className="w-4 shrink-0 select-none text-right text-secondary/50">{line.n}</span>
                <span className="text-primary/90">{line.text}</span>
              </div>
            ))}
          </div>

          {/* Inline AI suggestion */}
          <div className="mt-4 rounded-md border border-accent/25 bg-accent/[0.06] p-3">
            <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] text-accent">
              <Sparkles size={12} />
              suggestion
            </div>
            <p className="text-xs leading-relaxed text-secondary">
              This throws if <code className="text-primary/80">user</code> is null. Add a guard before
              accessing <code className="text-primary/80">.name</code>.
            </p>
          </div>
        </div>

        {/* AI assistant panel */}
        <div className="hidden w-48 shrink-0 flex-col border-l border-border bg-surface-raised p-3 md:flex">
          <div className="mb-3 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-secondary">
            <Sparkles size={11} className="text-accent" />
            AI Assistant
          </div>
          <div className="space-y-2 text-xs leading-relaxed text-secondary">
            <p>Found a potential null reference on line 3.</p>
            <p className="text-primary/70">Apply a null check?</p>
          </div>
          <div className="mt-auto flex items-center gap-1.5 pt-3 font-mono text-[10px] text-diff-add">
            <Circle size={7} fill="currentColor" className="animate-pulse" />
            Analyzing 12 files
          </div>
        </div>
      </div>
    </div>
  )
}
