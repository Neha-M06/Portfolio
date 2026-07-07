import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaArrowDown } from 'react-icons/fa';
import Computer3D from '../components/Computer3D';

function TypingText({ texts, speed = 80, delay = 1500 }) {
  const [index, setIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const fullText = texts[index];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      }, speed / 2);
    } else {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }, speed);
    }

    if (!isDeleting && currentText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % texts.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, index, texts, speed, delay]);

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary font-bold">
      {currentText}
      <span className="text-primary animate-pulse ml-[1px]">|</span>
    </span>
  );
}

export default function Hero() {
  const titles = [
    "Computer Science Engineer",
    "MERN Stack Developer",
    "Flutter Mobile Developer",
    "AI & ML Enthusiast"
  ];

  return (
    <section id="home" className="min-h-screen pt-24 pb-12 flex flex-col justify-center items-center relative overflow-hidden">
      
      {/* Background glow elements */}
      <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] rounded-full bg-secondary/10 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 w-full grid grid-col-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Intro Text & Avatar */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:flex-row items-center lg:items-start gap-5"
          >
            {/* Round Glassmorphic Profile Photo */}
            <div className="relative group w-28 h-28 lg:w-32 lg:h-32 flex-shrink-0">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-primary to-secondary opacity-75 blur-md group-hover:blur-xl transition-all duration-300" />
              <div className="w-full h-full rounded-2xl overflow-hidden border-2 border-white/20 relative z-10 glass-card">
                <img 
                  src="/images/photo.jpeg" 
                  alt="Neha M" 
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

            <div className="flex flex-col items-center lg:items-start gap-1">
              <span className="px-3 py-1 text-xs font-semibold text-primary bg-primary/10 rounded-full border border-primary/20 tracking-wider">
                WELCOME TO MY PORTFOLIO
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white mt-2 mb-1 tracking-tight">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-secondary">Neha M</span>
              </h1>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            <h2 className="text-xl md:text-2xl text-gray-300 font-sans">
              I am a <TypingText texts={titles} />
            </h2>
            <p className="text-base text-gray-400 max-w-xl leading-relaxed">
              An engineering undergraduate specialized in Computer Science and Engineering from JSS STU. I design and build highly performant web, mobile applications, and AI integrations.
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 items-center justify-center lg:justify-start mt-2"
          >
            <a 
              href="/resume.pdf" 
              download="Neha_M_Resume.pdf"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-medium flex items-center gap-2 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 transform hover:-translate-y-1"
            >
              <FaDownload size={15} />
              Download Resume
            </a>
            <a 
              href="#contact"
              className="px-6 py-3 rounded-xl border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white font-medium transition-all duration-300"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social connections */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-5 justify-center lg:justify-start mt-4 text-gray-400"
          >
            <span className="text-xs uppercase tracking-widest text-gray-500 font-mono">Connect:</span>
            <a 
              href="https://github.com/nehamadanraj28" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-primary transition-colors duration-200"
              aria-label="GitHub"
            >
              <FaGithub size={22} />
            </a>
            <a 
              href="https://www.linkedin.com/in/neha-m-8025b0258" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-secondary transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={22} />
            </a>
            <a 
              href="mailto:nehamadanraj28@gmail.com" 
              className="hover:text-primary transition-colors duration-200"
              aria-label="Email"
            >
              <FaEnvelope size={22} />
            </a>
          </motion.div>
        </div>

        {/* 3D Model Display */}
        <div className="lg:col-span-5 w-full order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Computer3D />
          </motion.div>
        </div>

      </div>

      {/* Animated Arrow Down */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce z-10 text-gray-500 hover:text-white transition-colors duration-300">
        <a href="#about" aria-label="Scroll Down">
          <FaArrowDown size={18} />
        </a>
      </div>
    </section>
  );
}
