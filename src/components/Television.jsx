function Dial({ y, angle }) {
  return (
    <g transform={'translate(444 ' + y + ')'}>
      <circle r="21" fill="#0b0915" />
      {Array.from({length: 11}, (_, i) => (
        <path key={i} transform={'rotate(' + (i*26-130) + ')'} d="M-1 -24h2v4h-2z" fill="#b7a1a8" />
      ))}
      <circle cy="2" r="16" fill="#090816" />
      <circle cy="-2" r="16" fill="#a095aa" />
      <circle r="16" fill="#49445e" />
      <circle r="13" fill="#262238" />
      <g transform={'rotate(' + angle + ')'}>
        <path d="M-4 -15h8v30h-8z" fill="#131020" />
        <path d="M-4 -15h6v28h-6z" fill="#70677d" />
        <path d="M-3 -15h4v7h-4z" fill="#ffcc89" />
      </g>
    </g>
  )
}

export default function Television({ children, channel }) {
  return (
    <div className="tv">
      <div className="tv-surface" aria-hidden="true" />
      <svg aria-hidden="true" viewBox="0 0 480 352" shapeRendering="crispEdges" className="absolute inset-0 size-full">
        {/* Rabbit ears and the two feet */}
        <path d="M164 6L228 46H251L302 2" fill="none" stroke="#494757" strokeWidth="4" />
        <path d="M165 4L229 44H250L301 1" fill="none" stroke="#a2a0ad" strokeWidth="1.5" />
        <path d="M160 3h7v7h-7zM299 0h7v7h-7z" fill="#90859b" />
        <path d="M202 44v-6h12v-4h50v4h12v6zM38 328h48v12H76v9H44v-9h-6zM394 328h48v12h-6v9h-32v-9h-10z" fill="#191628" />
        <path d="M214 34h50v2h-50zM45 339h30v3H45zM405 339h30v3h-30z" fill="#484051" />
        {/* Stepped corners and bevels of the cabinet */}
        <path d="M10 40H470V44H476V50H480V322H476V330H470V334H10V330H4V322H0V50H4V44H10Z" fill="#171323" />
        <path d="M10 40H470V44H476V50H480V312H476V318H470V322H10V318H4V312H0V50H4V44H10Z" fill="#494357" />
        <path d="M10 40H470V44H10ZM4 44H10V50H4ZM0 50H4V303H0ZM470 44H476V50H470Z" fill="#827990" />
        <path d="M9 48H470V314H9Z" fill="#322e42" />
        <path d="M10 53H406V49H412V313H10Z" fill="#151322" />
        <path d="M13 65H18V56H28V51H397V55H405V63H410V297H405V306H396V311H28V307H18V298H13Z" fill="#090911" />
        {/* Dials, power light, speaker grille */}
        <path d="M416 51H469V312H416Z" fill="#635769" />
        <path d="M416 51H468V310H416Z" fill="#171423" />
        <path d="M418 54H467V307H418Z" fill="#282437" />
        <Dial y={83} angle={channel ? 54 : -37} />
        <Dial y={137} angle={24} />
        <path d="M425 172h35v15h-35z" fill="#110f1c" />
        <path d="M428 175h12v8h-12zM442 175h15v8h-15z" fill="#696178" />
        <path d="M428 175h12v2h-12zM442 175h15v2h-15z" fill="#b0a5ae" />
        {Array.from({length: 15}, (_, i) => (
          <g key={i} transform={'translate(425 ' + (197+i*6) + ')'}>
            <rect width="35" height="4" fill="#484053" />
            <rect width="35" height="3" fill="#0e0c19" />
          </g>
        ))}
        <rect x="437" y="294" width="11" height="5" fill="#ff9160" className="power-light" />
        <rect x="439" y="295" width="7" height="2" fill="#ffebbc" />
      </svg>
      <div className="tv-glass">{children}</div>
    </div>
  )
}
