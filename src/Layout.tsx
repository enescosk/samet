import { motion, useScroll, useSpring } from 'framer-motion'
import { Outlet } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

export default function Layout() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })

  return (
    <div className="min-h-screen bg-ink-900 text-white overflow-x-hidden">
      <motion.div
        aria-hidden="true"
        style={{ scaleX, willChange: 'transform' }}
        className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-300 via-brand-500 to-brand-700 origin-left z-[100]"
      />

      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
