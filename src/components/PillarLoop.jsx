import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { pillars, workstreams } from '../data/pillars.js'

// Geometry — one ring, seven equal segments, a small gap between each.
const C = 200
const R_OUT = 192
const R_IN = 112
const R_LABEL = (R_OUT + R_IN) / 2
const STEP = 360 / pillars.length
const GAP = 2.2 // degrees either side of each segment

const rad = (deg) => ((deg - 90) * Math.PI) / 180
const pt = (r, deg) => [C + r * Math.cos(rad(deg)), C + r * Math.sin(rad(deg))]
const f = (n) => n.toFixed(2)

function segmentPath(i) {
  const a0 = i * STEP + GAP
  const a1 = (i + 1) * STEP - GAP
  const [x0, y0] = pt(R_OUT, a0)
  const [x1, y1] = pt(R_OUT, a1)
  const [x2, y2] = pt(R_IN, a1)
  const [x3, y3] = pt(R_IN, a0)
  return `M${f(x0)} ${f(y0)} A${R_OUT} ${R_OUT} 0 0 1 ${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)} A${R_IN} ${R_IN} 0 0 0 ${f(x3)} ${f(y3)} Z`
}

/** Thin inner arc that ties together the pillars one workstream carries. */
function workstreamArc({ pillars: own }) {
  const r = R_IN - 6
  const [x0, y0] = pt(r, (own[0].n - 1) * STEP + GAP)
  const [x1, y1] = pt(r, own[own.length - 1].n * STEP - GAP)
  return `M${f(x0)} ${f(y0)} A${r} ${r} 0 0 1 ${f(x1)} ${f(y1)}`
}

/** Small arrowhead in each gap, pointing clockwise — the loop's direction. */
function gapArrow(i) {
  const a = (i + 1) * STEP
  const [x, y] = pt(R_OUT + 1, a)
  return { x, y, rotate: a }
}

/**
 * The 360° approach as one circle. Every stage has the same size and weight,
 * is a real link to its anchored section on /360-approach, and is reachable
 * by keyboard. The list beside it is the text equivalent (visible on every
 * screen size), and the centre echoes whichever stage is hovered or focused.
 */
export default function PillarLoop({ className = '' }) {
  const [active, setActive] = useState(null)
  const navigate = useNavigate()
  const current = pillars.find((p) => p.id === active)
  const carrier = current && workstreams.find((w) => w.to === current.door)
  const href = (p) => `/360-approach#${p.id}`

  const go = (event, p) => {
    // Keep it a single-page navigation; the plain href still works without JS.
    event.preventDefault()
    navigate(href(p))
  }

  return (
    <div className={`grid items-center gap-10 lg:grid-cols-[minmax(0,30rem)_minmax(0,1fr)] lg:gap-16 ${className}`}>
      <nav aria-label="The seven pillars of the 360° approach" className="mx-auto w-full max-w-[30rem]">
        <svg viewBox="0 0 400 400" className="h-auto w-full overflow-visible">
          {pillars.map((p, i) => {
            const mid = (i + 0.5) * STEP
            const [lx, ly] = pt(R_LABEL, mid)
            const on = active === p.id
            return (
              <a
                key={p.id}
                href={href(p)}
                aria-label={`${p.n}. ${p.name}. ${p.line}`}
                onClick={(e) => go(e, p)}
                onMouseEnter={() => setActive(p.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(p.id)}
                onBlur={() => setActive(null)}
                className="group/seg cursor-pointer outline-none"
              >
                <path
                  d={segmentPath(i)}
                  className={`stroke-[3] transition-colors duration-ui ease-soft group-focus-visible/seg:stroke-gold ${
                    on ? 'fill-brand stroke-brand' : 'fill-forest-800 stroke-forest-800'
                  }`}
                />
                <text
                  x={f(lx)}
                  y={f(ly - 6)}
                  textAnchor="middle"
                  className={`pointer-events-none font-sans text-[11px] font-semibold transition-colors duration-ui ${
                    on ? 'fill-forest' : 'fill-brand'
                  }`}
                >
                  {p.n}
                </text>
                <text
                  x={f(lx)}
                  y={f(ly + 12)}
                  textAnchor="middle"
                  className={`pointer-events-none font-display text-[17px] font-semibold transition-colors duration-ui ${
                    on ? 'fill-forest' : 'fill-white'
                  }`}
                >
                  {p.name}
                </text>
              </a>
            )
          })}

          {workstreams.map((w) => (
            <path key={w.to} d={workstreamArc(w)} fill="none" stroke={w.tint} strokeWidth="6" aria-hidden="true" />
          ))}

          {pillars.map((p, i) => {
            const { x, y, rotate } = gapArrow(i)
            return (
              <path
                key={`arrow-${p.id}`}
                d="M-5 -5 L4 0 L-5 5"
                transform={`translate(${f(x)} ${f(y)}) rotate(${f(rotate)})`}
                className="fill-none stroke-gold stroke-2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              />
            )
          })}

          {/* Centre — Uzima by default, the focused stage on hover/focus */}
          <g aria-hidden="true">
            <circle cx={C} cy={C} r={R_IN - 16} className="fill-muted" />
            {current ? (
              <>
                <text x={C} y={C - 4} textAnchor="middle" className="fill-ink font-display text-[22px] font-semibold">
                  {current.name}
                </text>
                <text x={C} y={C + 20} textAnchor="middle" className="fill-body font-sans text-[11px]">
                  {carrier.name}
                </text>
              </>
            ) : (
              <>
                <text x={C} y={C - 10} textAnchor="middle" className="fill-brand-800 font-sans text-[11px] font-semibold uppercase tracking-[0.14em]">
                  360° approach
                </text>
                <text x={C} y={C + 18} textAnchor="middle" className="fill-ink font-display text-[30px] font-semibold">
                  Uzima
                </text>
                <text x={C} y={C + 38} textAnchor="middle" className="fill-body font-display text-[12px] italic">
                  wholeness
                </text>
              </>
            )}
          </g>
        </svg>
      </nav>

      {/* Text equivalent: the same seven stages in order, grouped by the workstream that carries them */}
      <ol className="grid gap-x-10 gap-y-6 sm:grid-cols-2" aria-label="The seven pillars and the workstreams that carry them">
        {workstreams.map((w) => (
          <li key={w.to}>
            <Link to={w.to} className="flex items-center gap-2.5 px-3 text-sm font-semibold text-brand-800 hover:underline">
              <span className="h-1.5 w-6 rounded-full" style={{ background: w.tint }} aria-hidden="true" />
              {w.name}
            </Link>
            <ul className="mt-1">
              {w.pillars.map((p) => (
                <li key={p.id}>
                  <Link
                    to={href(p)}
                    onMouseEnter={() => setActive(p.id)}
                    onMouseLeave={() => setActive(null)}
                    className={`block rounded-lg px-3 py-2 transition-colors duration-micro ${active === p.id ? 'bg-muted' : ''}`}
                  >
                    <span className="block font-display text-lg font-semibold text-ink">
                      {p.n}. {p.name}
                    </span>
                    <span className="block text-sm leading-relaxed text-body">{p.line}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  )
}
