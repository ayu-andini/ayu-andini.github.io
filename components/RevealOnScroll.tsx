'use client'

import { useEffect } from 'react'

// Adds .is-visible to each .reveal element once it scrolls into view (see globals.css)
export default function RevealOnScroll() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px' }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    document.documentElement.classList.add('motion-ready')
    return () => observer.disconnect()
  }, [])

  return null
}
