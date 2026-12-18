import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustStrip from './components/TrustStrip'
import Services from './components/Services'
import Properties from './components/Properties'
import Approach from './components/Approach'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <Properties />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
