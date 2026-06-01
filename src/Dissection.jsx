import { useLayoutEffect, useRef, useState } from 'react'

export default function Dissection({ data }) {
  const wrapRef = useRef(null)
  const markRefs = useRef([])
  const colRefs = useRef([])
  const [lines, setLines] = useState([])

  useLayoutEffect(() => {
    const measure = () => {
      const wrap = wrapRef.current
      if (!wrap) return
      const wb = wrap.getBoundingClientRect()
      const next = data.columns
        .map((_, i) => {
          const m = markRefs.current[i]?.getBoundingClientRect()
          const c = colRefs.current[i]?.getBoundingClientRect()
          if (!m || !c) return null
          return {
            wx: m.left + m.width / 2 - wb.left,
            wy: m.bottom - wb.top,
            cx: c.left + c.width / 2 - wb.left,
            cy: c.top - wb.top,
          }
        })
        .filter(Boolean)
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
  }, [data])

  return (
    <div className="dissect" ref={wrapRef}>
      <p className="dissect__prompt">
        {data.columns.map((c, i) => (
          <span key={i}>
            {i > 0 && ' '}
            {c.pre && <span className="dissect__lead">{c.pre} </span>}
            <mark className="dissect__hl" ref={(el) => (markRefs.current[i] = el)}>
              {c.head}
            </mark>
            {c.post && (
              <span className="dissect__lead">{c.post === '.' ? c.post : ` ${c.post}`}</span>
            )}
          </span>
        ))}
      </p>

      <svg className="dissect__links" aria-hidden="true">
        {lines.map((l, i) => {
          const midY = (l.wy + l.cy) / 2
          return (
            <g key={i} className="dissect__link">
              <path
                d={`M ${l.cx} ${l.cy} L ${l.cx} ${midY} L ${l.wx} ${l.wy + 6}`}
                fill="none"
              />
              <circle cx={l.wx} cy={l.wy + 6} r="4" />
            </g>
          )
        })}
      </svg>

      <div className="dissect__cols">
        {data.columns.map((c, i) => (
          <div className="dissect__col" key={i} ref={(el) => (colRefs.current[i] = el)}>
            <p className="dissect__q">{c.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
