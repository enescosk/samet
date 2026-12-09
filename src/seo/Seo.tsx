import { useEffect } from 'react'
import pages from '../data/pages.json'

interface Props {
  title: string
  description: string
  /** Kanonik yol, başında "/" ile. Örn: "/urunler/pcd500" */
  path: string
  image?: string
  /** Sayfaya özel JSON-LD (schema.org). Verilirse <head>'e eklenir. */
  jsonLd?: Record<string, unknown>
}

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/**
 * Sayfa <head>'ini istemci tarafında günceller.
 *
 * Not: Arama motorları için asıl belirleyici olan, `scripts/prerender.mjs`
 * tarafından build sırasında her rota için üretilen statik HTML'dir. Bu bileşen
 * site içinde gezinirken (SPA geçişlerinde) başlığın ve kanonik adresin doğru
 * kalmasını sağlar.
 */
export default function Seo({ title, description, path, image, jsonLd }: Props) {
  useEffect(() => {
    const url = pages.siteUrl + (path === '/' ? '/' : path)
    const img = pages.siteUrl + (image ?? pages.defaultImage)

    document.title = title
    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[property="og:url"]', 'property', 'og:url', url)
    setMeta('meta[property="og:image"]', 'property', 'og:image', img)
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', img)

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = url

    const PAGE_LD_ID = 'page-jsonld'
    document.getElementById(PAGE_LD_ID)?.remove()
    if (jsonLd) {
      const script = document.createElement('script')
      script.id = PAGE_LD_ID
      script.type = 'application/ld+json'
      script.textContent = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }
  }, [title, description, path, image, jsonLd])

  return null
}
