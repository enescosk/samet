import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Sayfa geçişlerinde kaydırma konumunu yönetir.
 *
 * - Adreste `#bolum` varsa o bölüme kaydırır (ana sayfadaki çapa linkleri
 *   alt sayfalardan tıklandığında da çalışsın diye).
 * - Çapa yoksa yeni sayfayı en üstten açar.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Hedef bölüm, rota değiştikten hemen sonra DOM'a girdiği için
      // bir sonraki boyama karesini bekliyoruz.
      const id = decodeURIComponent(hash.slice(1))
      const raf = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
      return () => cancelAnimationFrame(raf)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
