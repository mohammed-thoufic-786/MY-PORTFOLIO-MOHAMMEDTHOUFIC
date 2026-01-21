import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Contact from "./components/Contact"

import WhatsApp from "./components/WhatsApp"
import myImage from "./assets/me.jpg"


export default function App() {
  return (
    
    <div className="w-full min-h-screen overflow-x-hidden">
    <div className="app">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <WhatsApp />
    </div>
    </div>
  )
}
