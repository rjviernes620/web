import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Jobs from './components/Jobs'
import Sincerely from './components/Sincerely'
import CaseStudies from './components/CaseStudies'
import Recommendations from './components/Recommendations'
import Videos from './components/Videos'
import Skills from './components/Skills'
import Freelance from './components/Freelance'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-[#0a0b10] text-[#f3f4f6] min-h-screen selection:bg-indigo-500 selection:text-white">
      {/* Floating Header */}
      <Navbar /> 
      

      {/* Main Sections */}
      <Hero />
      <Projects />
      <Jobs />
      <Sincerely />
      <CaseStudies />
      <Recommendations />
      <Videos />
      <Skills />
      <Freelance />
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  )
}
