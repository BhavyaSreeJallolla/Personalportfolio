import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiTarget, FiCodesandbox } from 'react-icons/fi';

const experiences = [
  {
    role: 'AI/ML Intern',
    company: 'Soft Nexis Technology Pvt. Ltd.',
    duration: 'May 2026 – Present',
    type: 'Internship',
    responsibilities: [
      'Built an IPL Match Prediction Model to forecast match outcomes.',
      'Achieved a high accuracy rate of 85% on prediction tasks.',
      'Processed and engineered features on 10,000+ historical match records.',
      'Conducted extensive feature engineering to identify major performance indicators.',
      'Evaluated model performance using classification metrics (Precision, Recall, F1-score).'
    ]
  },
  {
    role: 'Full Stack Web Developer Intern',
    company: 'Saredify Web Plus Academy Pvt. Ltd.',
    duration: '2 Months',
    type: 'Internship',
    project: 'Akshaya Food Restaurant Website',
    responsibilities: [
      'Developed responsive User and Admin dashboards using the MERN Stack.',
      'Implemented CRUD operations for database-backed food menu item management.',
      'Built interactive online food ordering features including shopping cart management.',
      'Programmed backend functionality, database schemas, and API routers.'
    ]
  },
  {
    role: 'Machine Learning Intern',
    company: 'Inspire Technologies Pvt. Ltd.',
    duration: '2 Months',
    type: 'Internship',
    project: 'Diabetes Prediction System',
    responsibilities: [
      'Developed a predictive machine learning model achieving 87% accuracy.',
      'Conducted data preprocessing, handling missing values, scaling, and formatting.',
      'Performed feature engineering and selection to improve classification rates.',
      'Evaluated model classification performance on target testing datasets.'
    ]
  }
];

function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const timelineItemLeft = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const timelineItemRight = {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section id="experience" className="py-20 scroll-mt-20">
      
      {/* Section Title */}
      <div className="text-center mb-20">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Professional <span className="bg-gradient-to-r from-primary-light to-secondary bg-clip-text text-transparent">Journey</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4">
        
        {/* Center Timeline Line */}
        <div className="absolute left-8 md:left-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent opacity-30 transform -translate-x-1/2" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-12"
        >
          {experiences.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            
            return (
              <div
                key={idx}
                className={`flex flex-col md:flex-row items-stretch ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot/Icon */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-10 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-[#090D16] border-2 border-secondary flex items-center justify-center shadow-lg shadow-cyan-500/20">
                    <FiBriefcase className="w-5 h-5 text-secondary" />
                  </div>
                </div>

                {/* Card Container */}
                <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isEven ? 'md:pr-12' : 'md:pl-12'}`}>
                  <motion.div
                    variants={isEven ? timelineItemLeft : timelineItemRight}
                    className="p-6 rounded-2xl glass-card hover:border-secondary-light/40 hover:-translate-y-1.5 transition-all duration-300 relative group"
                  >
                    {/* Header info */}
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                      <div>
                        <span className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 py-1 px-3 rounded-full font-bold uppercase tracking-wider">
                          {exp.type}
                        </span>
                        <h3 className="text-lg font-bold text-slate-100 mt-2 tracking-tight group-hover:text-secondary-light transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-sm text-slate-300 font-semibold mt-0.5">{exp.company}</p>
                      </div>
                      
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                        <FiCalendar className="w-3.5 h-3.5" />
                        <span>{exp.duration}</span>
                      </div>
                    </div>

                    {/* Project info if any */}
                    {exp.project && (
                      <div className="mb-4 p-3 bg-slate-950/40 rounded-xl border border-slate-800/80 flex items-center gap-2">
                        <FiCodesandbox className="w-4 h-4 text-cyan-400" />
                        <span className="text-xs text-slate-300">
                          <strong className="text-slate-100">Project:</strong> {exp.project}
                        </span>
                      </div>
                    )}

                    {/* Responsibilities list */}
                    <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2">
                          <FiTarget className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>

                  </motion.div>
                </div>
                
                {/* Empty spacer for grid alignment */}
                <div className="hidden md:block w-1/2" />
              </div>
            );
          })}
        </motion.div>
      </div>

    </section>
  );
}

export default Experience;
