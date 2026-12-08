import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import usePageTransition from '../hooks/usePageTransition.js'

export default function MainLayout() {
  // Every time the route changes, this ref's element gets a quick
  // fade-and-rise animation — see hooks/usePageTransition.js.
  const pageRef = usePageTransition()

  return (
    <div className="min-h-screen flex flex-col bg-parchment">
      <Navbar />
      <main ref={pageRef} className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
