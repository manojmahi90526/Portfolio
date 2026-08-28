import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Certificates from './components/Certificates'
import Internships from './components/Internships'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CursorSparkles from './components/CursorSparkles'
import CustomCursor from './components/CustomCursor'
import ThemeToggle from './components/ThemeToggle'
import './App.css'

function App() {
  return (
    <div className="app">
      <CustomCursor />
      <CursorSparkles />
      <ThemeToggle />
      <Navbar />
      <main className="app__main">
        <Hero />
        <About />
        <Skills />
        <Certificates />
        <Internships />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App

