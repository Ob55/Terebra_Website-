import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { nav } from '../data/nav'

export default function Navbar({ cartCount = 0 }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const location = useLocation()
  const navRef = useRef(null)

  useEffect(() => {
    setOpen(false)
    setActiveDropdown(null)
  }, [location])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null)
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const isActive = (item) => {
    if (item.path) return location.pathname === item.path
    if (item.children) return item.children.some((c) => location.pathname.startsWith(c.path))
    return false
  }

  return (
    <nav ref={navRef} className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner wrap">
        <Link to="/" className="nav-logo">
          <img src="/logo.png" alt="TereBra" width="120" height="40" />
        </Link>

        <ul className={`nav-links${open ? ' open' : ''}`}>
          {nav.map((item) =>
            item.children ? (
              <li key={item.label} className="nav-dropdown">
                <button
                  className={`nav-link${isActive(item) ? ' active' : ''}`}
                  onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                  aria-expanded={activeDropdown === item.label}
                >
                  {item.label}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 5l3 3 3-3" />
                  </svg>
                </button>
                {activeDropdown === item.label && (
                  <ul className="dropdown-menu">
                    {item.children.map((child) => (
                      <li key={child.path}>
                        <Link to={child.path} className={location.pathname === child.path ? 'active' : ''}>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li key={item.label}>
                <Link to={item.path} className={`nav-link${isActive(item) ? ' active' : ''}`}>
                  {item.label}
                </Link>
              </li>
            )
          )}
        </ul>

        <div className="nav-actions">
          <Link to="/shop" className="nav-cart" aria-label={`Cart (${cartCount} items)`}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
            </svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          <button
            className="hamburger"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  )
}
