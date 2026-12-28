import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import ScrollToTop from './ScrollToTop.jsx'
import WhatsAppButton from './WhatsAppButton.jsx'

/** Shared chrome for the main site: nav + routed page + footer. */
export default function Layout() {
  const { pathname } = useLocation()
  const [landedOn] = useState(pathname) // no entrance on the first page, so it shows at once

  // overflow-x-clip: side-entering reveals start 26px off-canvas. Clip (not
  // hidden, which would break the sticky header) so they never cause a
  // sideways scroll on phones.
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <ScrollToTop />
      <Navbar />
      {/* `key` restarts the entrance animation on every route change */}
      <main key={pathname} className={`flex-1 pt-[var(--nav-h)] ${pathname === landedOn ? '' : 'page-enter'}`}>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
