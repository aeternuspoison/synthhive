import { useCallback, useEffect, useRef, useState } from 'react'
import { projects } from '../data/site'

const slides = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.featured - b.featured)
const INTERVAL = 6500

function Arrow({ dir }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {dir === 'prev' ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
    </svg>
  )
}

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)

  const go = useCallback(
    (step) => setIndex((i) => (i + step + slides.length) % slides.length),
    []
  )

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (paused || reduce || slides.length < 2) return
    const t = setTimeout(() => go(1), INTERVAL)
    return () => clearTimeout(t)
  }, [index, paused, go])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(-1)
    if (e.key === 'ArrowRight') go(1)
  }

  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
    touchX.current = null
  }

  return (
    <section
      id="top"
      className="hero"
      aria-roledescription="carrossel"
      aria-label="Projetos em destaque"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <h1 className="sr-only">SynthHive, estúdio de animação, motion design e jogos</h1>
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={`hero-slide${i === index ? ' active' : ''}`}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} de ${slides.length}: ${s.title}`}
          aria-hidden={i !== index}
        >
          <img
            src={s.image}
            alt=""
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchpriority={i === 0 ? 'high' : undefined}
          />
          <div className="hero-content">
            <div className="container">
              <p className="hero-kicker">
                <strong>SynthHive</strong> · Estúdio de animação, motion design e jogos
              </p>
              <h2 className="hero-title">{s.title}</h2>
              <p className="hero-meta">{s.description || s.category}</p>
              <div className="hero-actions">
                <a href="#projetos" className="btn btn-primary" tabIndex={i === index ? 0 : -1}>
                  Ver projetos
                </a>
                <a href="#contato" className="btn btn-ghost" tabIndex={i === index ? 0 : -1}>
                  Fale com a gente
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      {slides.length > 1 && (
        <>
          <div className="hero-controls">
            <button className="hero-arrow" onClick={() => go(-1)} aria-label="Projeto anterior">
              <Arrow dir="prev" />
            </button>
            <button className="hero-arrow" onClick={() => go(1)} aria-label="Próximo projeto">
              <Arrow dir="next" />
            </button>
          </div>

          <div className="hero-dots">
            <div className="container">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  className={`hero-dot${i === index ? ' active' : ''}`}
                  aria-label={`Mostrar ${s.title}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  )
}
