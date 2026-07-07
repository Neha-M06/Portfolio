import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPaperPlane, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import confetti from 'canvas-confetti';
import Earth3D from '../components/Earth3D';

export default function Contact() {
  const formRef = useRef();
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null); // 'success', 'error'
  const [statusMsg, setStatusMsg] = useState('');

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatus(null);

    // EmailJS Keys (User can replace these with actual credentials)
    const SERVICE_ID = 'service_portfolio'; // Placeholder Service ID
    const TEMPLATE_ID = 'template_portfolio'; // Placeholder Template ID
    const PUBLIC_KEY = 'user_portfolio_pub'; // Placeholder Public Key

    if (SERVICE_ID === 'service_portfolio' || TEMPLATE_ID === 'template_portfolio') {
      // Simulation mode if keys are not set up
      setTimeout(() => {
        setIsSending(false);
        setStatus('success');
        setStatusMsg('Form submitted successfully! (Demo Mode: Email simulation complete)');
        
        // Trigger party confetti!
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#8b5cf6', '#06b6d4', '#ffffff']
        });

        // Reset Form
        setFormState({ name: '', email: '', message: '' });
      }, 1500);
      return;
    }

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        setIsSending(false);
        setStatus('success');
        setStatusMsg('Thank you! Your message has been sent successfully.');
        
        // Trigger confetti
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#8b5cf6', '#06b6d4', '#ffffff']
        });

        setFormState({ name: '', email: '', message: '' });
      }, (error) => {
        console.error('EmailJS Error:', error);
        setIsSending(false);
        setStatus('error');
        setStatusMsg('Oops! Something went wrong. Please try emailing me directly.');
      });
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden bg-[#06060a]">
      {/* Background neon glows */}
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-secondary/5 blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white tracking-tight">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Touch</span>
          </h2>
          <p className="text-sm text-gray-400 mt-2">Feel free to reach out for collaboration opportunities or inquiries</p>
          <div className="w-16 h-[3px] bg-gradient-to-r from-primary to-secondary mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: 3D Holographic Globe & Contact Info */}
          <div className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
            <div className="mb-6 relative">
              <Earth3D />
            </div>

            {/* Contact Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center mt-2">
              
              <a 
                href="mailto:nehamadanraj28@gmail.com" 
                className="p-4 rounded-2xl glass-card flex flex-col items-center justify-center gap-2 hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-1">
                  <FaEnvelope size={18} />
                </div>
                <span className="text-xs font-bold text-white uppercase tracking-wider">Email Me</span>
                <span className="text-[10px] text-gray-400 truncate w-full">nehamadanraj28@gmail.com</span>
              </a>

              <a 
                href="tel:9535842298" 
                className="p-4 rounded-2xl glass-card flex flex-col items-center justify-center gap-2 hover:border-secondary/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-1">
                  <FaPhone size={16} />
                </div>
                <span className="text-xs font-bold text-white uppercase tracking-wider">Call Me</span>
                <span className="text-[10px] text-gray-400">+91 9535842298</span>
              </a>

              <div 
                className="p-4 rounded-2xl glass-card flex flex-col items-center justify-center gap-2 hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-1">
                  <FaMapMarkerAlt size={16} />
                </div>
                <span className="text-xs font-bold text-white uppercase tracking-wider">Location</span>
                <span className="text-[10px] text-gray-400">Mysore, KA, India</span>
              </div>

            </div>
          </div>

          {/* Right Column: Working Contact Form */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-8 rounded-2xl border border-white/5"
            >
              <h3 className="text-xl font-heading font-bold text-white mb-6 flex items-center gap-3">
                Send a Message
              </h3>

              <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-gray-400 tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:bg-white/10 transition-all duration-300"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-gray-400 tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:bg-white/10 transition-all duration-300"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs font-semibold text-gray-400 tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:bg-white/10 transition-all duration-300 resize-none"
                  />
                </div>

                {/* Status Alerts */}
                {status && (
                  <div className={`p-4 rounded-xl text-xs font-semibold border ${
                    status === 'success' 
                      ? 'bg-green-500/10 border-green-500/20 text-green-400' 
                      : 'bg-red-500/10 border-red-500/20 text-red-400'
                  }`}>
                    {statusMsg}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5"
                >
                  {isSending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane size={12} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
