import { motion } from 'framer-motion';
import { FaGraduationCap, FaAward, FaCalendarAlt } from 'react-icons/fa';

export default function Timeline() {
  const educationData = [
    {
      title: "Bachelor of Computer Science & Engineering",
      institution: "JSS Science and Technology University (SJCE), Mysore",
      duration: "Nov 2022 - May 2026",
      statLabel: "CGPA",
      statVal: "8.66 / 10.0",
      details: ["Relevant Coursework: Operating Systems, Data Structures & Algorithms, Artificial Intelligence.", "Specializing in software design, web architectures, and algorithms."]
    },
    {
      title: "Pre-University College (PUC)",
      institution: "Gopalaswamy SV PU College, Mysore",
      duration: "April 2020 - April 2022",
      statLabel: "Percentage",
      statVal: "93.5%",
      details: ["Completed PUC in Physics, Chemistry, Mathematics, and Computer Science stream.", "Developed strong foundations in scientific analysis and core logic."]
    },
    {
      title: "Secondary School Leaving Certificate (SSLC)",
      institution: "VVS Pandit Nehru High School, Mysore",
      duration: "June 2019 - July 2020",
      statLabel: "Percentage",
      statVal: "93.6%",
      details: ["High school education focusing on Mathematics, Science, and Languages.", "Graduated with distinction status."]
    }
  ];

  const leadershipData = [
    {
      role: "Class Representative",
      context: "College / Engineering Tenure",
      duration: "2023 - 2026 (3 Years)",
      description: "Demonstrated strong organizational and leadership skills as the class representative throughout the engineering undergraduate degree.",
      points: [
        "Liaison Officer: Managed feedback channels and coordinate syllabus progress reports between 60+ students and the computer science department faculty.",
        "Event Coordinator: Organized technical workshops and student study groups to enhance peer-to-peer coding collaboration."
      ]
    },
    {
      role: "School Pupil Representative",
      context: "High School Tenure",
      duration: "2019 - 2020",
      description: "Elected student leader representing school interests and assisting in extracurricular event coordination.",
      points: [
        "Advocated for student programs and co-led the daily assembly routines.",
        "Coordinated sports and science fairs, promoting collaborative team activities."
      ]
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const rightItemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="timeline" className="py-20 relative overflow-hidden bg-[#06060a]">
      {/* Background glowing circle */}
      <div className="absolute top-[30%] left-[5%] w-[300px] h-[300px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[5%] w-[300px] h-[300px] rounded-full bg-secondary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white tracking-tight">
            Journey & <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Experience</span>
          </h2>
          <p className="text-sm text-gray-400 mt-2">Chronicle of my educational foundation and leadership endeavors</p>
          <div className="w-16 h-[3px] bg-gradient-to-r from-primary to-secondary mx-auto mt-3 rounded-full" />
        </div>

        {/* Timelines Side-by-Side Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Education Timeline */}
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-3 text-white mb-2 pl-2">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20">
                <FaGraduationCap size={22} />
              </div>
              <h3 className="text-xl font-heading font-bold">Education Timeline</h3>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="relative border-l border-white/10 pl-6 ml-4 flex flex-col gap-8"
            >
              {educationData.map((item, idx) => (
                <motion.div 
                  key={idx} 
                  variants={itemVariants}
                  className="relative group"
                >
                  {/* Glowing Node Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#06060a] border-2 border-primary group-hover:bg-primary transition-all duration-300 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary group-hover:bg-white scale-0 group-hover:scale-100 transition-transform" />
                  </div>
                  
                  {/* Timeline Card */}
                  <div className="glass-card p-6 rounded-2xl relative overflow-hidden">
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                      <div>
                        <h4 className="text-base font-bold text-white group-hover:text-primary transition-colors duration-200">
                          {item.title}
                        </h4>
                        <span className="text-xs text-gray-400 font-medium">
                          {item.institution}
                        </span>
                      </div>
                      
                      {/* Stat Badge */}
                      <span className="px-2.5 py-1 text-[11px] font-mono rounded bg-primary/10 border border-primary/20 text-primary font-bold">
                        {item.statLabel}: {item.statVal}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] text-gray-400 font-mono mb-4">
                      <FaCalendarAlt size={10} />
                      <span>{item.duration}</span>
                    </div>

                    <ul className="list-disc list-inside text-xs text-gray-400 space-y-1.5 leading-relaxed">
                      {item.details.map((detail, dIdx) => (
                        <li key={dIdx} className="list-item">
                          <span className="ml-1">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Leadership & Representation Timeline */}
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-3 text-white mb-2 pl-2">
              <div className="p-2.5 rounded-xl bg-secondary/10 text-secondary border border-secondary/20">
                <FaAward size={20} />
              </div>
              <h3 className="text-xl font-heading font-bold">Leadership & Representation</h3>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="relative border-l border-white/10 pl-6 ml-4 flex flex-col gap-8"
            >
              {leadershipData.map((item, idx) => (
                <motion.div 
                  key={idx} 
                  variants={rightItemVariants}
                  className="relative group"
                >
                  {/* Glowing Node Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#06060a] border-2 border-secondary group-hover:bg-secondary transition-all duration-300 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary group-hover:bg-white scale-0 group-hover:scale-100 transition-transform" />
                  </div>
                  
                  {/* Timeline Card */}
                  <div className="glass-card p-6 rounded-2xl relative overflow-hidden">
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                      <div>
                        <h4 className="text-base font-bold text-white group-hover:text-secondary transition-colors duration-200">
                          {item.role}
                        </h4>
                        <span className="text-xs text-gray-400 font-medium">
                          {item.context}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-1.5 text-[11px] text-gray-400 font-mono">
                        <FaCalendarAlt size={10} />
                        <span>{item.duration}</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed mb-4">
                      {item.description}
                    </p>

                    <div className="border-t border-white/5 pt-3">
                      <ul className="text-xs text-gray-400 space-y-2 leading-relaxed">
                        {item.points.map((point, pIdx) => (
                          <li key={pIdx} className="relative pl-3 before:content-['•'] before:absolute before:left-0 before:text-secondary">
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
