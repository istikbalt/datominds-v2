import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import DbDemo from './components/DbDemo'
import Infrastructure from './components/Infrastructure'
import Projects from './components/Projects'
import Process from './components/Process'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AiDemo from './components/AiDemo'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <DbDemo />
        <Infrastructure />
        <Projects />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
      <AiDemo />
    </>
  )
}
