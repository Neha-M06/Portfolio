import { motion } from 'framer-motion';
import { FaUser, FaCompass, FaPhone, FaEnvelope } from 'react-icons/fa';

export default function About() {
  const softSkills = [
    { name: "Excellent Leadership", level: "95%" },
    { name: "Quick Learner", level: "90%" },
    { name: "Analytical & Problem-Solving", level: "85%" },
    { name: "Effective Collaboration", level: "90%" }
  ];

  const languages = [
    { name: "English", fluency: "Professional" },
    { name: "Kannada", fluency: "Native/Bilingual" },
    { name: "Tamil", fluency: "Conversational" },
    { name: "Hindi", fluency: "Conversational" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <section id="about" className="py-20 relative overflow-hidden bg-[#07070d]/50">
      
      {/* Visual background details */}
      <div className="absolute top-[30%] right-[-10%] w-[250px] h-[250px] rounded-full bg-secondary/5 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[250px] h-[250px] rounded-full bg-primary/5 blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Me</span>
          </h2>
          <div className="w-16 h-[3px] bg-gradient-to-r from-primary to-secondary mx-auto mt-3 rounded-full" />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch"
        >
          {/* Biography Column */}
          <motion.div 
            variants={itemVariants} 
            className="lg:col-span-7 flex flex-col justify-between glass-card p-8 rounded-2xl"
          >
            <div>
              <div className="flex items-center gap-3 text-white mb-5">
                <FaUser className="text-primary text-xl" />
                <h3 className="text-xl font-heading font-semibold">My Biography</h3>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">
                I am a final-year Computer Science and Engineering undergraduate student at <strong className="text-white">JSS Science and Technology University</strong> in Mysore. Passionate about software architecture, I love building applications that solve real-world problems. My interest spans full stack web development (MERN stack), mobile app design (Flutter & Firebase), and practical machine learning applications.
              </p>
              <p className="text-gray-300 leading-relaxed">
                During my academic journey, I have served as class representative for three consecutive years. This experience has honed my communication, management, and organizational skills, allowing me to act as an effective liaison and foster a collaborative workspace among peers.
              </p>
            </div>

            {/* Quick Profile Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/5 text-sm text-gray-400">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <FaCompass />
                </div>
                <span>Mysore, Karnataka, India</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                  <FaEnvelope />
                </div>
                <a href="mailto:nehamadanraj28@gmail.com" className="hover:text-white transition-colors">
                  nehamadanraj28@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <FaPhone />
                </div>
                <a href="tel:+9535842298" className="hover:text-white transition-colors">
                  +91 9535842298
                </a>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                  <span className="font-mono text-xs">CGPA</span>
                </div>
                <span>8.66 / 10.0</span>
              </div>
            </div>
          </motion.div>

          {/* Skills & Languages Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Soft Skills */}
            <motion.div 
              variants={itemVariants}
              className="glass-card p-6 rounded-2xl flex-1"
            >
              <h3 className="text-lg font-heading font-semibold text-white mb-5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" /> Soft Skills
              </h3>
              <div className="flex flex-col gap-4">
                {softSkills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm text-gray-300 mb-1">
                      <span>{skill.name}</span>
                      <span className="text-secondary font-mono text-xs">{skill.level}</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: skill.level }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div 
              variants={itemVariants}
              className="glass-card p-6 rounded-2xl"
            >
              <h3 className="text-lg font-heading font-semibold text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary" /> Languages Known
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {languages.map((lang) => (
                  <div 
                    key={lang.name} 
                    className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col justify-center hover:bg-white/10 transition-colors duration-200"
                  >
                    <span className="text-sm font-semibold text-white">{lang.name}</span>
                    <span className="text-xs text-gray-400 mt-0.5">{lang.fluency}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
