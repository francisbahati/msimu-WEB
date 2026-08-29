'use client'

import { useEffect } from 'react'

export default function GlobalUI() {
  // Progress bar
  useEffect(() => {
    const bar = document.getElementById('progress-bar')
    if (!bar) return
    const handler = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      bar.style.width = progress + '%'
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Back to top
  useEffect(() => {
    const btn = document.getElementById('back-top')
    if (!btn) return
    const scrollHandler = () => {
      if (window.scrollY > 400) btn.classList.add('visible')
      else btn.classList.remove('visible')
    }
    window.addEventListener('scroll', scrollHandler, { passive: true })
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))
    return () => {
      window.removeEventListener('scroll', scrollHandler)
    }
  }, [])

  // Page curtain
  useEffect(() => {
    const curtain = document.getElementById('page-curtain')
    if (!curtain) return
    const timer = setTimeout(() => {
      curtain.classList.add('animating')
    }, 300)
    curtain.addEventListener('animationend', () => {
      curtain.style.display = 'none'
    })
    return () => {
      clearTimeout(timer)
    }
  }, [])

  // Scroll reveal
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    if (!els.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.07, rootMargin: '0px 0px -30px 0px' }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return null
}