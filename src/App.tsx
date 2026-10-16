import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import About from './components/About'
import Accolades from './components/Accolades'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { certifications } from './data/content'

function App() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Accolades />
        {certifications.length > 0 && <Certifications />}
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
