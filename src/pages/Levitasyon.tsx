import { Link } from 'react-router-dom'
import Seo from '../seo/Seo'
import pages from '../data/pages.json'
import { brand, products, sectors } from '../data/content'
import AnimatedSection from '../components/ui/AnimatedSection'
import Button from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'
import HowItWorks from '../components/sections/HowItWorks'
import Benefits from '../components/sections/Benefits'
import CTA from '../components/sections/CTA'

const meta = pages.pages.levitasyon

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: meta.title,
  description: meta.description,
  author: { '@type': 'Organization', name: brand.fullName },
  publisher: {
    '@type': 'Organization',
    name: brand.fullName,
    logo: { '@type': 'ImageObject', url: `${pages.siteUrl}/logo.png` },
  },
  mainEntityOfPage: pages.siteUrl + meta.path,
}

export default function Levitasyon() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} path={meta.path} jsonLd={jsonLd} />

      <PageHeader
        crumbs={[{ label: 'Ana Sayfa', to: '/' }, { label: 'Manyetik Levitasyon Stant' }]}
        overline="Teknoloji"
        title={<>Manyetik levitasyon stant <span className="text-gradient">nedir?</span></>}
        intro="Manyetik levitasyon standı, bir ürünü hiçbir yere değmeden havada tutan ve yavaşça döndüren bir teşhir sistemidir. Vitrinde, fuarda ya da tezgah üstünde ürünü gerçek anlamda havada gördüğünüzde bakışınızı kaçırmanız çok zordur — sistemin tüm değeri de buradan gelir."
      />

      <section className="pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="space-y-5 text-slate-400 leading-relaxed text-lg">
              <h2 className="font-display text-2xl font-bold text-white pt-2">Nasıl çalışır?</h2>
              <p>
                Sistem iki parçadan oluşur: içinde elektromıknatıs bulunan bir <strong className="text-white font-medium">taban</strong> ve
                ürünün yerleştirildiği, içinde kalıcı mıknatıs taşıyan bir <strong className="text-white font-medium">tabla</strong>.
              </p>
              <p>
                Taban, tablanın konumunu saniyede binlerce kez ölçer ve elektromıknatısın gücünü buna
                göre anlık olarak ayarlar. Tabla aşağı düşmeye başladığında çekim artar, fazla
                yükseldiğinde azalır. Bu sürekli düzeltme sayesinde tabla, yer çekimi ile manyetik
                çekim arasında dengede asılı kalır.
              </p>
              <p>
                Yani gördüğünüz şey bir illüzyon ya da gizli bir destek değil; aktif olarak kontrol
                edilen gerçek bir denge durumudur. Tablanın yavaş dönüşü de bu dengenin doğal bir
                sonucudur — ürünü 360 derece göstermesi, teşhir açısından en değerli kısmıdır.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <HowItWorks />
      <Benefits />

      <section className="py-20 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="font-display text-3xl font-bold text-white mb-5">Doğru model nasıl seçilir?</h2>
            <div className="space-y-5 text-slate-400 leading-relaxed text-lg mb-8">
              <p>
                Seçimi belirleyen iki sayı var: sergileyeceğiniz ürünün{' '}
                <strong className="text-white font-medium">ağırlığı</strong> ve istediğiniz{' '}
                <strong className="text-white font-medium">uçuş yüksekliği</strong>.
              </p>
              <p>
                Ağırlık nettir — ürün, modelin kapasitesinin altında kalmalıdır. Yükseklik ise bir
                tercih meselesidir: 2 santimetre kapalı vitrin ve raf içi için yeterli ve zarifken,
                8 santimetre uzaktan bakan birine levitasyonun gerçek olduğunu anında anlatır.
              </p>
              <p>
                Ürününüz 500 gramın altındaysa ve nereden başlayacağınızı bilmiyorsanız, en yaygın
                tercih {' '}
                <Link to="/urunler/pcd500" className="text-brand-300 hover:text-brand-200 underline underline-offset-4">
                  PCD500
                </Link>{' '}
                modelidir.
              </p>
            </div>

            <div className="glass rounded-2xl border border-brand-500/15 overflow-x-auto mb-8">
              <table className="w-full text-left text-sm min-w-[460px]">
                <caption className="sr-only">Modellere göre kapasite ve uçuş yüksekliği</caption>
                <thead>
                  <tr className="border-b border-white/10 text-slate-400">
                    <th scope="col" className="px-5 py-4 font-medium">Model</th>
                    <th scope="col" className="px-5 py-4 font-medium">Kapasite</th>
                    <th scope="col" className="px-5 py-4 font-medium">Yükseklik</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.slug} className="border-b border-white/5 last:border-0">
                      <th scope="row" className="px-5 py-4">
                        <Link to={`/urunler/${p.slug}`} className="text-white font-semibold tabular-nums hover:text-brand-300 transition-colors">
                          {p.name}
                        </Link>
                      </th>
                      <td className="px-5 py-4 text-slate-300 tabular-nums">{p.capacity}</td>
                      <td className="px-5 py-4 text-brand-300 tabular-nums">{p.height}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="font-display text-3xl font-bold text-white mb-5">Nerelerde kullanılır?</h2>
            <p className="text-slate-400 leading-relaxed text-lg mb-6">
              Levitasyon standı, dikkat çekmenin satışa doğrudan katkı verdiği her yerde işe yarar.
              En sık şu alanlarda kullanılıyor:
            </p>
            <div className="flex flex-wrap gap-2.5 mb-8">
              {sectors.map((s) => (
                <Link
                  key={s.slug}
                  to={`/sektorler/${s.slug}`}
                  className="glass rounded-full px-4 py-2 text-sm text-slate-300 border border-brand-500/15 hover:border-brand-500/40 hover:text-brand-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                >
                  <span aria-hidden="true" className="mr-1.5">{s.icon}</span>
                  {s.name}
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Button href="/#contact">{brand.ctaPrimary}</Button>
              <Button href="/sss" variant="secondary">Sıkça sorulan sorular</Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <CTA />
    </>
  )
}
