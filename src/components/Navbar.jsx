import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import { navItems } from '../data/nav.js'
import { REGISTER_URL } from '../data/site.js'
import { useShop } from '../shop/ShopContext.jsx'

export default function Navbar() {
  const { count } = useShop()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // While the phone menu is open: Escape closes it and the page behind stays still.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="v3">
      <nav aria-label="Main" className={`navbar${scrolled || open ? ' scrolled' : ''}`}>
        <div className="nav-inner wrap">
          <Logo />
          <ul id="nav-links" className={`nav-links${open ? ' open' : ''}`}>
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end onClick={() => setOpen(false)} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="nav-actions">
            <a href={REGISTER_URL} className="btn btn-green nav-account">Register</a>
            <Link to="/cart" className="nav-cart" aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
              </svg>
              {count > 0 && <span className="cart-badge">{count}</span>}
            </Link>
            <button type="button" className="hamburger" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="nav-links">
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}
