// Lightweight inline SVG icon set — no icon dependency.
// Each icon inherits `currentColor` so callers control colour via text classes.

const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function IconStrategy(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3 20h18" />
      <path d="M12 20V8" />
      <path d="M12 8l5-3M12 8L7 5" />
      <circle cx="12" cy="4" r="1.6" />
    </svg>
  )
}

export function IconHarvest(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3 21h18" />
      <rect x="6" y="12" width="12" height="9" rx="1.5" />
      <path d="M9 12V9a3 3 0 0 1 6 0v3" />
    </svg>
  )
}

export function IconOutgrower(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="8" cy="9" r="3" />
      <path d="M2.5 20a5.5 5.5 0 0 1 11 0" />
      <path d="M16 6.5a3 3 0 0 1 0 5.5" />
      <path d="M17 14.5a5.5 5.5 0 0 1 4.5 5.5" />
    </svg>
  )
}

export function IconCompliance(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  )
}

export function IconLeaf(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20C4 11 11 5 20 4c1 9-5 16-14 16Z" />
      <path d="M4 20c4-6 8-9 13-11" />
    </svg>
  )
}

export function IconDrop(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3s6 6.5 6 10.5A6 6 0 0 1 6 13.5C6 9.5 12 3 12 3Z" />
    </svg>
  )
}

export function IconTruck(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3 6h11v9H3z" />
      <path d="M14 9h4l3 3v3h-7z" />
      <circle cx="7" cy="18" r="1.8" />
      <circle cx="17" cy="18" r="1.8" />
    </svg>
  )
}

export function IconSeed(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 22V10" />
      <path d="M12 14c-3 0-5-2-5-5 3 0 5 2 5 5Z" />
      <path d="M12 11c0-3 2-5 5-5 0 3-2 5-5 5Z" />
    </svg>
  )
}

export function IconCheck(props) {
  return (
    <svg {...base} {...props}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  )
}

export function IconArrowRight(props) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function IconCart(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3 4h2.4l2.3 11.2h10.2L20 7.5H6.2" />
      <circle cx="9" cy="19.5" r="1.2" />
      <circle cx="16.5" cy="19.5" r="1.2" />
    </svg>
  )
}

export function IconPin(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

export function IconMail(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  )
}

export function IconPhone(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 4h4l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 2 6a2 2 0 0 1 2-2Z" />
    </svg>
  )
}

export function IconTree(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21v-7" />
      <path d="M12 14c-4.4 0-7-2.6-7-6a7 7 0 0 1 14 0c0 3.4-2.6 6-7 6Z" />
      <path d="M9 21h6" />
    </svg>
  )
}

export function IconBee(props) {
  return (
    <svg {...base} {...props}>
      <ellipse cx="12" cy="14" rx="4" ry="5.5" />
      <path d="M8.3 12h7.4M8.3 15.5h7.4" />
      <path d="M10 8.8C8 5 4.5 5.5 4.5 8s3 3.4 5.5 2.6M14 8.8C16 5 19.5 5.5 19.5 8s-3 3.4-5.5 2.6" />
    </svg>
  )
}

export function IconBook(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" />
      <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
      <path d="M9 7h7" />
    </svg>
  )
}

export function IconChat(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20l1.3-3.9A8 8 0 1 1 8.2 19L4 20Z" />
      <path d="M9 10.5c.3 1.8 2 3.6 4 4l1.2-1.2 1.8.8-.4 1.6c-3.6.3-7.4-3.4-7-7l1.6-.4.8 1.8L9 10.5Z" />
    </svg>
  )
}

export function IconWellness(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="5" r="2" />
      <path d="M12 9v5" />
      <path d="M12 10c-2 2.5-4 4-7 4.5M12 10c2 2.5 4 4 7 4.5" />
      <path d="M12 14c-3 .5-6 2-7.5 5.5h15C18 16 15 14.5 12 14Z" />
    </svg>
  )
}

// Map data icon keys to components so pages stay declarative.
export const serviceIcons = {
  restore: IconTree,
  farming: IconLeaf,
  valuechain: IconTruck,
  bees: IconBee,
  nursery: IconSeed,
  advisory: IconStrategy,
  harvest: IconHarvest,
  community: IconOutgrower,
  compliance: IconCompliance,
  drop: IconDrop,
  book: IconBook,
  wellness: IconWellness,
}
