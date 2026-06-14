import React from 'react';
import { FaGithub, FaLinkedin, FaCode } from 'react-icons/fa';

function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
      const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative border-t border-slate-900 bg-slate-950/80 py-12 z-10">
      
      {/* Decorative divider gradient */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Name and Tagline */}
        <div className="text-center md:text-left space-y-2">
          <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-light to-secondary-light">
            Bhavya Sree Jallolla
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 font-light">
            Turning ideas into intelligent digital solutions.
          </p>
        </div>

        {/* Navigation links & Socials */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-6 text-xs text-slate-400 font-medium">
            <a href="#about" onClick={(e) => handleScrollToSection(e, '#about')} className="hover:text-white transition">About</a>
            <a href="#skills" onClick={(e) => handleScrollToSection(e, '#skills')} className="hover:text-white transition">Skills</a>
            <a href="#projects" onClick={(e) => handleScrollToSection(e, '#projects')} className="hover:text-white transition">Projects</a>
            <a href="#contact" onClick={(e) => handleScrollToSection(e, '#contact')} className="hover:text-white transition">Contact</a>
          </div>

          <div className="flex gap-4 items-center">
            <a
              href="https://github.com/BhavyaSreeJallolla"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white p-2 bg-slate-900 border border-slate-800 hover:border-indigo-500/30 rounded-lg text-sm transition"
              title="GitHub"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href="www.linkedin.com/in/bhavya-sree-jallolla-b138162ba"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white p-2 bg-slate-900 border border-slate-800 hover:border-indigo-500/30 rounded-lg text-sm transition"
              title="LinkedIn"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
            <a
              href="https://leetcode.com/u/Bhavya_Sree_Jallolla/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white p-2 bg-slate-900 border border-slate-800 hover:border-indigo-500/30 rounded-lg text-sm transition"
              title="LeetCode"
            >
              <FaCode className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex flex-col items-center md:items-end gap-2">
          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-xl transition-all shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/30 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            Download Resume
          </a>
          <p className="text-[10px] text-slate-500 font-medium">
            &copy; {currentYear} Bhavya Sree Jallolla. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
