import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen } from 'react-icons/fi';

const education = [
  {
    degree: 'Bachelor of Technology (CSE - Artificial Intelligence)',
    institution: 'Madanapalle Institute of Technology & Science, Madanapalle',
    duration: '2023 – 2027',
    score: 'CGPA: 8.7 / 10'
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'S.V. Junior College, Punganuru',
    duration: '2021 – 2023',
    score: 'Percentage: 97.3%'
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Z.P.G. High School, Punganuru',
    duration: '2020 – 2021',
    score: 'Percentage: 90.8%'
  }
];

function Education() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="education" className="py-16 scroll-mt-20">
      
      {/* Title */}
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Academic <span className="bg-gradient-to-r from-primary-light to-secondary bg-clip-text text-transparent">Background</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
      </div>

      <div className="max-w-3xl mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative border-l-2 border-slate-800/80 ml-4 space-y-10 py-2"
        >
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative pl-8 group"
            >
              {/* Point indicator */}
              <div className="absolute left-[-9px] top-1.5 w-4 h-4 rounded-full bg-[#090D16] border-2 border-primary group-hover:border-secondary transition duration-300 z-10" />
              
              <div className="p-6 rounded-2xl glass-card group-hover:border-primary-light/40 transition duration-300">
                <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                  <div>
                    <h3 className="font-bold text-slate-105 text-base sm:text-lg group-hover:text-primary-light transition-colors">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">{edu.institution}</p>
                  </div>
                  
                  <span className="text-xs bg-indigo-500/10 text-indigo-400 py-1 px-3 border border-indigo-500/20 rounded-full font-bold uppercase whitespace-nowrap">
                    {edu.duration}
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-4 text-sm text-secondary font-bold">
                  <FiBookOpen className="w-4 h-4" />
                  <span>{edu.score}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}

export default Education;
