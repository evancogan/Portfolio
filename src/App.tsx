import './App.css'
import ScrollVideo from './components/ScrollVideo'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import About from './components/About'
import Accolades from './components/Accolades'
import Contact from './components/Contact'

function App() {
  return (
    <>
      <ScrollVideo />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Accolades />
        <Contact />
      </main>
    </>
  )
}

export default App
