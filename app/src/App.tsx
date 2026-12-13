import { MotionConfig } from 'motion/react'
import { CartDrawer } from './components/CartDrawer'
import { Header } from './components/Header'
import { Hero } from './components/hero/Hero'
import { MobileMenu } from './components/MobileMenu'
import { BestSellers } from './components/sections/BestSellers'
import { Brands } from './components/sections/Brands'
import { Footer } from './components/sections/Footer'
import { Shipping } from './components/sections/Shipping'
import { CartProvider } from './context/CartContext'
import { UIProvider } from './context/UIContext'
import { params } from './lib/env'

export default function App() {
  return (
    <MotionConfig reducedMotion={params.has('reduce') ? 'always' : 'user'}>
      <UIProvider>
        <CartProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-lg focus:bg-paso-lime focus:px-4 focus:py-2 focus:text-paso-bg">
            Saltar al contenido
          </a>
          <Header />
          <main id="main">
            <h1 className="sr-only">PASO · Tienda de zapatillas Nike, Adidas y Puma</h1>
            <Hero />
            <Brands />
            <BestSellers />
            <Shipping />
          </main>
          <Footer />
          <MobileMenu />
          <CartDrawer />
        </CartProvider>
      </UIProvider>
    </MotionConfig>
  )
}
