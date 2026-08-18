import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import TrustStatement from './components/TrustStatement.jsx'
import Features from './components/Features.jsx'
import DebugDemo from './components/DebugDemo.jsx'
import WorkspacePreview from './components/WorkspacePreview.jsx'
import FinalCTA from './components/FinalCTA.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-bg font-body">
      <Navbar />
      <main>
        <Hero />
        <TrustStatement />
        <Features />
        <DebugDemo />
        <WorkspacePreview />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
