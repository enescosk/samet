import Seo from '../seo/Seo'
import { brand } from '../data/content'
import Button from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Sayfa bulunamadı — PCD"
        description="Aradığınız sayfa bulunamadı. PCD manyetik levitasyon stant modellerine ve kullanım alanlarına göz atabilirsiniz."
        path="/404"
      />

      <PageHeader
        crumbs={[{ label: 'Ana Sayfa', to: '/' }, { label: 'Sayfa bulunamadı' }]}
        overline="404"
        title={<>Bu sayfa <span className="text-gradient">bulunamadı</span></>}
        intro="Adres yanlış yazılmış ya da sayfa taşınmış olabilir. Aşağıdan devam edebilirsiniz."
      />

      <section className="pb-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-3">
          <Button href="/">Ana sayfaya dön</Button>
          <Button href="/urunler" variant="secondary">Modelleri gör</Button>
          <Button href="/#contact" variant="secondary">{brand.ctaPrimary}</Button>
        </div>
      </section>
    </>
  )
}
