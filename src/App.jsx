import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import { Header } from './components/Header'
import { Intro } from './components/Intro'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { UserContextProvider } from './components/UserContextProvider'
function App() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <UserContextProvider>
        <Header />

        <main>
          <Intro />

          <About />

          <Skills />

          <Projects />

          <Contact />
        </main>

        <Footer year={currentYear} />
      </UserContextProvider>
    </>
  )
}

export default App
