import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsSection from './components/StatsSection'
import PartnersSection from './components/PartnersSection'

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink">
      <Navbar />
      <main>
        <Hero />
        <StatsSection />
        <PartnersSection />
      </main>
    </div>
  )
}
