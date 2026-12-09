import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, Check, Move3d, Weight } from 'lucide-react'
import Seo from '../seo/Seo'
import pages from '../data/pages.json'
import { brand, products } from '../data/content'
import AnimatedSection from '../components/ui/AnimatedSection'
import Button from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'
import CTA from '../components/sections/CTA'

export default function UrunDetay() {
  const { slug } = useParams()
  const product = products.find((p) => p.slug === slug)

  // Bilinmeyen model: ana ürün listesine gönder (yumuşak 404).
  if (!product) return <Navigate to="/urunler" replace />

  const path = `/urunler/${product.slug}`
  const others = products.filter((p) => p.slug !== product.slug).slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${product.name} Manyetik Levitasyon Stant`,
    sku: product.name,
    description: product.seoDescription,
    image: pages.siteUrl + product.image,
    brand: { '@type': 'Brand', name: brand.fullName },
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Taşıma kapasitesi', value: product.capacity },
      { '@type': 'PropertyValue', name: 'Uçuş yüksekliği', value: product.height },
    ],
  }

  return (
    <>
      <Seo
        title={product.seoTitle}
        description={product.seoDescription}
        path={path}
        image={product.image}
        jsonLd={jsonLd}
      />

      <PageHeader
        crumbs={[
          { label: 'Ana Sayfa', to: '/' },
          { label: 'Modeller', to: '/urunler' },
          { label: product.name },
        ]}
        overline="Ürün Modeli"
        title={<><span className="text-gradient">{product.name}</span> levitasyon standı</>}
        intro={product.intro}
      />

      <section className="pb-20 lg:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            <AnimatedSection>
              <div className="relative rounded-2xl overflow-hidden bg-ink-800 border border-brand-500/15 aspect-[4/3]">
                <div className="absolute inset-0 spotlight pointer-events-none z-10" />
                <img
                  src={product.image}
                  alt={`${product.name} manyetik levitasyon standı, ${product.capacity} kapasite, ${product.height} uçuş yüksekliği`}
                  className="w-full h-full object-cover"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="glass rounded-2xl p-5 border border-brand-500/15">
                  <div className="flex items-center gap-2 text-brand-400 mb-2">
                    <Weight size={16} aria-hidden="true" />
                    <span className="text-xs uppercase tracking-wider font-semibold">Kapasite</span>
                  </div>
                  <p className="text-white text-2xl font-bold tabular-nums">{product.capacity}</p>
                </div>
                <div className="glass rounded-2xl p-5 border border-brand-500/15">
                  <div className="flex items-center gap-2 text-brand-400 mb-2">
                    <Move3d size={16} aria-hidden="true" />
                    <span className="text-xs uppercase tracking-wider font-semibold">Uçuş Yüksekliği</span>
                  </div>
                  <p className="text-white text-2xl font-bold tabular-nums">{product.height}</p>
                </div>
              </div>

              <h2 className="font-display text-2xl font-bold text-white mb-4">Hangi ürünler için uygun?</h2>
              <ul className="space-y-3 mb-8">
                {product.uses.map((use) => (
                  <li key={use} className="flex items-start gap-3 text-slate-300">
                    <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-brand-500/20 border border-brand-500/40 flex items-center justify-center">
                      <Check size={12} className="text-brand-300" aria-hidden="true" />
                    </span>
                    <span>{use}</span>
                  </li>
                ))}
              </ul>

              {product.description && (
                <div className="glass rounded-2xl p-6 border border-brand-500/15 mb-8">
                  {product.description.split('\n').filter((l) => l.trim() !== '').map((line, i) => (
                    <p key={i} className="text-slate-400 leading-relaxed [&+p]:mt-3">{line.trim()}</p>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <Button href="/#contact">{brand.ctaPrimary}</Button>
                <Button href="/urunler" variant="secondary">Diğer modeller</Button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* İç bağlantılar: arama motorunun diğer model sayfalarını bulmasını sağlar. */}
      <section className="pb-20 lg:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-white mb-6">Diğer modeller</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {others.map((p, i) => (
              <AnimatedSection key={p.slug} delay={i * 0.05}>
                <Link
                  to={`/urunler/${p.slug}`}
                  className="glass rounded-2xl p-5 border border-brand-500/15 hover:border-brand-500/40 transition-colors flex items-center justify-between gap-3 h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                >
                  <span>
                    <span className="block text-white font-semibold tabular-nums">{p.name}</span>
                    <span className="block text-slate-500 text-xs tabular-nums mt-0.5">
                      {p.capacity} · {p.height}
                    </span>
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
