import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Projects from './components/Projects'
import TechMarquee from './components/TechMarquee'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div aria-hidden="true" className="page-backdrop pointer-events-none absolute inset-0" />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Skip to content
      </a>

      <div className="relative mx-auto max-w-[1500px] px-2.5 py-2.5 sm:px-6 sm:py-6">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-950 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.85)] sm:rounded-[2.5rem]">
          <Hero />

          <main id="main">
            <TechMarquee />
            <About />
            <Projects />
            <Experience />
            <Contact />
          </main>

          <Footer />
        </div>
      </div>
    </div>
  )
}
