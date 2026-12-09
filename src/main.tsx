import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Layout from './Layout'
import ScrollManager from './components/ui/ScrollManager'
import Home from './pages/Home'
import Levitasyon from './pages/Levitasyon'
import Urunler from './pages/Urunler'
import UrunDetay from './pages/UrunDetay'
import Sektorler from './pages/Sektorler'
import SektorDetay from './pages/SektorDetay'
import Sss from './pages/Sss'
import NotFound from './pages/NotFound'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/manyetik-levitasyon-stant" element={<Levitasyon />} />
          <Route path="/urunler" element={<Urunler />} />
          <Route path="/urunler/:slug" element={<UrunDetay />} />
          <Route path="/sektorler" element={<Sektorler />} />
          <Route path="/sektorler/:slug" element={<SektorDetay />} />
          <Route path="/sss" element={<Sss />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
