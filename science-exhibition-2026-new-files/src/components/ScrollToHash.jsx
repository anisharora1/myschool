import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// React Router changes the URL but does not scroll for us. This makes links like
// "/#program" work from any page, and sends new pages back to the top.
export default function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return null
}
