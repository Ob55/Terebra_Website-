import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * On route change, jump to the `#anchor` if the URL has one (the 360 loop
 * links to /360-approach#restore etc.), otherwise reset to the top.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView({ block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}
