import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export default function Projects() {
  const projectsData = [
    {
      title: "MERN E-Commerce Platform",
      desc: "A full-featured digital storefront and dashboard application. Features complete user authentication, dynamic search and product listing, shopping cart operations, checkout flows, and administrative dashboards for product and order management.",
      tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Redux", "Tailwind CSS"],
      image: "/images/ecommerce.png",
      github: "https://github.com/nehamadanraj28/MERN-Ecommerce",
      demo: "https://github.com/nehamadanraj28/MERN-Ecommerce", // Or general live demo
    },
    {
      title: "Real-Time Number Plate Detection",
      desc: "An intelligent computer vision system that captures video input, processes frames to localize vehicle license plates, and extracts alphanumeric plate data in real-time, designed for automated toll booths and security gates.",
      tags: ["Python", "OpenCV", "Tesseract-OCR", "NumPy"],
      image: "/images/detection.png",
      github: "https://github.com/nehamadanraj28/Number-Plate-Detection",
      demo: "https://github.com/nehamadanraj28/Number-Plate-Detection",
    },
    {
      title: "Go Lorry – Fleet Management System",
      desc: "A cross-platform mobile application for smart lorry bookings and logistics management. Integrates Firebase Authentication, Firestore databases, and Google Maps API for route planning, location select, and real-time updates.",
      tags: ["Flutter", "Dart", "Firebase", "Firestore", "Google Maps API"],
      image: "/images/golorry.png",
      github: "https://github.com/nehamadanraj28/GoLorry-App",
      demo: "https://github.com/nehamadanraj28/GoLorry-App",
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="projects" className="py-20 relative overflow-hidden bg-[#07070d]/50">
      
      {/* Background glow filters */}
      <div className="absolute top-[40%] right-[-5%] w-[350px] h-[350px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-5%] w-[350px] h-[350px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Projects</span>
          </h2>
          <p className="text-sm text-gray-400 mt-2">A showcase of systems and client/server applications built by me</p>
          <div className="w-16 h-[3px] bg-gradient-to-r from-primary to-secondary mx-auto mt-3 rounded-full" />
        </div>

        {/* Projects Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projectsData.map((project, idx) => (
            <motion.div 
              key={idx} 
              variants={cardVariants}
              className="glass-card rounded-2xl overflow-hidden flex flex-col group"
            >
              {/* Project Image Container */}
              <div className="h-48 overflow-hidden relative border-b border-white/5 bg-gray-950">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 to-transparent opacity-60" />
              </div>

              {/* Project Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-primary transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5">
                    {project.desc}
                  </p>
                </div>

                <div>
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIdx) => (
                      <span 
                        key={tagIdx} 
                        className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-white/5 border border-white/5 text-gray-300 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 border-t border-white/5 pt-4">
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex-1 py-2 px-4 rounded-xl border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-200"
                    >
                      <FaGithub size={14} />
                      Source Code
                    </a>
                    <a 
                      href={project.demo} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex-1 py-2 px-4 rounded-xl bg-gradient-to-r from-primary/80 to-secondary/80 hover:from-primary hover:to-secondary text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-md hover:shadow-primary/10"
                    >
                      <FaExternalLinkAlt size={12} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
