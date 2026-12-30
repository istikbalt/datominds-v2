import { useState } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustStrip from './components/TrustStrip'
import Services from './components/Services'
import LiveLab from './components/LiveLab'
import Projects from './components/Projects'
import Process from './components/Process'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

function PageShell() {
  const [selectedServices, setSelectedServices] = useState([])

  const handleSelectService = (serviceTitle) => {
    setSelectedServices((prev) =>
      prev.includes(serviceTitle) ? prev : [...prev, serviceTitle]
    )
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Services onSelectService={handleSelectService} />
        <LiveLab />
        <Projects />
        <Process />
        <About />
        <Contact
          selectedServices={selectedServices}
          setSelectedServices={setSelectedServices}
        />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <PageShell />
    </LanguageProvider>
  )
}
