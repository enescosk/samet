import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Move3d, Weight } from 'lucide-react'
import Seo from '../seo/Seo'
import pages from '../data/pages.json'
import { products } from '../data/content'
import AnimatedSection from '../components/ui/AnimatedSection'
import PageHeader from '../components/ui/PageHeader'
import CTA from '../components/sections/CTA'

const meta = pages.pages.urunler

const itemListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'PCD manyetik levitasyon stant modelleri',
  itemListElement: products.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: p.name,
    url: `${pages.siteUrl}/urunler/${p.slug}`,
  })),
}

export default function Urunler() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} path={meta.path} jsonLd={itemListJsonLd} />

      <PageHeader
        crumbs={[{ label: 'Ana Sayfa', to: '/' }, { label: 'Modeller' }]}
        overline="Ürün Modelleri"
        title={<>Uçan stant <span className="text-gradient">modelleri</span></>}
        intro="200 gramdan 2 kilograma, 2 santimetreden 8 santimetre uçuş yüksekliğine kadar yedi farklı model. Doğru modeli seçmenin iki ölçütü var: ürününüzün ağırlığı ve istediğiniz uçuş yüksekliği."
      />

      {/* Karşılaştırma tablosu — modeller arası seçim yapmayı kolaylaştırır. */}
      <section className="pb-4">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="glass rounded-2xl border border-brand-500/15 overflow-x-auto">
              <table className="w-full text-left text-sm min-w-[520px]">
                <caption className="sr-only">Model, kapasite ve uçuş yüksekliği karşılaştırması</caption>
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th scope="col" className="px-5 py-4 font-medium">Model</th>
                    <th scope="col" className="px-5 py-4 font-medium">Kapasite</th>
                    <th scope="col" className="px-5 py-4 font-medium">Uçuş Yüksekliği</th>
                    <th scope="col" className="px-5 py-4 font-medium">Tipik Kullanım</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.slug} className="border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition-colors">
                      <th scope="row" className="px-5 py-4">
                        <Link
                          to={`/urunler/${p.slug}`}
                          className="text-white font-semibold tabular-nums hover:text-brand-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:rounded"
                        >
                          {p.name}
                        </Link>
                      </th>
                      <td className="px-5 py-4 text-slate-300 tabular-nums">{p.capacity}</td>
                      <td className="px-5 py-4 text-brand-300 tabular-nums">{p.height}</td>
                      <td className="px-5 py-4 text-slate-400">{p.uses.slice(0, 2).join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {products.map((p, i) => (
              <AnimatedSection key={p.slug} delay={i * 0.05}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 250 }}
                  className={`relative rounded-2xl overflow-hidden h-full flex flex-col ${
                    p.highlighted
                      ? 'bg-gradient-to-b from-brand-600/25 to-brand-900/40 border-2 border-brand-500/60 shadow-2xl shadow-brand-700/20'
                      : 'glass border border-brand-500/15 hover:border-brand-500/40'
                  } transition-colors`}
                >
                  {p.highlighted && (
                    <div className="absolute top-3 right-3 z-10 bg-gradient-to-r from-brand-300 to-brand-600 text-ink-900 text-[10px] font-extrabold px-3 py-1 rounded-full shadow-lg uppercase tracking-wider">
                      Popüler
                    </div>
                  )}

                  <div className="relative aspect-[4/3] overflow-hidden bg-ink-800">
                    <div className="absolute inset-0 spotlight pointer-events-none z-10" />
                    <img
                      src={p.image}
                      alt={`${p.name} manyetik levitasyon standı, ${p.height} uçuş yüksekliği`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink-900 to-transparent z-10" />
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h2 className="text-white font-bold text-2xl tracking-tight tabular-nums mb-3">
                      {p.name}
                    </h2>

                    <div className="flex items-center gap-4 text-xs mb-4">
                      <span className="flex items-center gap-1.5 text-brand-300">
                        <Weight size={14} aria-hidden="true" />
                        <span className="tabular-nums">{p.capacity}</span>
                      </span>
                      <span className="flex items-center gap-1.5 text-brand-300">
                        <Move3d size={14} aria-hidden="true" />
                        <span className="tabular-nums">{p.height}</span>
                      </span>
                    </div>

                    <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">{p.description}</p>

                    <Link
                      to={`/urunler/${p.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 hover:text-brand-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:rounded-lg"
                    >
                      Modeli incele
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </motion.article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
