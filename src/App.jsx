import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import CartDrawer from './components/layout/CartDrawer'
import Cursor from './components/layout/Cursor'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
import Preloader from './components/layout/Preloader'
import Toast from './components/layout/Toast'
import { useStore } from './context/store'
import { useTransition } from './context/transition'
import { ScrollTrigger } from './lib/gsap'
import { initSmoothScroll } from './lib/scroll'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Product from './pages/Product'
import Shop from './pages/Shop'

function App() {
  const location = useLocation()
  const { cartOpen } = useStore()
  const { loaded } = useTransition()

  useEffect(() => initSmoothScroll(), [])

  useEffect(() => {
    if (!loaded) return
    ScrollTrigger.sort()
    ScrollTrigger.refresh()
  }, [loaded])

  return (
    <>
      <Preloader />
      <div inert={cartOpen}>
        <Header />
        {/* Keyed by path so each page (and its scroll animations) starts fresh. */}
        <div key={location.pathname}>
          {/* Clips tilted bands and slide-ins so phones never scroll sideways. */}
          <main id="main" className="overflow-x-clip">
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<Product />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
      <CartDrawer />
      <Toast />
      <Cursor />
    </>
  )
}

export default App
