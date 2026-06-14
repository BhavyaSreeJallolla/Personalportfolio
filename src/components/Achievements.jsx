import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiZap, FiActivity, FiBriefcase } from 'react-icons/fi';

const achievements = [
  {
    title: 'Titan Design Impact Make-A-THON',
    detail: 'Appreciation Certificate for active participation and coding in the Make-A-THON Hackathon organized by Titan Design Impact.',
    icon: <FiAward className="w-6 h-6 text-yellow-400" />
  },
  {
    title: 'AWS Academy Graduate',
    detail: 'Earned the Amazon Web Services (AWS) Trainee Graduate Badge for foundational cloud services competencies.',
    icon: <FiZap className="w-6 h-6 text-orange-400" />
  },
  {
    title: 'Pragati: Path to Future Cohort 6',
    detail: 'Infosys Springboard Pragati Cohort 6 Certificate for completing the professional development and industry readiness pathway.',
    icon: <FiActivity className="w-6 h-6 text-cyan-400" />
  },
  {
    title: 'Multiple Industry Internships',
    detail: 'Completed and secured multiple internships covering AI/ML and Full Stack Web Development fields at Soft Nexis, Saredify, and Inspire Tech.',
    icon: <FiBriefcase className="w-6 h-6 text-purple-400" />
  }
];

function Achievements() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="achievements" className="py-16 scroll-mt-20">
      
      {/* Title */}
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Key <span className="bg-gradient-to-r from-primary-light to-secondary bg-clip-text text-transparent">Achievements</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto"
      >
        {achievements.map((ach, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="p-6 rounded-2xl glass-card flex gap-4 items-start hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="p-3 bg-slate-900/80 rounded-xl flex-shrink-0 border border-slate-800">
              {ach.icon}
            </div>
            <div className="space-y-1.5">
              <h3 className="font-bold text-slate-105 text-base sm:text-lg">
                {ach.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
                {ach.detail}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
}

export default Achievements;
