import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { FiCpu, FiLayout, FiDatabase } from 'react-icons/fi';

const projects = [
  {
    title: 'Campfire Food Restaurant Website',
    category: 'web',
    tech: ['HTML', 'CSS', 'JavaScript'],
    desc: 'Collaborated in a team to build the interactive frontend of a campfire-themed restaurant. Optimized layouts for tablets, mobile devices, and desktops with animations.',
    features: ['Responsive Design', 'Mobile Compatibility', 'Modern UI', 'Team Collaboration'],
    visual: 'linear-gradient(135deg, #4F46E5 0%, #312E81 100%)',
    icon: <FiLayout className="w-8 h-8 text-cyan-300" />
  },
  {
    title: 'IPL Match Prediction System',
    category: 'ml',
    tech: ['Python', 'Pandas', 'NumPy', 'Machine Learning'],
    desc: 'A machine learning system analyzing over 10,000 match records. Predicts the winning team using historical datasets, pitch conditions, and player status.',
    features: ['Match Outcome Prediction', 'Historical Data Analysis', 'Feature Engineering', 'Accuracy Visualization'],
    visual: 'linear-gradient(135deg, #06B6D4 0%, #083344 100%)',
    icon: <FiCpu className="w-8 h-8 text-purple-300" />
  },
  {
    title: 'Diabetes Prediction System',
    category: 'ml',
    tech: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy'],
    desc: 'An intelligent classifier predicting diabetes health risks with 87% test accuracy. Features data cleanup, outlier removal, and correlation analysis.',
    features: ['Diabetes Risk Classification', 'Data Analytics', 'Model Evaluation', 'User-Friendly Interface'],
    visual: 'linear-gradient(135deg, #8B5CF6 0%, #3B0764 100%)',
    icon: <FiDatabase className="w-8 h-8 text-indigo-300" />
  }
];

function Projects() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 scroll-mt-20">
      
      {/* Section Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Featured <span className="bg-gradient-to-r from-primary-light to-secondary bg-clip-text text-transparent">Projects</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center items-center gap-3 mb-16 flex-wrap">
        {[
          { id: 'all', label: 'All Projects' },
          { id: 'web', label: 'Web Development' },
          { id: 'ml', label: 'ML / AI' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 cursor-pointer ${
              filter === tab.id
                ? 'bg-gradient-to-r from-primary to-accent text-white shadow-md shadow-primary/20 scale-105'
                : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={project.title}
              className="rounded-2xl glass-card overflow-hidden hover:border-secondary-light/40 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
            >
              
              {/* Visual Cover Header */}
              <div
                style={{ background: project.visual }}
                className="h-44 relative flex items-center justify-center p-6"
              >
                {/* Decorative particles */}
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-4 right-4 text-xs font-bold bg-white/10 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-full text-white capitalize">
                  {project.category === 'web' ? 'Web Dev' : 'ML / AI'}
                </div>

                <div className="relative z-10 flex flex-col items-center gap-2">
                  <div className="p-4 bg-black/30 rounded-2xl backdrop-blur-md border border-white/10">
                    {project.icon}
                  </div>
                </div>
              </div>

              {/* Info Body */}
              <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-slate-100 group-hover:text-secondary-light transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                    {project.desc}
                  </p>

                  {/* Bullet features */}
                  <div className="space-y-1 pt-1">
                    {project.features.slice(0, 3).map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-1.5 text-xs text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech tags and action buttons */}
                <div className="space-y-4 pt-4 border-t border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] bg-slate-900 text-slate-400 py-1 px-2.5 rounded font-semibold border border-slate-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 justify-end">
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-slate-900/80 hover:bg-indigo-600/20 text-slate-400 hover:text-white border border-slate-800 hover:border-indigo-500/30 rounded-lg text-sm font-medium transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <FaGithub className="w-4 h-4" />
                      <span>Code</span>
                    </a>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="p-2.5 bg-gradient-to-r from-primary to-accent text-white rounded-lg text-sm font-medium hover:opacity-90 transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <FaExternalLinkAlt className="w-3.5 h-3.5" />
                      <span>Demo</span>
                    </a>
                  </div>
                </div>

              </div>

            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

    </section>
  );
}

export default Projects;
