// Drawn headers for the event cards, one per kind of place, until TereBra has its own photographs.

const Tree = ({ x, y, s = 1, fill = '#1F3D2B' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <rect x="-3" y="-34" width="6" height="36" />
    <path d="M0 -92C-26 -92 -32 -70 -24 -56C-36 -46 -26 -28 0 -28C26 -28 36 -46 24 -56C32 -70 26 -92 0 -92Z" />
  </g>
)

// Acacia, flat crowned
const Acacia = ({ x, y, s = 1, fill = '#1F3D2B' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <path d="M-2 2L-3 -30L-22 -46L-18 -48L0 -36L16 -50L20 -47L4 -30L4 2Z" />
    <path d="M-46 -48C-34 -64 34 -66 48 -48C30 -42 -28 -42 -46 -48Z" />
  </g>
)

const Sitter = ({ x, y, s = 1, fill = '#1F3D2B' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <circle cx="0" cy="-74" r="11" />
    <path d="M-11 -58C-6 -62 6 -62 11 -58L16 -40L40 -16L36 -11L12 -28L12 -14C30 -14 46 -8 46 -2C46 4 24 4 0 4C-24 4 -46 4 -46 -2C-46 -8 -30 -14 -12 -14L-12 -28L-36 -11L-40 -16L-16 -40Z" />
  </g>
)

const Pot = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 -26C-2 -46 -18 -52 -26 -50C-24 -36 -12 -28 0 -28C2 -48 18 -62 30 -58C28 -42 14 -30 2 -28L2 0L-2 0Z" fill="#4A8A25" />
    <path d="M-22 0H22L16 38H-16Z" fill="#8B4A2B" />
    <rect x="-25" y="-4" width="50" height="9" rx="2" fill="#74391F" />
  </g>
)

const scenes = {
  forest: (
    <>
      <rect width="400" height="240" fill="#E8F3DD" />
      {[20, 78, 130, 190, 250, 300, 362].map((x, i) => <Tree key={x} x={x} y={176 + (i % 2) * 6} s={1.25} fill="#A9CF8B" />)}
      {[-4, 54, 116, 292, 344, 404].map((x, i) => <Tree key={x} x={x} y={210 + (i % 2) * 8} s={1.75} fill="#4A8A25" />)}
      <path d="M0 204C120 190 280 190 400 206V240H0Z" fill="#1F3D2B" />
      <path d="M176 240C186 220 214 214 204 196C222 212 232 222 246 240Z" fill="#C8A24A" />
    </>
  ),
  ridge: (
    <>
      <rect width="400" height="240" fill="#F3E3BC" />
      <circle cx="306" cy="66" r="26" fill="#C98B2E" />
      <path d="M0 150C60 120 100 140 150 126S260 104 310 128S380 120 400 112V240H0Z" fill="#A9CF8B" />
      <path d="M0 186C34 140 66 142 92 170C118 132 152 130 182 166C210 128 246 128 274 164C304 130 338 134 400 178V240H0Z" fill="#4A8A25" />
      <path d="M0 216C90 194 180 214 250 202S360 200 400 212V240H0Z" fill="#1F3D2B" />
      <path d="M0 189C34 145 66 147 92 174C118 136 152 134 182 170C210 132 246 132 274 168" fill="none" stroke="#F7F3EA" strokeWidth="2.5" strokeDasharray="2 7" strokeLinecap="round" />
      <Acacia x={340} y={212} s={0.9} />
    </>
  ),
  crater: (
    <>
      <rect width="400" height="240" fill="#F0D9B8" />
      <circle cx="80" cy="58" r="22" fill="#F7F3EA" />
      <path d="M20 206L148 78C164 90 178 86 196 94C214 100 232 84 250 74L388 206Z" fill="#8B4A2B" />
      <path d="M148 78C164 90 178 86 196 94C214 100 232 84 250 74C240 112 160 116 148 78Z" fill="#5E2F1A" />
      <path d="M196 206C178 180 222 166 200 146C186 132 214 122 204 111" fill="none" stroke="#F7F3EA" strokeWidth="2.5" strokeDasharray="2 7" strokeLinecap="round" />
      <path d="M0 204C110 190 290 190 400 204V240H0Z" fill="#1F3D2B" />
      <Acacia x={62} y={210} s={0.9} />
      <Acacia x={352} y={214} s={0.7} />
    </>
  ),
  moorland: (
    <>
      <rect width="400" height="240" fill="#D9E4DF" />
      <path d="M60 170C120 84 168 66 210 82C240 58 282 70 340 160L400 190V240H0V196Z" fill="#6E8A7B" />
      <path d="M-10 130C70 116 130 140 220 128S360 128 410 118V142C330 152 240 138 160 152S40 146 -10 152Z" fill="#fff" opacity=".7" />
      <path d="M0 186C100 160 180 190 270 172S370 170 400 178V240H0Z" fill="#2E5239" />
      {[14, 34, 52, 330, 350, 372, 392].map((x, i) => <path key={x} d={`M${x} 240V${132 + (i % 3) * 14}`} stroke="#7AC943" strokeWidth="6" strokeLinecap="round" />)}
      {[14, 34, 52, 330, 350, 372, 392].map((x, i) => <path key={x} d={`M${x} ${150 + (i % 3) * 14}l-16 -14M${x} ${168 + (i % 3) * 14}l16 -14`} stroke="#4A8A25" strokeWidth="4" strokeLinecap="round" />)}
      <path d="M0 222H400V240H0Z" fill="#1F3D2B" />
    </>
  ),
  sunrise: (
    <>
      <rect width="400" height="240" fill="#F3E3BC" />
      <circle cx="200" cy="140" r="82" fill="#C8A24A" />
      <path d="M0 178C90 150 150 176 210 166S340 150 400 172V240H0Z" fill="#7AC943" />
      <path d="M0 206C120 194 280 194 400 206V240H0Z" fill="#1F3D2B" />
      <Sitter x={200} y={200} s={1.25} />
      <Tree x={40} y={210} s={1.3} fill="#4A8A25" />
      <Tree x={366} y={212} s={1.05} fill="#4A8A25" />
    </>
  ),
  evening: (
    <>
      <rect width="400" height="240" fill="#1F3D2B" />
      <circle cx="292" cy="70" r="28" fill="#F7F3EA" />
      <circle cx="304" cy="62" r="25" fill="#1F3D2B" />
      {[[50, 44], [112, 80], [170, 36], [226, 62], [354, 120], [24, 112]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill="#C8A24A" />)}
      <path d="M0 200C120 188 280 188 400 200V240H0Z" fill="#2E5239" />
      <Sitter x={150} y={196} s={1.2} fill="#C8A24A" />
      <g transform="translate(276 196)">
        <path d="M-26 -34H26C26 -12 18 0 0 0S-26 -12 -26 -34Z" fill="#F7F3EA" />
        <path d="M26 -30C42 -32 42 -12 22 -12" fill="none" stroke="#F7F3EA" strokeWidth="5" />
        <path d="M-10 -44C-18 -54 -2 -60 -10 -72M8 -44C0 -54 16 -60 8 -72" fill="none" stroke="#A9CF8B" strokeWidth="3" strokeLinecap="round" />
      </g>
    </>
  ),
  nursery: (
    <>
      <rect width="400" height="240" fill="#E8F3DD" />
      <path d="M0 0H400V34C360 52 340 26 300 40S230 28 200 42S130 28 96 42S30 30 0 44Z" fill="#4A8A25" />
      {[56, 128, 200, 272, 344].map((x) => <Pot key={x} x={x} y={150} />)}
      <rect y="188" width="400" height="12" fill="#C8A24A" />
      <rect y="200" width="400" height="40" fill="#1F3D2B" />
    </>
  ),
  kitchen: (
    <>
      <rect width="400" height="240" fill="#F0D9B8" />
      <path d="M128 112C100 90 96 62 112 44C140 54 146 86 142 112ZM186 112C166 76 176 42 202 26C226 46 226 82 208 112ZM250 112C252 80 268 58 296 52C304 78 292 100 270 114Z" fill="#4A8A25" />
      <path d="M126 104L116 58M197 104L202 44M260 106L288 64" stroke="#A9CF8B" strokeWidth="3" strokeLinecap="round" />
      <path d="M96 108H304C304 166 262 196 200 196S96 166 96 108Z" fill="#8B4A2B" />
      <rect x="84" y="100" width="232" height="16" rx="8" fill="#5E2F1A" />
      <rect y="196" width="400" height="44" fill="#1F3D2B" />
    </>
  ),
}

export default function EventScene({ event, className = '' }) {
  if (event.photo) return <img src={event.photo.src} alt={event.photo.alt} loading="lazy" className={`object-cover ${className}`} />
  return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      {scenes[event.scene]}
    </svg>
  )
}
