import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import GameGrid from './components/GameGrid.jsx'
import About from './components/About.jsx'
import Footer from './components/Footer.jsx'
import GameModal from './components/GameModal.jsx'
import { games } from './data/games.js'

export default function App() {
  const [activeGame, setActiveGame] = useState(() => {
    try {
      const id = new URLSearchParams(window.location.search).get('game')
      return games.find((game) => game.id === id) ?? null
    } catch {
      return null
    }
  })

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar featured={games[0]} />
      <main>
        <Hero featured={games[0]} onSelect={setActiveGame} />
        <Marquee />
        <GameGrid games={games} onSelect={setActiveGame} />
        <About />
      </main>
      <Footer />
      {activeGame && <GameModal game={activeGame} onClose={() => setActiveGame(null)} />}
    </>
  )
}
