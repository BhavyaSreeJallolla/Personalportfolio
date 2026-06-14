import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaCode } from 'react-icons/fa';
import { SiPython, SiReact, SiMongodb, SiNodedotjs, SiPostman } from 'react-icons/si';

const roles = [
  'Full Stack Developer',
  'AI Enthusiast',
  'MERN Stack Developer',
  'Future AI Engineer'
];

function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  // Typing effect hook
  useEffect(() => {
    let timer;
    const activeRole = roles[currentRoleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText((prev) => prev.slice(0, -1));
        setTypingSpeed(50);
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText((prev) => activeRole.slice(0, prev.length + 1));
        setTypingSpeed(100);
      }, typingSpeed);
    }

    if (!isDeleting && currentText === activeRole) {
      timer = setTimeout(() => setIsDeleting(true), 2000); // Wait 2s before delete
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      setTypingSpeed(150);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, typingSpeed]);

  const handleScrollToSection = (id) => {
    const target = document.querySelector(id);
    if (target) {
      const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen pt-28 flex flex-col justify-center relative overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Info Column */}
        <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left z-10">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-semibold"
          >
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
            </span>
            Available for Internships & Full-time Roles
          </motion.div>

          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-4xl sm:text-6xl font-extrabold tracking-tight"
            >
              Hi, I'm{' '}
              <span className="block mt-2 bg-gradient-to-r from-primary-light via-secondary to-accent-light bg-clip-text text-transparent">
                Bhavya Sree Jallolla
              </span>
            </motion.h1>

            {/* Role Typing Animation */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-2xl sm:text-3xl font-bold text-slate-300 flex items-center min-h-[40px]"
            >
              <span>A&nbsp;</span>
              <span className="text-secondary dark:text-cyan-400 border-r-2 border-secondary animate-pulse-slow">
                {currentText}
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-slate-400 max-w-xl text-base sm:text-lg font-light leading-relaxed"
          >
            Building modern web experiences and intelligent solutions through Full Stack Development and Artificial Intelligence. Passionate about creating scalable web applications, exploring machine learning, and solving real-world problems through technology.
          </motion.p>

          {/* Social Icons inside Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex items-center gap-6"
          >
            <a
              href="https://github.com/BhavyaSreeJallolla"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-slate-900/60 hover:bg-indigo-600/30 text-slate-400 hover:text-slate-100 rounded-xl border border-slate-800 transition-all hover:scale-115 cursor-pointer"
              title="GitHub Profile"
            >
              <FaGithub className="w-5 h-5" />
            </a>
            <a
              href="www.linkedin.com/in/bhavya-sree-jallolla-b138162ba"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-slate-900/60 hover:bg-indigo-600/30 text-slate-400 hover:text-slate-100 rounded-xl border border-slate-800 transition-all hover:scale-115 cursor-pointer"
              title="LinkedIn Profile"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a
              href="https://leetcode.com/u/Bhavya_Sree_Jallolla/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-slate-900/60 hover:bg-indigo-600/30 text-slate-400 hover:text-slate-100 rounded-xl border border-slate-800 transition-all hover:scale-115 cursor-pointer"
              title="LeetCode Profile"
            >
              <FaCode className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Call-to-action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <button
              onClick={() => handleScrollToSection('#projects')}
              className="px-6 py-3.5 bg-gradient-to-r from-primary to-accent hover:glow-primary text-white font-medium rounded-xl shadow-lg hover:shadow-primary/30 transition-all hover:-translate-y-1 cursor-pointer"
            >
              View Projects
            </button>
            
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-slate-900/80 hover:bg-slate-850 text-slate-100 font-medium rounded-xl border border-slate-800 hover:border-slate-700 transition-all hover:-translate-y-1 flex items-center gap-2 cursor-pointer shadow-md"
            >
              <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              View Resume
            </a>

            <button
              onClick={() => handleScrollToSection('#contact')}
              className="px-6 py-3.5 bg-transparent hover:bg-slate-900/40 text-slate-350 hover:text-slate-100 border border-slate-800 hover:border-slate-700 font-medium rounded-xl transition-all hover:-translate-y-1 cursor-pointer"
            >
              Contact Me
            </button>
          </motion.div>

        </div>

        {/* Right Graphic/Photo Column */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          
          {/* Ambient Lighting Behind Photo */}
          <div className="absolute w-[300px] h-[300px] bg-primary/20 rounded-full filter blur-[80px]" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] rounded-2xl overflow-hidden glass-card p-3"
          >
            {/* Displaying User Profile Photo */}
            <div className="w-full h-full rounded-xl overflow-hidden border border-slate-800">
              <img
                src="/profile.jpg"
                alt="Bhavya Sree Jallolla"
                className="w-full h-full object-cover object-top filter hover:scale-105 transition-all duration-700"
                onError={(e) => {
                  // Fallback if image fails to load
                  e.target.src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600';
                }}
              />
            </div>
            
            {/* Modern decorative overlay */}
            <div className="absolute inset-0 border-2 border-indigo-500/20 rounded-2xl pointer-events-none m-3 animate-pulse-slow" />
          </motion.div>

          {/* Floating tech badges */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-10 left-6 sm:-left-4 p-3 rounded-2xl glass-card flex items-center gap-2"
          >
            <SiReact className="w-6 h-6 text-cyan-400 animate-spin-slow" />
            <span className="text-xs font-semibold text-white">React</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-6 right-6 sm:-right-4 p-3 rounded-2xl glass-card flex items-center gap-2"
          >
            <SiPython className="w-6 h-6 text-yellow-400" />
            <span className="text-xs font-semibold text-white">Python</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute bottom-16 left-6 p-3 rounded-2xl glass-card flex items-center gap-2"
          >
            <SiMongodb className="w-6 h-6 text-green-500" />
            <span className="text-xs font-semibold text-white">MongoDB</span>
          </motion.div>

        </div>

      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-slate-500 tracking-widest uppercase font-semibold">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-slate-700 rounded-full p-1 flex justify-center"
        >
          <div className="w-1.5 h-3 bg-secondary rounded-full" />
        </motion.div>
      </div>

    </section>
  );
}

export default Hero;
