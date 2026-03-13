
import './home.css'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="home-main">
      <h1>Hi, I’m Madori.</h1>
      <p>I build software that actually ships.</p>

      <nav>
        <Link href="/about">About</Link>
      </nav>

      {/* Fun retro section */}
      <section className="retro-section">
        <p className="blinking">✨ Welcome to my retro corner! ✨</p>
        <div className="pixel-boxes">
          <div className="pixel red"></div>
          <div className="pixel green"></div>
          <div className="pixel blue"></div>
          <div className="pixel yellow"></div>
        </div>
      </section>
    </main>
  )
}