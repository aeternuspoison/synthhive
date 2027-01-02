import { useEffect, useRef, useState } from 'react'

// Carrossel simples: rolagem com scroll-snap (arrasta no celular),
// setas e bolinhas para navegar. Sem autoplay.
export default function Carousel({ images, label }) {
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const last = images.length - 1

  // Atualiza a bolinha ativa conforme o usuário rola/arrasta.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const onScroll = () => {
      const i = Math.round(track.scrollLeft / track.clientWidth)
      setIndex(Math.max(0, Math.min(last, i)))
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => track.removeEventListener('scroll', onScroll)
  }, [last])

  const goTo = (i) => {
    const track = trackRef.current
    if (!track) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left: i * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' })
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(Math.min(last, index + 1)) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(Math.max(0, index - 1)) }
  }

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carrossel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div className="carousel-track" ref={trackRef}>
        {images.map((img, i) => (
          <div
            key={img.src}
            className="carousel-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${images.length}`}
          >
            <img src={img.src} alt={img.alt} loading="lazy" draggable="false" />
          </div>
        ))}
      </div>

      <button
        type="button"
        className="carousel-btn carousel-btn--prev"
        onClick={() => goTo(index - 1)}
        disabled={index === 0}
        aria-label="Imagem anterior"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button
        type="button"
        className="carousel-btn carousel-btn--next"
        onClick={() => goTo(index + 1)}
        disabled={index === last}
        aria-label="Próxima imagem"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>

      <div className="carousel-dots">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            className={`carousel-dot${i === index ? ' is-active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Ir para imagem ${i + 1}`}
            aria-current={i === index ? 'true' : undefined}
          />
        ))}
      </div>
    </div>
  )
}
