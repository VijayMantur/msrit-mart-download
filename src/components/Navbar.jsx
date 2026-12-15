import { useEffect, useId, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_ITEMS } from '../data/content'
import { ApkDownloadButton } from './ApkDownloadButton'
import { BrandLogo } from './BrandLogo'

export function Navbar() {
  const menuId = useId()
  const headerRef = useRef(null)
  const innerRef = useRef(null)
  const menuRef = useRef(null)
  const [isWide, setIsWide] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const lastMeasuredWidthRef = useRef(0)

  // Track page scroll via data-scrolled attribute so React className never clobbers is-wide
  useEffect(() => {
    const header = headerRef.current
    if (!header) return
    const onScroll = () => {
      header.setAttribute('data-scrolled', window.scrollY > 12 ? 'true' : 'false')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Dynamic single-tree navbar layout measurement (follows modern-web-guidance navbar)
  useEffect(() => {
    const header = headerRef.current
    const inner = innerRef.current
    const menu = menuRef.current
    if (!header || !inner || !menu) return

    let rafId = 0

    const syncLayout = (forceMeasure = false) => {
      const currentWidth = header.clientWidth
      const currentlyWide = header.classList.contains('is-wide')

      // While collapsed, only re-measure when the header grows
      if (!forceMeasure && !currentlyWide && currentWidth <= lastMeasuredWidthRef.current) {
        return
      }
      lastMeasuredWidthRef.current = currentWidth

      const wasOpen = !currentlyWide && menu.matches(':popover-open')

      header.classList.add('is-measuring')
      menu.removeAttribute('popover')
      header.classList.add('is-wide')

      const fitsInline = inner.scrollWidth <= inner.clientWidth

      if (fitsInline) {
        menu.removeAttribute('popover')
        menu.classList.add('is-inline')
        setIsWide(true)
        setIsMenuOpen(false)
      } else {
        header.classList.remove('is-wide')
        menu.classList.remove('is-inline')
        menu.setAttribute('popover', 'auto')
        setIsWide(false)
        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover()
          } catch {
            // Ignore if popover cannot reopen during transition
          }
        }
      }

      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        header.classList.remove('is-measuring')
      })
    }

    syncLayout(true)

    const observer = new ResizeObserver((entries) => {
      const headerChanged = entries.some((entry) => entry.target === header)
      syncLayout(headerChanged)
    })
    observer.observe(header)

    const onToggle = (event) => {
      setIsMenuOpen(event.newState === 'open')
    }
    menu.addEventListener('toggle', onToggle)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      menu.removeEventListener('toggle', onToggle)
    }
  }, [])

  // Scrollspy aria-current & fallback for browsers without CSS scroll-target-group
  useEffect(() => {
    const menu = menuRef.current
    if (!menu) return

    const supportsScrollTargetGroup =
      typeof CSS !== 'undefined' && CSS.supports('scroll-target-group: auto')

    const navLinks = Array.from(menu.querySelectorAll('a[href^="#"]'))

    if (supportsScrollTargetGroup) {
      let rafSync = 0
      const syncAriaCurrent = () => {
        const currentLink = menu.querySelector('a:target-current')
        navLinks.forEach((link) => {
          link.setAttribute('aria-current', link === currentLink ? 'true' : 'false')
        })
      }
      const onScrollSync = () => {
        cancelAnimationFrame(rafSync)
        rafSync = requestAnimationFrame(syncAriaCurrent)
      }
      syncAriaCurrent()
      document.addEventListener('scrollend', syncAriaCurrent)
      window.addEventListener('scroll', onScrollSync, { passive: true })
      return () => {
        cancelAnimationFrame(rafSync)
        document.removeEventListener('scrollend', syncAriaCurrent)
        window.removeEventListener('scroll', onScrollSync)
      }
    }

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id')
            navLinks.forEach((link) => {
              const isActive = link.getAttribute('href') === `#${id}`
              link.classList.toggle('target-current', isActive)
              link.setAttribute('aria-current', isActive ? 'true' : 'false')
            })
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeNarrowMenu = () => {
    const menu = menuRef.current
    if (!isWide && menu && menu.matches(':popover-open') && typeof menu.hidePopover === 'function') {
      try {
        menu.hidePopover()
      } catch {
        // Ignore if already closed
      }
    }
  }

  return (
    <header
      ref={headerRef}
      className={`site-header${isWide ? ' is-wide' : ''}`}
    >
      <div ref={innerRef} className="header-inner">
        <a
          href="#home"
          className="inline-flex items-center rounded-xl py-1 no-underline focus-visible:outline-[#2563eb]"
          aria-label="MSRIT MART — Home"
        >
          <BrandLogo />
        </a>

        <nav className="site-nav" aria-label="Primary">
          <ul ref={menuRef} id={menuId} className="site-menu">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="nav-link"
                  onClick={closeNarrowMenu}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className={isWide ? 'ml-2' : 'mt-2 border-t border-slate-200/80 pt-2.5'}>
              <ApkDownloadButton
                label={isWide ? 'Download' : 'Download APK'}
                variant={isWide ? 'nav' : 'menu'}
                showStatusMessage={!isWide}
                onAction={closeNarrowMenu}
              />
            </li>
          </ul>

          <button
            type="button"
            className="menu-button"
            popoverTarget={menuId}
            popoverTargetAction="toggle"
            aria-controls={menuId}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isMenuOpen ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>
        </nav>
      </div>
    </header>
  )
}
