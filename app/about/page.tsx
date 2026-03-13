// app/about/page.tsx
import Link from 'next/link'

export default function About() {
  return (
    <main style={{height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>
      <h1>About Me</h1>
      <p>I’m MES, a backend-leaning software engineer who likes making things that actually work.</p>
      <p>This site is part portfolio, part playful homage to early-2000s web design.</p>
      <nav>
        <Link href="/">Home</Link>
      </nav>
    </main>
  )
}