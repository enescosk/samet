import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Seo from '../seo/Seo'
import pages from '../data/pages.json'
import { sectors } from '../data/content'
import AnimatedSection from '../components/ui/AnimatedSection'
import PageHeader from '../components/ui/PageHeader'
import CTA from '../components/sections/CTA'

const meta = pages.pages.sektorler

const itemListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Levitasyon stant kullanım alanları',
  itemListElement: sectors.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: s.name,
    url: `${pages.siteUrl}/sektorler/${s.slug}`,
  })),
}

export default function Sektorler() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} path={meta.path} jsonLd={itemListJsonLd} />

      <PageHeader
        crumbs={[{ label: 'Ana Sayfa', to: '/' }, { label: 'Sektörler' }]}
        overline="Kullanım Alanları"
        title={<>Sektörünüze göre <span className="text-gradient">çözümler</span></>}
        intro="Manyetik levitasyon standı her sektörde aynı işi yapmaz. Kuyumcuda ışığı, fuarda hareketi, optikte açıyı satarsınız. Aşağıda her sektör için neyin işe yaradığını ve hangi modelin uygun olduğunu bulacaksınız."
      />

      <section className="pb-20 lg:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sectors.map((s, i) => (
              <AnimatedSection key={s.slug} delay={i * 0.05}>
                <motion.div whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300 }} className="h-full">
                  <Link
                    to={`/sektorler/${s.slug}`}
                    className="glass rounded-2xl p-6 h-full border border-brand-500/15 hover:border-brand-500/40 transition-colors flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-700/40 to-brand-900/60 border border-brand-500/30 flex items-center justify-center text-3xl mb-4" aria-hidden="true">
                      {s.icon}
                    </div>
                    <h2 className="font-display text-white font-semibold text-lg mb-2">{s.name}</h2>
                    <p className="text-slate-400 text-sm leading-relaxed flex-1">{s.detail}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 mt-4">
                      Detaylar
                      <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </Link>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
