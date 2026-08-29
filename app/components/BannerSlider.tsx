'use client'

import { useState, useEffect } from 'react'

const slides = [
  { src: '/slider_1.png', alt: 'Team collaborating' },
  { src: '/slider_2.png', alt: 'Modern office' },
  { src: '/slider_3.png', alt: 'Developers at work' },
]

export default function BannerSlider() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const goTo = (index: number) => setCurrent(index)

  return (
    <div className="banner-slider" id="banner-slider">
      <div className="banner-slider-track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {slides.map((slide, i) => (
          <div className="banner-slide" key={i}>
            <img src={slide.src} alt={slide.alt} loading={i === 0 ? 'eager' : 'lazy'} />
          </div>
        ))}
      </div>
      <div className="banner-slider-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`banner-slider-dot ${i === current ? 'active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}