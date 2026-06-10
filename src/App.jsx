import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certs from './components/Certs';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-primary-bg text-white font-sans selection:bg-[#D8125B]/30 selection:text-white">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="animate-[fadeIn_0.8s_ease-out_forwards]">
        {/* Sticky Header */}
        <Navbar />

        {/* Main Sections */}
        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Certs />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
