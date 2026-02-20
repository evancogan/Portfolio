import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import About from './components/About'
import Accolades from './components/Accolades'
import Certifications from './components/Certifications'
import Contact from './components/Contact'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Accolades />
        <Certifications />
        <Contact />
      </main>
    </>
  )
}

export default App
