import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiCode, FiMic, FiPenTool, FiCpu, FiCheckCircle } from 'react-icons/fi';
import { FaUsers, FaCompass, FaHeart, FaComments, FaLightbulb, FaGraduationCap } from 'react-icons/fa';

const highlights = [
  'MERN Stack Developer',
  'Machine Learning Enthusiast',
  'Cloud Computing Learner',
  'Problem Solver',
  'Team Collaborator'
];

const softSkills = [
  { name: 'Team Collaboration', icon: <FaUsers className="text-indigo-400 w-5 h-5" />, desc: 'Synergizing strengths to achieve project goals' },
  { name: 'Adaptability', icon: <FaCompass className="text-cyan-400 w-5 h-5" />, desc: 'Eagerly learning and pivoting in dynamic environments' },
  { name: 'Empathy', icon: <FaHeart className="text-purple-400 w-5 h-5" />, desc: 'Understanding user needs and team dynamics' },
  { name: 'Communication', icon: <FaComments className="text-indigo-400 w-5 h-5" />, desc: 'Articulating ideas clearly and constructively' },
  { name: 'Problem Solving', icon: <FaLightbulb className="text-cyan-400 w-5 h-5" />, desc: 'Tackling complex coding and systemic issues' },
  { name: 'Continuous Learning', icon: <FaGraduationCap className="text-purple-400 w-5 h-5" />, desc: 'Consistently updating technical and personal skills' }
];

const interests = [
  { name: 'Reading', icon: <FiBookOpen className="w-5 h-5 text-indigo-400" /> },
  { name: 'Exploring Coding Projects', icon: <FiCode className="w-5 h-5 text-cyan-400" /> },
  { name: 'Speaking', icon: <FiMic className="w-5 h-5 text-purple-400" /> },
  { name: 'Writing', icon: <FiPenTool className="w-5 h-5 text-indigo-400" /> },
  { name: 'Learning New Technologies', icon: <FiCpu className="w-5 h-5 text-cyan-400" /> }
];

function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="py-20 scroll-mt-20">
      
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          About <span className="bg-gradient-to-r from-primary-light to-secondary bg-clip-text text-transparent">Me</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12"
      >
        
        {/* Left Column - Text Story & Highlights */}
        <div className="lg:col-span-7 space-y-8">
          
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-2xl font-bold text-slate-250">Professional Journey</h3>
            <p className="text-slate-400 font-light leading-relaxed text-base sm:text-lg">
              I am passionate about building modern web applications and intelligent software solutions that solve real-world problems. My interests span Full Stack Development, Artificial Intelligence, Machine Learning, and Cloud Computing.
            </p>
            <p className="text-slate-400 font-light leading-relaxed text-base sm:text-lg">
              I enjoy learning emerging technologies, working on challenging projects, and continuously improving my technical and problem-solving abilities. Whether developing responsive web applications or training machine learning models, I focus on creating impactful and user-friendly solutions.
            </p>
          </motion.div>

          {/* Core Highlights */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="text-lg font-semibold text-slate-200">Key Focus Areas</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition"
                >
                  <FiCheckCircle className="text-secondary w-5 h-5 flex-shrink-0" />
                  <span className="text-sm font-medium text-slate-300">{highlight}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Interests Hobbies */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="text-lg font-semibold text-slate-200">Interests & Hobbies</h4>
            <div className="flex flex-wrap gap-3">
              {interests.map((interest, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass-card text-xs font-semibold hover:border-indigo-500/50 transition duration-300"
                >
                  {interest.icon}
                  <span className="text-slate-300">{interest.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Right Column - Soft Skills Grid */}
        <div className="lg:col-span-5 space-y-6">
          <motion.h3 variants={itemVariants} className="text-2xl font-bold text-slate-250">
            Soft Skills
          </motion.h3>

          <motion.div 
            variants={itemVariants} 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {softSkills.map((skill, index) => (
              <div
                key={index}
                className="p-4 rounded-2xl glass-card flex gap-4 hover:border-primary-light/50 transition-all group duration-300"
              >
                <div className="p-3 bg-slate-900/80 rounded-xl group-hover:scale-110 transition-transform flex-shrink-0 h-12 w-12 flex items-center justify-center">
                  {skill.icon}
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-slate-200">{skill.name}</h4>
                  <p className="text-xs text-slate-400 font-light">{skill.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

      </motion.div>
    </section>
  );
}

export default About;
