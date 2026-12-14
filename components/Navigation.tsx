'use client'

import { useEffect, useRef, useState } from 'react'
import ThemeToggle from './ThemeToggle'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
]

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The section crossing a line just above the middle of the screen is the one being read
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -55% 0px' }
    )
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isMenuOpen])

  const solid = scrolled || isMenuOpen

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-[background-color,border-color,box-shadow] ${
        isMenuOpen
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-gray-200 dark:border-white/10 shadow-sm'
          : scrolled
            ? 'bg-white/85 dark:bg-gray-900/85 backdrop-blur-xl border-gray-200 dark:border-white/10 shadow-sm'
            : 'bg-transparent border-transparent'
      }`}
    >
      <nav className={`container mx-auto px-4 sm:px-6 transition-[padding] duration-500 ${solid ? 'py-2' : 'py-4'}`} aria-label="Main">
        <div className="flex items-center justify-between">
          <a href="#hero" className="py-2 text-xl sm:text-2xl font-bold text-gray-900 dark:text-white hover:text-primary transition-colors">
            Ayu Andini
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = active === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-2.5 transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:rounded-full after:bg-primary after:origin-left after:transition-transform after:duration-500 ${
                    isActive
                      ? 'text-gray-900 dark:text-white after:scale-x-100'
                      : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
            <ThemeToggle />
            <a
              href="#contact"
              className="px-6 py-2.5 bg-primary rounded-full text-white dark:text-gray-900 font-medium hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 active:scale-95 transition"
            >
              Contact me
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              ref={menuButton}
              type="button"
              className="h-11 px-3 flex items-center gap-2 rounded-full text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
              <span className="text-sm font-medium">{isMenuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {/* Always rendered so it can slide; `inert` keeps the closed menu out of Tab order and screen readers */}
        <div
          id="mobile-menu"
          inert={!isMenuOpen}
          className={`lg:hidden grid transition-[grid-template-rows,opacity] duration-500 ${
            isMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="mt-3 pt-1 pb-3 px-2 border-t border-gray-200 dark:border-white/10">
              {navLinks.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active === link.href ? 'location' : undefined}
                  className={`block py-3 transition duration-500 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'} ${
                    active === link.href ? 'text-primary font-medium' : 'text-gray-700 dark:text-gray-300 hover:text-primary'
                  }`}
                  style={{ transitionDelay: isMenuOpen ? `${150 + i * 40}ms` : '0ms' }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className={`block mt-2 py-3 bg-primary rounded-full text-white dark:text-gray-900 font-medium text-center active:scale-95 transition duration-500 ${
                  isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                }`}
                style={{ transitionDelay: isMenuOpen ? '310ms' : '0ms' }}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact me
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
