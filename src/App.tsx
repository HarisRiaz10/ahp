import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from '@/components/Footer/Footer'
import { NavBar } from '@/components/NavBar/NavBar'
import { pageFor } from '@/pageMeta'
import { Home } from '@/pages/Home/Home'
import { NotFound, Privacy } from '@/pages/Info/Info'
import { RequestDemo } from '@/pages/RequestDemo/RequestDemo'

function PageEffects() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    document.title = pageFor(pathname).title
  }, [pathname])
  // A new page starts at the top; links such as /#modules land on their section.
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash, key])
  return null
}

function App() {
  return (
    <BrowserRouter>
      <PageEffects />
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/request-demo" element={<RequestDemo />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
