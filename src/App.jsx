import { useEffect, useState } from 'react'
import Slide from './Slide.jsx'
import { slides } from './slides.js'

export default function App() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        setIndex((i) => Math.min(i + 1, slides.length - 1))
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        setIndex((i) => Math.max(i - 1, 0))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const slide = slides[index]
  const figureStart = slides
    .slice(0, index)
    .reduce((sum, s) => sum + (s.figures?.length ?? 0) + (s.cycle ? 1 : 0) + (s.split ? 1 : 0) + (s.stackedPrompt ? 1 : 0), 0)

  const goTo = (id) => {
    const i = slides.findIndex((s) => s.id === id)
    if (i >= 0) setIndex(i)
  }

  return (
    <>
      <Slide slide={slide} figureStart={figureStart}>
        {slide.body && <p>{slide.body}</p>}
      </Slide>
      {slide.skipTo && (
        <button className="skip-btn" onClick={() => goTo(slide.skipTo)}>
          Saltar «cómo agregar un conector» →
        </button>
      )}
    </>
  )
}
