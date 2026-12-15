import { useEffect } from 'react'
import { AppPreviewSection } from './components/AppPreviewSection'
import { DownloadSection } from './components/DownloadSection'
import { FeaturesSection } from './components/FeaturesSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { HowItWorksSection } from './components/HowItWorksSection'
import { Navbar } from './components/Navbar'

export default function App() {
  // IntersectionObserver fallback for scroll-entry reveals when native CSS View Timeline isn't supported
  useEffect(() => {
    if (
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)')
    ) {
      return
    }

    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
        el.classList.add('is-visible')
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12 },
    )

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-dvh bg-white text-[#0a1628]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <FeaturesSection />
        <AppPreviewSection />
        <HowItWorksSection />
        <DownloadSection />
      </main>

      <Footer />
    </div>
  )
}
