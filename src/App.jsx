import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Timeline from './sections/Timeline';
import Contact from './sections/Contact';
import { FaArrowUp, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { useEffect, useState } from 'react';

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen font-sans bg-[#05050a] text-gray-100 selection:bg-primary/30 selection:text-white">
      
      {/* 3D Rotating/Floating Stars Background */}
      <ParticleBackground />

      {/* Glassmorphic Top Navbar */}
      <Navbar />

      {/* Main Content Containers */}
      <main className="relative z-10 w-full">
        <Hero />
        
        {/* Decorative Section Separator Lines */}
        <div className="w-full max-w-6xl mx-auto px-6 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        
        <About />
        
        <div className="w-full max-w-6xl mx-auto px-6 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        
        <Skills />
        
        <div className="w-full max-w-6xl mx-auto px-6 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        
        <Projects />
        
        <div className="w-full max-w-6xl mx-auto px-6 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        
        <Timeline />
        
        <div className="w-full max-w-6xl mx-auto px-6 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        
        <Contact />
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-[#040408]/90 border-t border-white/5 py-12 text-center text-gray-500 text-xs">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex flex-col gap-2 md:text-left">
            <span className="text-sm font-heading font-bold text-white tracking-wide">
              NEHA M <span className="text-primary">.</span>
            </span>
            <p className="max-w-xs text-[11px] text-gray-500 leading-relaxed">
              Final-year Computer Science undergraduate student building modern, performant web & mobile experiences.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {/* Social icons */}
            <div className="flex justify-center gap-4 text-gray-400">
              <a 
                href="https://github.com/nehamadanraj28" 
                target="_blank" 
                rel="noreferrer" 
                className="hover:text-primary transition-colors duration-200"
                aria-label="GitHub"
              >
                <FaGithub size={18} />
              </a>
              <a 
                href="https://www.linkedin.com/in/neha-m-8025b0258" 
                target="_blank" 
                rel="noreferrer" 
                className="hover:text-secondary transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
              <a 
                href="mailto:nehamadanraj28@gmail.com" 
                className="hover:text-primary transition-colors duration-200"
                aria-label="Email"
              >
                <FaEnvelope size={18} />
              </a>
            </div>
            <span>© {new Date().getFullYear()} Neha M. All rights reserved.</span>
          </div>

        </div>
      </footer>

      {/* Floating Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-3.5 rounded-full bg-primary/80 hover:bg-primary backdrop-blur-sm text-white shadow-lg shadow-primary/20 border border-white/10 hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95"
          aria-label="Back to Top"
        >
          <FaArrowUp size={14} />
        </button>
      )}
    </div>
  );
}

export default App;
