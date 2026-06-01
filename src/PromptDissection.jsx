import { useLayoutEffect, useRef, useState } from 'react'

export default function PromptDissection({ data }) {
  const containerRef = useRef(null)
  const leftRefs = useRef({})
  const rightRefs = useRef({})
  const [lines, setLines] = useState([])
  const noHighlight = data.noHighlight ?? false

  useLayoutEffect(() => {
    if (noHighlight) return
    const measure = () => {
      const container = containerRef.current
      if (!container) return
      const cb = container.getBoundingClientRect()
      const next = []
      data.words.forEach((word) => {
        if (!word.targetId) return
        const lEl = leftRefs.current[word.targetId]
        const rEl = rightRefs.current[word.targetId]
        if (!lEl || !rEl) return
        const lb = lEl.getBoundingClientRect()
        const rb = rEl.getBoundingClientRect()
        next.push({
          id: word.targetId,
          sx: rb.left - cb.left,
          sy: rb.top + rb.height / 2 - cb.top,
          ex: lb.right - cb.left,
          ey: lb.top + lb.height / 2 - cb.top,
        })
      })
      setLines(next)
    }

    measure()
    const raf = requestAnimationFrame(measure)
    window.addEventListener('resize', measure)
    if (document.fonts?.ready) document.fonts.ready.then(measure)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', measure)
    }
  }, [data, noHighlight])

  if (noHighlight) {
    return (
      <div className="pdissect pdissect--full" ref={containerRef}>
        <div className="pdissect__left">
          <pre className="pdissect__code">
            {data.segments.map((seg, i) => (
              <span key={i}>{seg.text}</span>
            ))}
          </pre>
        </div>
      </div>
    )
  }

  return (
    <div className="pdissect" ref={containerRef}>
      <div className="pdissect__left">
        <pre className="pdissect__code">
          {data.segments.map((seg, i) =>
            seg.id ? (
              <mark
                key={i}
                className="pdissect__seg"
                ref={(el) => { leftRefs.current[seg.id] = el }}
              >
                {seg.text}
              </mark>
            ) : (
              <span key={i}>{seg.text}</span>
            )
          )}
        </pre>
      </div>

      <svg className="pdissect__svg" aria-hidden="true">
        {lines.length > 0 && (() => {
          const bx = Math.min(...lines.map(l => l.sx)) - 24
          return lines.map((l) => (
            <g key={l.id} className="pdissect__link">
              <path
                d={`M ${l.sx} ${l.sy} L ${bx} ${l.sy} L ${bx} ${l.ey} L ${l.ex} ${l.ey}`}
                fill="none"
              />
              <circle cx={l.sx} cy={l.sy} r="3.5" />
              <circle cx={l.ex} cy={l.ey} r="3.5" />
            </g>
          ))
        })()}
      </svg>

      <div className="pdissect__right">
        <div className="pdissect__phrase">
          {data.words.map((word, i) => (
            <div key={i} className="pdissect__word-row">
              {word.muted ? (
                <span className="pdissect__muted">{word.text}</span>
              ) : (
                <mark
                  className="pdissect__word"
                  ref={(el) => { if (word.targetId) rightRefs.current[word.targetId] = el }}
                >
                  {word.text}
                </mark>
              )}
              {word.post && <span className="pdissect__post">{word.post}</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
