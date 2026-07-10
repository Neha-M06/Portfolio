import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaJava, FaHtml5, FaCss3Alt, FaJs, FaGitAlt, FaGithub } from 'react-icons/fa';
import { SiC, SiMysql, SiFlutter, SiFirebase } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

function TiltCard({ children, colorGlow }) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCoords({ x, y });
  };

  const rotateX = isHovered ? -coords.y * 25 : 0;
  const rotateY = isHovered ? coords.x * 25 : 0;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setCoords({ x: 0, y: 0 });
      }}
      className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center gap-4 cursor-pointer relative overflow-hidden group h-36"
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${isHovered ? 1.05 : 1})`,
        transformStyle: 'preserve-3d',
        transition: 'transform 0.1s ease-out, border-color 0.3s, box-shadow 0.3s',
        boxShadow: isHovered ? `0 10px 30px -5px ${colorGlow}33` : 'none',
        borderColor: isHovered ? colorGlow : 'rgba(255, 255, 255, 0.05)'
      }}
    >
      {/* Background glow circle that follows the cursor or stays centered */}
      <div 
        className="absolute w-24 h-24 rounded-full blur-[30px] opacity-0 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none"
        style={{
          background: colorGlow,
          top: isHovered ? `${(coords.y + 0.5) * 100}%` : '50%',
          left: isHovered ? `${(coords.x + 0.5) * 100}%` : '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />
      
      {/* Inner Content with Z-index translation */}
      <div 
        style={{ transform: 'translateZ(40px)', transformStyle: 'preserve-3d' }} 
        className="flex flex-col items-center justify-center gap-3 relative z-10 w-full"
      >
        {children}
      </div>
    </div>
  );
}

export default function Skills() {
  const skillsData = [
    { name: 'Java', icon: <FaJava size={40} />, color: '#E76F51', desc: 'Object-Oriented Programming' },
    { name: 'C Language', icon: <SiC size={38} />, color: '#00599C', desc: 'System Programming & Logic' },
    { name: 'HTML5', icon: <FaHtml5 size={40} />, color: '#E34F26', desc: 'Structure & Accessibility' },
    { name: 'CSS3', icon: <FaCss3Alt size={40} />, color: '#1572B6', desc: 'Layout & Presentation' },
    { name: 'JavaScript', icon: <FaJs size={40} />, color: '#F7DF1E', desc: 'Interactive Interfaces' },
    { name: 'MySQL', icon: <SiMysql size={42} />, color: '#4479A1', desc: 'Relational Databases' },
    { name: 'Git', icon: <FaGitAlt size={40} />, color: '#F05032', desc: 'Version Control Systems' },
    { name: 'GitHub', icon: <FaGithub size={40} />, color: '#FFFFFF', desc: 'Collaboration & Hosting' },
    { name: 'Flutter', icon: <SiFlutter size={38} />, color: '#02569B', desc: 'Cross-platform Mobile' },
    { name: 'Firebase', icon: <SiFirebase size={38} />, color: '#FFCA28', desc: 'Serverless Real-time Backend' },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80 } }
  };

  return (
    <section id="skills" className="py-20 relative overflow-hidden bg-[#06060a]">
      {/* Background radial glow */}
      <div className="absolute top-[10%] left-[50%] -translate-x-1/2 w-[450px] h-[450px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Skills</span>
          </h2>
          <p className="text-sm text-gray-400 mt-2">Technologies & tools I work with as a Computer Science Engineer</p>
          <div className="w-16 h-[3px] bg-gradient-to-r from-primary to-secondary mx-auto mt-3 rounded-full" />
        </div>

        {/* ── Technical Skills: categorized sub-sections ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={containerVariants}
          className="mb-16"
        >
          {/* Block heading */}
          <motion.div variants={cardVariants} className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 rounded-full bg-gradient-to-b from-primary to-secondary" />
            <h3 className="text-xl md:text-2xl font-heading font-bold text-white tracking-tight">
              Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Skills</span>
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Sub-topic 1 — Programming Languages */}
            <motion.div variants={cardVariants} className="glass-card rounded-2xl p-6 border border-white/5 hover:border-primary/30 transition-colors duration-300">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                <h4 className="text-base font-heading font-semibold text-white">Programming Languages</h4>
              </div>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: 'Java',       icon: <FaJava size={34} />, color: '#E76F51' },
                  { name: 'C',          icon: <SiC    size={32} />, color: '#00599C' },
                  { name: 'JavaScript', icon: <FaJs   size={34} />, color: '#F7DF1E' },
                ].map((s) => (
                  <div
                    key={s.name}
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/15 transition-all duration-200 group cursor-default"
                  >
                    <span style={{ color: s.color }} className="transition-transform duration-200 group-hover:scale-110">
                      {s.icon}
                    </span>
                    <span className="text-sm font-semibold text-gray-200">{s.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Sub-topic 2 — Front End */}
            <motion.div variants={cardVariants} className="glass-card rounded-2xl p-6 border border-white/5 hover:border-secondary/30 transition-colors duration-300">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
                <h4 className="text-base font-heading font-semibold text-white">Front End</h4>
              </div>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: 'HTML',    icon: <FaHtml5    size={34} />, color: '#E34F26' },
                  { name: 'CSS',     icon: <FaCss3Alt  size={34} />, color: '#1572B6' },
                  { name: 'Flutter', icon: <SiFlutter  size={32} />, color: '#02569B' },
                ].map((s) => (
                  <div
                    key={s.name}
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/15 transition-all duration-200 group cursor-default"
                  >
                    <span style={{ color: s.color }} className="transition-transform duration-200 group-hover:scale-110">
                      {s.icon}
                    </span>
                    <span className="text-sm font-semibold text-gray-200">{s.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Sub-topic 3 — Databases */}
            <motion.div variants={cardVariants} className="glass-card rounded-2xl p-6 border border-white/5 hover:border-[#4479A1]/40 transition-colors duration-300">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#4479A1]" />
                <h4 className="text-base font-heading font-semibold text-white">Databases</h4>
              </div>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: 'MySQL', icon: <SiMysql size={34} />, color: '#4479A1' },
                ].map((s) => (
                  <div
                    key={s.name}
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/15 transition-all duration-200 group cursor-default"
                  >
                    <span style={{ color: s.color }} className="transition-transform duration-200 group-hover:scale-110">
                      {s.icon}
                    </span>
                    <span className="text-sm font-semibold text-gray-200">{s.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Sub-topic 4 — Tools */}
            <motion.div variants={cardVariants} className="glass-card rounded-2xl p-6 border border-white/5 hover:border-[#F05032]/40 transition-colors duration-300">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F05032]" />
                <h4 className="text-base font-heading font-semibold text-white">Tools</h4>
              </div>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: 'Git',    icon: <FaGitAlt  size={34} />, color: '#F05032' },
                  { name: 'GitHub', icon: <FaGithub  size={34} />, color: '#FFFFFF' },
                  { name: 'VSCode', icon: <VscVscode size={32} />, color: '#007ACC' },
                ].map((s) => (
                  <div
                    key={s.name}
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/15 transition-all duration-200 group cursor-default"
                  >
                    <span style={{ color: s.color }} className="transition-transform duration-200 group-hover:scale-110">
                      {s.icon}
                    </span>
                    <span className="text-sm font-semibold text-gray-200">{s.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </motion.div>

        {/* ── All Skills Grid ── */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
        >
          {skillsData.map((skill) => (
            <motion.div key={skill.name} variants={cardVariants}>
              <TiltCard colorGlow={skill.color}>
                <div style={{ color: skill.color }} className="transition-transform duration-300 group-hover:scale-110">
                  {skill.icon}
                </div>
                <h3 className="text-sm font-heading font-bold text-white tracking-wide">
                  {skill.name}
                </h3>
                <span className="text-[10px] text-gray-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center line-clamp-1">
                  {skill.desc}
                </span>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
