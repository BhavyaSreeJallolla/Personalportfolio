import React from 'react';
import { motion } from 'framer-motion';
import { SiPython, SiReact, SiMongodb, SiNodedotjs, SiHtml5, SiJavascript, SiExpress, SiMysql, SiScikitlearn, SiGit, SiGithub, SiPostman, SiGooglecolab, SiVitest } from 'react-icons/si';
import { FaJava, FaCss3Alt } from 'react-icons/fa';

const skillCategories = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Python', level: 90, icon: <SiPython className="text-yellow-400" /> },
      { name: 'Core Java', level: 85, icon: <FaJava className="text-red-500" /> },
    ]
  },
  {
    title: 'Frontend Development',
    skills: [
      { name: 'HTML5', level: 95, icon: <SiHtml5 className="text-orange-500" /> },
      { name: 'CSS3', level: 90, icon: <FaCss3Alt className="text-blue-500" /> },
      { name: 'JavaScript', level: 88, icon: <SiJavascript className="text-yellow-300" /> },
      { name: 'React.js', level: 85, icon: <SiReact className="text-cyan-400" /> }
    ]
  },
  {
    title: 'Backend & Databases',
    skills: [
      { name: 'Node.js', level: 82, icon: <SiNodedotjs className="text-green-500" /> },
      { name: 'Express.js', level: 80, icon: <SiExpress className="text-slate-300" /> },
      { name: 'MySQL', level: 85, icon: <SiMysql className="text-blue-400" /> },
      { name: 'MongoDB', level: 83, icon: <SiMongodb className="text-green-500" /> }
    ]
  },
  {
    title: 'Machine Learning',
    skills: [
      { name: 'NumPy', level: 88, icon: <span className="text-blue-400 font-bold text-xs font-mono">NP</span> },
      { name: 'Pandas', level: 87, icon: <span className="text-purple-400 font-bold text-xs font-mono">PD</span> },
      { name: 'Scikit-Learn', level: 85, icon: <SiScikitlearn className="text-orange-400" /> }
    ]
  },
  {
    title: 'Tools & Workflows',
    skills: [
      { name: 'Git & GitHub', level: 90, icon: <SiGithub className="text-white" /> },
      { name: 'VS Code', level: 95, icon: <span className="text-indigo-400 font-semibold text-xs">VS</span> },
      { name: 'Postman', level: 85, icon: <SiPostman className="text-orange-500" /> },
      { name: 'Google Colab', level: 90, icon: <SiGooglecolab className="text-yellow-500" /> }
    ]
  }
];

function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <section id="skills" className="py-20 scroll-mt-20">
      
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Technical <span className="bg-gradient-to-r from-primary-light to-secondary bg-clip-text text-transparent">Skills</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            variants={cardVariants}
            className="p-6 rounded-2xl glass-card flex flex-col justify-between hover:border-secondary-light/40 hover:-translate-y-1 transition-all duration-300"
          >
            <div>
              <h3 className="text-lg font-bold text-slate-100 mb-6 pb-2 border-b border-slate-800/80">
                {category.title}
              </h3>
              
              <div className="space-y-5">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-lg w-6 h-6 flex items-center justify-center">
                          {skill.icon}
                        </span>
                        <span className="font-semibold text-slate-300">{skill.name}</span>
                      </div>
                      <span className="font-bold text-indigo-400">{skill.level}%</span>
                    </div>

                    {/* Animated Progress Bar */}
                    <div className="h-2 bg-slate-900 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Design accents */}
            <div className="h-1 w-12 bg-gradient-to-r from-primary to-secondary mt-6 rounded-full opacity-60" />
          </motion.div>
        ))}

        {/* Framework Spotlight Box */}
        <motion.div
          variants={cardVariants}
          className="p-6 rounded-2xl glass-card flex flex-col justify-between bg-gradient-to-br from-indigo-950/20 to-cyan-950/20 border-indigo-500/20 md:col-span-2 lg:col-span-1"
        >
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Core Framework Focus</h3>
            <div className="p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20 mb-4 flex items-center justify-between">
              <span className="font-extrabold tracking-wide text-indigo-400">MERN STACK</span>
              <div className="flex gap-2">
                <SiMongodb className="w-5 h-5 text-green-500" />
                <SiExpress className="w-5 h-5 text-slate-350" />
                <SiReact className="w-5 h-5 text-cyan-400" />
                <SiNodedotjs className="w-5 h-5 text-green-500" />
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Specialize in developing single-page web applications from databases schemas (MongoDB) to custom APIs (Express, Node.js) and intuitive visual frontends (React, Tailwind CSS).
            </p>
          </div>
          <div className="flex justify-between items-center mt-6">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Expertise Level</span>
            <span className="text-xs bg-indigo-500/20 text-indigo-400 py-1 px-2.5 rounded-full font-bold">Advanced</span>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}

export default Skills;
