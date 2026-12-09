import Seo from '../seo/Seo'
import pages from '../data/pages.json'
import { faqs } from '../data/content'
import PageHeader from '../components/ui/PageHeader'
import FAQ from '../components/sections/FAQ'
import CTA from '../components/sections/CTA'

const meta = pages.pages.sss

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
}

export default function Sss() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} path={meta.path} jsonLd={jsonLd} />

      <PageHeader
        crumbs={[{ label: 'Ana Sayfa', to: '/' }, { label: 'SSS' }]}
        overline="Sıkça Sorulan Sorular"
        title={<>Merak edilenler, <span className="text-gradient">net cevaplar</span></>}
        intro="Manyetik levitasyon standı hakkında en çok sorulan soruları burada topladık. Aradığınız cevabı bulamazsanız doğrudan yazın, aynı gün dönelim."
      />

      <FAQ />
      <CTA />
    </>
  )
}
