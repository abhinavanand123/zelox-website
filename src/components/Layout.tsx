import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Background from './Background'
import Nav from './Nav'
import Footer from './Footer'
import { useMouseLight } from '../hooks/useMouseLight'

export default function Layout() {
  useMouseLight()
  const { pathname, hash } = useLocation()

  // Scroll to a #hash target after navigation, else to the top on route change.
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <Background />
      <Nav />
      <Outlet />
      <Footer />
    </>
  )
}
