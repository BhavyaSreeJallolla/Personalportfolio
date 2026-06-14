import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiShield, FiSliders } from 'react-icons/fi';
import { FaAws } from 'react-icons/fa';

const certifications = [
  {
    name: 'Full Stack Web Developer Certification',
    issuer: 'Saredify Web Plus Academy Pvt. Ltd.',
    date: '2025',
    icon: <FiCheckCircle className="w-8 h-8 text-cyan-400" />,
    gradient: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(9, 13, 22, 0) 100%)',
    border: 'border-cyan-500/20'
  },
  {
    name: 'AWS Trainee Graduate Badge',
    issuer: 'Amazon Web Services (AWS)',
    date: '2025',
    icon: <FaAws className="w-8 h-8 text-orange-400" />,
    gradient: 'linear-gradient(135deg, rgba(249, 115, 22, 0.1) 0%, rgba(9, 13, 22, 0) 100%)',
    border: 'border-orange-500/20'
  },
  {
    name: 'Pragati: Path to Future Cohort 6',
    issuer: 'Infosys Springboard',
    date: '2025',
    icon: <FiShield className="w-8 h-8 text-indigo-400" />,
    gradient: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(9, 13, 22, 0) 100%)',
    border: 'border-indigo-500/20'
  }
];

function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
  };

  return (
    <section id="certifications" className="py-16 scroll-mt-20">
      
      {/* Title */}
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Professional <span className="bg-gradient-to-r from-primary-light to-secondary bg-clip-text text-transparent">Certifications</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
      >
        {certifications.map((cert, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            style={{ backgroundImage: cert.gradient }}
            className={`p-6 rounded-2xl glass-card border ${cert.border} hover:-translate-y-1 transition duration-300 flex flex-col justify-between`}
          >
            <div className="space-y-4">
              <div className="p-3 bg-slate-900/80 rounded-xl w-14 h-14 flex items-center justify-center border border-slate-800">
                {cert.icon}
              </div>
              <div>
                <h3 className="font-bold text-slate-105 text-base sm:text-lg leading-snug">
                  {cert.name}
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-1">{cert.issuer}</p>
              </div>
            </div>
            
            <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-800/60">
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Verified</span>
              <span className="text-xs text-indigo-400 font-semibold">{cert.date}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
}

export default Certifications;
