import { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Timeline', href: '#timeline' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'py-4 bg-[#0a0a0f]/80 backdrop-blur-md border-b border-white/5' 
        : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="group flex items-center gap-2 text-xl font-heading font-bold text-white tracking-wider">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-sm text-white font-mono group-hover:rotate-12 transition-transform duration-300">
            N
          </span>
          <span>NEHA<span className="text-primary font-light">.M</span></span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200 relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-primary to-secondary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="h-4 w-[1px] bg-white/10" />

          {/* Social icons */}
          <div className="flex items-center gap-4 text-gray-300">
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
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gray-300 hover:text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass border-b border-white/5 py-4 px-6 flex flex-col gap-4 animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-gray-300 hover:text-white py-2 border-b border-white/5 last:border-0"
            >
              {link.name}
            </a>
          ))}
          <div className="flex gap-6 justify-center pt-2 text-gray-300">
            <a 
              href="https://github.com/nehamadanraj28" 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-primary"
            >
              <FaGithub size={20} />
            </a>
            <a 
              href="https://www.linkedin.com/in/neha-m-8025b0258" 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-secondary"
            >
              <FaLinkedin size={20} />
            </a>
            <a 
              href="mailto:nehamadanraj28@gmail.com"
              className="hover:text-primary"
            >
              <FaEnvelope size={20} />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
