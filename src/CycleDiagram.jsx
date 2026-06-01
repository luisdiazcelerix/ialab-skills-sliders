// Nodos en círculo R=120, centro (250,165). Flechas en arco R=145 (sweep CW).
// Ángulos: N1=-90° (top), N2=30° (bottom-right), N3=150° (bottom-left).
export function CycleDiagram({ accent = '#5FC9C0' }) {
  return (
    <svg
      viewBox="0 0 500 330"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ciclo de frustración: Prompt Ambiguo → Respuestas genéricas → Frustración → Prompt Ambiguo"
    >
      <defs>
        <marker id="ca" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0,10 3.5,0 7" fill="#8A8F98" />
        </marker>
      </defs>

      {/* Arrow: Prompt Ambiguo → Respuestas genéricas (right arc, CW) */}
      <path
        d="M 361,72 A 145 145 0 0 1 392,195"
        stroke="#8A8F98" strokeWidth="2" fill="none"
        markerEnd="url(#ca)"
      />

      {/* Arrow: Respuestas genéricas → Frustración (bottom arc, CW) */}
      <path
        d="M 343,276 A 145 145 0 0 1 157,276"
        stroke="#8A8F98" strokeWidth="2" fill="none"
        markerEnd="url(#ca)"
      />

      {/* Arrow: Frustración → Prompt Ambiguo (left arc, CW) */}
      <path
        d="M 107,190 A 145 145 0 0 1 157,54"
        stroke="#8A8F98" strokeWidth="2" fill="none"
        markerEnd="url(#ca)"
      />

      {/* N1: Prompt Ambiguo — top, accent */}
      <rect x="170" y="23" width="160" height="44" rx="22" fill={accent} />
      <text
        x="250" y="45"
        textAnchor="middle" dominantBaseline="middle"
        fontFamily="Inter,system-ui,sans-serif"
        fontSize="13" fontWeight="600" fill="white"
      >
        Prompt Ambiguo
      </text>

      {/* N2: Respuestas genéricas — bottom-right, neutral */}
      <rect x="274" y="203" width="160" height="44" rx="22" fill="#ECECEC" />
      <text
        x="354" y="225"
        textAnchor="middle" dominantBaseline="middle"
        fontFamily="Inter,system-ui,sans-serif"
        fontSize="12" fontWeight="600" fill="#1F2933"
      >
        Respuestas genéricas
      </text>

      {/* N3: Frustración — bottom-left, rosa */}
      <rect x="66" y="203" width="160" height="44" rx="22" fill="#FF8A8A" />
      <text
        x="146" y="225"
        textAnchor="middle" dominantBaseline="middle"
        fontFamily="Inter,system-ui,sans-serif"
        fontSize="13" fontWeight="600" fill="white"
      >
        Frustración
      </text>
    </svg>
  )
}
