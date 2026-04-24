import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Navigation from './sections/Navigation'
import Hero from './sections/Hero'
import KeyTypes from './sections/KeyTypes'
import Features from './sections/Features'
import HowItWorks from './sections/HowItWorks'
import AgentProxy from './sections/AgentProxy'
import Integrations from './sections/Integrations'
import Security from './sections/Security'
import CTA from './sections/CTA'
import Footer from './sections/Footer'

const queryClient = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-kn-base">
        <Navigation />
        <main>
          <Hero />
          <KeyTypes />
          <Features />
          <HowItWorks />
          <AgentProxy />
          <Integrations />
          <Security />
          <CTA />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  )
}
