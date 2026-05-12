import { AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import About from './components/sections/About'
import Gallery from './components/sections/Gallery'
import Experience from './components/sections/Experience'
import Contact from './components/sections/Contact'
import ProjectModal from './components/ui/ProjectModal'
import SuperToolsPage from './pages/SuperToolsPage'
import DigitalLibraryPage from './pages/DigitalLibraryPage'
import TutorialsPage from './pages/TutorialsPage'

const getPage = () => {
  const hash = window.location.hash
  if (hash === '#/super-tools') return 'super-tools'
  if (hash === '#/library') return 'library'
  if (hash === '#/tutorials') return 'tutorials'
  return 'home'
}

const App = () => {
  const [lang, setLang] = useState('zh')
  const [selectedProject, setSelectedProject] = useState(null)
  const [isContactOpen, setIsContactOpen] = useState(false)
  const [page, setPage] = useState(getPage)

  useEffect(() => {
    const handleHash = () => setPage(getPage())
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  if (page === 'super-tools') {
    return (
      <div className="min-h-screen text-ink">
        <Navbar lang={lang} setLang={setLang} onOpenContact={() => setIsContactOpen(true)} />
        <main>
          <SuperToolsPage lang={lang} />
        </main>
      </div>
    )
  }

  if (page === 'library') {
    return (
      <div className="min-h-screen text-ink">
        <Navbar lang={lang} setLang={setLang} onOpenContact={() => setIsContactOpen(true)} />
        <main>
          <DigitalLibraryPage lang={lang} />
        </main>
      </div>
    )
  }

  if (page === 'tutorials') {
    return (
      <div className="min-h-screen text-ink">
        <Navbar lang={lang} setLang={setLang} onOpenContact={() => setIsContactOpen(true)} />
        <main>
          <TutorialsPage lang={lang} />
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen text-ink">
      <Navbar lang={lang} setLang={setLang} onOpenContact={() => setIsContactOpen(true)} />
      <main>
        <Gallery lang={lang} onOpen={setSelectedProject} />
        <About lang={lang} />
        <Experience lang={lang} />
        <Contact
          lang={lang}
          isOpen={isContactOpen}
          onOpen={() => setIsContactOpen(true)}
          onClose={() => setIsContactOpen(false)}
        />
      </main>
      <Footer lang={lang} />
      <AnimatePresence>
        {selectedProject ? (
          <ProjectModal lang={lang} project={selectedProject} onClose={() => setSelectedProject(null)} />
        ) : null}
      </AnimatePresence>
    </div>
  )
}

export default App
