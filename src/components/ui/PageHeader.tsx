import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import AnimatedSection from './AnimatedSection'

export type Crumb = { label: string; to?: string }

interface Props {
  crumbs: Crumb[]
  overline?: string
  title: React.ReactNode
  intro?: string
}

/** Alt sayfaların üst bloğu: breadcrumb + H1 + giriş paragrafı. */
export default function PageHeader({ crumbs, overline, title, intro }: Props) {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-36 pb-12 md:pb-16">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[760px] h-[380px] rounded-full bg-brand-700/20 blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <nav aria-label="Konum" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight size={14} aria-hidden="true" className="text-slate-600" />}
                  {c.to ? (
                    <Link
                      to={c.to}
                      className="hover:text-brand-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:rounded"
                    >
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-slate-400">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {overline && (
            <p className="text-brand-400 font-semibold text-sm uppercase tracking-[0.25em] mb-3">
              {overline}
            </p>
          )}

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-5">
            {title}
          </h1>

          {intro && <p className="text-slate-400 text-lg leading-relaxed max-w-3xl">{intro}</p>}
        </AnimatedSection>
      </div>
    </section>
  )
}
