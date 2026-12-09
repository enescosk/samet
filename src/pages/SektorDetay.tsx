import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import Seo from '../seo/Seo'
import { brand, sectors } from '../data/content'
import AnimatedSection from '../components/ui/AnimatedSection'
import Button from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'
import CTA from '../components/sections/CTA'

export default function SektorDetay() {
  const { slug } = useParams()
  const sector = sectors.find((s) => s.slug === slug)

  if (!sector) return <Navigate to="/sektorler" replace />

  const others = sectors.filter((s) => s.slug !== sector.slug).slice(0, 4)

  return (
    <>
      <Seo
        title={sector.seoTitle}
        description={sector.seoDescription}
        path={`/sektorler/${sector.slug}`}
      />

      <PageHeader
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Sektörler', to: '/sektorler' },
          { label: sector.name },
        ]}
        overline={sector.detail}
        title={<><span className="text-gradient">{sector.name}</span> için levitasyon standı</>}
        intro={sector.intro}
      />

      <section className="pb-20 lg:pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="font-display text-2xl font-bold text-white mb-6">Bu sektörde ne işe yarar?</h2>
            <ul className="space-y-4 mb-10">
              {sector.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-brand-500/20 border border-brand-500/40 flex items-center justify-center">
                    <Check size={13} className="text-brand-300" aria-hidden="true" />
                  </span>
                  <span className="text-slate-300 leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>

            <div className="glass rounded-2xl p-7 border border-brand-500/15">
              <h2 className="font-display text-xl font-bold text-white mb-3">Projenizi konuşalım</h2>
              <p className="text-slate-400 leading-relaxed mb-5">
                {sector.name} için hangi modelin uygun olduğundan emin değilseniz, sergilemek
                istediğiniz ürünün ağırlığını ve ölçülerini iletin; size uygun modeli birlikte seçelim.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href="/#contact">{brand.ctaPrimary}</Button>
                <Button href="/urunler" variant="secondary">Modelleri gör</Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="pb-20 lg:pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-white mb-6">Diğer sektörler</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {others.map((s, i) => (
              <AnimatedSection key={s.slug} delay={i * 0.05}>
                <Link
                  to={`/sektorler/${s.slug}`}
                  className="glass rounded-2xl p-5 border border-brand-500/15 hover:border-brand-500/40 transition-colors flex items-center gap-4 h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                >
                  <span className="text-2xl flex-shrink-0" aria-hidden="true">{s.icon}</span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-white font-semibold">{s.name}</span>
                    <span className="block text-slate-500 text-xs mt-0.5">{s.detail}</span>
                  </span>
                  <ArrowRight size={16} className="text-brand-400 flex-shrink-0" aria-hidden="true" />
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
