import { About } from './components/About'
import { CTA } from './components/CTA'
import { EventDetails } from './components/EventDetails'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Judges } from './components/Judges'
import { Navbar } from './components/Navbar'
import { Rules } from './components/Rules'
import { Timeline } from './components/Timeline'

export default function App() {
  return (
    <div className="relative bg-ink">
      <div className="noise" aria-hidden />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Timeline />
        <Rules />
        <Judges />
        <EventDetails />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
