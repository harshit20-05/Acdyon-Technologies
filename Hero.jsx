import { ArrowRight } from 'lucide-react'
import ProductPreview from './ProductPreview.jsx'

export default function Hero() {
  return (
    <section id="top" className="border-b border-border">
      <div className="mx-auto grid max-w-container gap-12 px-6 py-16 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-10 lg:px-10 lg:py-24">
        {/* Copy */}
        <div>
          <h1 className="font-display text-[2.5rem] font-semibold leading-[1.1] tracking-tight text-primary sm:text-5xl lg:text-[3.25rem]">
            Build better software,
            <br />
            faster with AI.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-secondary sm:text-lg">
            DevPilot gives developers an intelligent workspace to understand, debug and ship code
            without losing their flow.
          </p>

          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a
              href="#start"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent-dim"
            >
              Start Building Free
            </a>
            <a
              href="#workspace"
              className="inline-flex items-center gap-1.5 text-sm text-secondary transition-colors hover:text-primary"
            >
              See how it works
              <ArrowRight size={15} />
            </a>
          </div>
        </div>

        {/* Product preview */}
        <ProductPreview />
      </div>
    </section>
  )
}
