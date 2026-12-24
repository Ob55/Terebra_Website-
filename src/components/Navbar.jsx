import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Container from './Container.jsx'
import Logo from './Logo.jsx'
import Button from './Button.jsx'
import { IconCart } from './icons/Icons.jsx'
import { useShop } from '../shop/ShopContext.jsx'
import { navItems } from '../data/nav.js'

const Chevron = ({ open }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="transition-transform duration-ui ease-soft motion-reduce:transition-none"
    style={{ transform: open ? 'rotate(180deg)' : 'none' }}
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
)

const pill = (active) =>
  `inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-ui ease-soft ${
    active ? 'bg-forest text-white shadow-sm' : 'text-ink/75 hover:bg-surface hover:text-ink'
  }`

/**
 * One dropdown in the desktop bar. A disclosure button (not an ARIA menu):
 * Enter/Space or click toggles it, hover opens it, Escape closes it and
 * returns focus to the button, Tab moves through the links normally.
 */
function Dropdown({ item, open, onOpen, onClose, active }) {
  const buttonRef = useRef(null)
  const hoverTimer = useRef(0)
  const id = `nav-${item.label.toLowerCase().replace(/\W+/g, '-')}`

  const enter = () => {
    window.clearTimeout(hoverTimer.current)
    onOpen()
  }
  const leave = () => {
    hoverTimer.current = window.setTimeout(onClose, 140)
  }
  useEffect(() => () => window.clearTimeout(hoverTimer.current), [])

  return (
    <li
      className="relative"
      onMouseEnter={enter}
      onMouseLeave={leave}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          onClose()
          buttonRef.current?.focus()
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => (open ? onClose() : onOpen())}
        className={pill(active)}
      >
        {item.label}
        <Chevron open={open} />
      </button>

      <div
        id={id}
        className={`absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3 transition-all duration-ui ease-soft motion-reduce:transition-none ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
        }`}
      >
        <ul className="rounded-card border border-line bg-surface p-2 shadow-pop">
          {item.children.map((child) => (
            <li key={child.to}>
              <NavLink
                to={child.to}
                tabIndex={open ? 0 : -1}
                onClick={onClose}
                className={({ isActive }) =>
                  `block rounded-lg px-3.5 py-2.5 transition-colors duration-micro ${
                    isActive ? 'bg-muted' : 'hover:bg-muted'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={`flex items-center gap-2 text-sm font-semibold ${isActive ? 'text-brand-800' : 'text-ink'}`}>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />}
                      {child.label}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-body">{child.note}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false) // mobile menu
  const [dropdown, setDropdown] = useState(null) // label of the open desktop dropdown
  const [scrolled, setScrolled] = useState(false)
  const progressRef = useRef(null)
  const navRef = useRef(null)
  const { pathname } = useLocation()
  const { isOpen, status, count } = useShop()

  // Close everything on navigation.
  useEffect(() => {
    setOpen(false)
    setDropdown(null)
  }, [pathname])

  // Click outside the bar closes an open dropdown.
  useEffect(() => {
    if (!dropdown) return
    const onDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setDropdown(null)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [dropdown])

  // Single rAF-batched scroll handler drives both the condensed header and
  // the reading-progress line; nothing measures layout per frame.
  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY
      setScrolled(y > 8)

      const bar = progressRef.current
      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const ratio = max > 0 ? Math.min(1, y / max) : 0
        bar.style.transform = `scaleX(${ratio.toFixed(4)})`
      }
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  const groupActive = (item) => item.children.some((c) => c.to === pathname)

  return (
    <header
      className={`sticky top-0 z-40 border-b border-line bg-surface transition-shadow duration-ui ease-soft ${
        scrolled ? 'shadow-card' : ''
      }`}
    >
      <Container
        className={`grid grid-cols-[auto_1fr_auto] items-center gap-6 transition-all duration-ui ease-soft ${
          scrolled ? 'h-16' : 'h-16 sm:h-20'
        }`}
      >
        <Logo imgClassName={scrolled ? 'h-8' : 'h-8 sm:h-10'} />

        {/* Desktop nav */}
        <nav ref={navRef} className="hidden justify-self-center lg:block" aria-label="Primary">
          <ul className="flex items-center gap-0.5 rounded-full border border-line bg-muted p-1">
            {navItems.map((item) =>
              item.children ? (
                <Dropdown
                  key={item.label}
                  item={item}
                  open={dropdown === item.label}
                  onOpen={() => setDropdown(item.label)}
                  onClose={() => setDropdown((d) => (d === item.label ? null : d))}
                  active={groupActive(item)}
                />
              ) : (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end} className={({ isActive }) => pill(isActive)}>
                    {item.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="col-start-3 flex items-center justify-end gap-3">
          {(isOpen || (count > 0 && status !== 'closed')) && (
            <Link
              to="/cart"
              aria-label={`Cart, ${count} ${count === 1 ? 'pack' : 'packs'}`}
              className="relative grid h-10 w-10 place-items-center rounded-full border border-line bg-muted text-ink transition-colors duration-micro hover:bg-line"
            >
              <IconCart width={20} height={20} />
              {count > 0 && (
                <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[11px] font-semibold tabular-nums text-forest" aria-hidden="true">
                  {count}
                </span>
              )}
            </Link>
          )}
          <Button to="/contact" variant="primary" className="hidden sm:inline-flex">
            Contact us
          </Button>

          {/* Menu toggle — below lg */}
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-muted text-ink transition-colors duration-micro hover:bg-line lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="transition-transform duration-ui ease-soft motion-reduce:transform-none"
              style={{ transform: open ? 'rotate(90deg)' : 'none' }}
            >
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </Container>

      {/* Mobile / tablet menu — the same groups, laid out as headed lists */}
      <div
        id="mobile-menu"
        className={`grid overflow-hidden border-line bg-surface transition-all duration-ui ease-soft lg:hidden ${
          open ? 'grid-rows-[1fr] border-t opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <nav className="min-h-0" aria-label="Primary mobile">
          <Container className="grid gap-x-8 gap-y-5 py-5 sm:grid-cols-3">
            {[
              { label: 'Explore', children: navItems.filter((i) => !i.children) },
              ...navItems.filter((i) => i.children),
            ].map((group) => (
              <div key={group.label}>
                <p className="px-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand-800">{group.label}</p>
                <ul className="mt-2 grid gap-0.5">
                  {group.children.map((link) => (
                    <li key={link.to}>
                      <NavLink
                        to={link.to}
                        end={link.end}
                        tabIndex={open ? 0 : -1}
                        className={({ isActive }) =>
                          `block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-micro ${
                            isActive ? 'bg-forest text-white' : 'text-ink/80 hover:bg-muted'
                          }`
                        }
                      >
                        {link.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Link
              to="/contact"
              tabIndex={open ? 0 : -1}
              className="rounded-full bg-brand px-5 py-3 text-center text-sm font-semibold text-forest sm:hidden"
            >
              Contact us
            </Link>
          </Container>
        </nav>
      </div>

      {/* Reading progress */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-brand"
      />
    </header>
  )
}
