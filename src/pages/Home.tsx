import Seo from '../seo/Seo'
import pages from '../data/pages.json'
import { faqs } from '../data/content'
import Hero from '../components/sections/Hero'
import Benefits from '../components/sections/Benefits'
import HowItWorks from '../components/sections/HowItWorks'
import Features from '../components/sections/Features'
import Models from '../components/sections/Models'
import Showcase from '../components/sections/Showcase'
import References from '../components/sections/References'
import Sectors from '../components/sections/Sectors'
import FAQ from '../components/sections/FAQ'
import CTA from '../components/sections/CTA'

const meta = pages.pages.home

// Ana sayfadaki SSS bölümü için zengin sonuç (rich result) verisi.
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
}

export default function Home() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} path="/" jsonLd={faqJsonLd} />
      <Hero />
      <Benefits />
      <HowItWorks />
      <Features />
      <Models />
      <Showcase />
      <References />
      <Sectors />
      <FAQ />
      <CTA />
    </>
  )
}
