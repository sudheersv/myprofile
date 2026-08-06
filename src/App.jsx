import './App.css'

import { Header } from './components/Header'
import { Intro } from './components/Intro'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <Header />

      <main>
        <Intro />

        <About />

        <Skills />

        <Projects />

        <Contact />
      </main>

      <Footer year={currentYear} />

    </>
  )
}

export default App
