import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiLoader, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null); // { type: 'success' | 'error', message: '' }

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else {
      const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
      if (!emailRegex.test(formData.email)) {
        tempErrors.email = 'Please enter a valid email address';
      }
    }
    
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Message content is required';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear validation error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const showToastNotification = (type, message) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      // Connect to Express backend on port 5004 (which we set up)
      const response = await fetch('https://portfolio-backend-d71o.onrender.com/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        showToastNotification('success', data.message || 'Message sent successfully!');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        showToastNotification('error', data.message || 'Failed to send message.');
      }
    } catch (err) {
      console.error(err);
      // Fallback message for development offline mode
      showToastNotification(
        'error',
        'Could not connect to the backend server. Please make sure the backend is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 scroll-mt-20 relative">
      
      {/* Toast Notification */}
      <div className="fixed top-24 right-6 z-[9999] max-w-sm space-y-2 pointer-events-none">
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            className={`p-4 rounded-xl shadow-lg border backdrop-blur-md flex items-start gap-3 pointer-events-auto ${
              toast.type === 'success'
                ? 'bg-emerald-950/80 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-950/80 border-rose-500/30 text-rose-300'
            }`}
          >
            {toast.type === 'success' ? (
              <FiCheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            ) : (
              <FiAlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            )}
            <div>
              <h4 className="font-bold text-sm text-white">
                {toast.type === 'success' ? 'Success' : 'Error'}
              </h4>
              <p className="text-xs mt-1 leading-relaxed opacity-90">{toast.message}</p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Title */}
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Let's Build Something <span className="bg-gradient-to-r from-primary-light to-secondary bg-clip-text text-transparent">Amazing</span> Together
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
        
        {/* Contact info cards (Left column) */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
          <div className="space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-105">Get in touch</h3>
            <p className="text-slate-400 font-light leading-relaxed text-sm sm:text-base">
              Have a project, job posting, or internship in mind? Feel free to contact me using the form, or reach out directly via email or phone. I look forward to connecting!
            </p>
          </div>

          <div className="space-y-4 pt-6">
            {/* Email card */}
            <div className="p-4 rounded-xl glass-card flex gap-4 hover:border-primary-light/30 transition duration-300">
              <div className="p-3 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-800">
                <FiMail className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email</h4>
                <a href="mailto:bhavyasreejallolla967@gmail.com" className="block text-sm font-semibold text-slate-200 hover:text-indigo-400 transition-colors">
                  bhavyasreejallolla967@gmail.com
                </a>
                <a href="mailto:2369A3131@mits.ac.in" className="block text-xs font-medium text-slate-400 hover:text-indigo-400 transition-colors">
                  2369A3131@mits.ac.in
                </a>
              </div>
            </div>

            {/* Phone card */}
            <div className="p-4 rounded-xl glass-card flex gap-4 hover:border-cyan-500/30 transition duration-300">
              <div className="p-3 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-800">
                <FiPhone className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Phone</h4>
                <a href="tel:+919347688967" className="block text-sm font-semibold text-slate-200 hover:text-cyan-400 transition-colors">
                  +91 9347688967
                </a>
                <a href="tel:+9191608181339" className="block text-xs font-medium text-slate-400 hover:text-cyan-400 transition-colors">
                  +91 91608181339
                </a>
              </div>
            </div>

            {/* Location card */}
            <div className="p-4 rounded-xl glass-card flex gap-4 hover:border-purple-500/30 transition duration-300">
              <div className="p-3 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-800">
                <FiMapPin className="w-5 h-5 text-purple-400" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Location</h4>
                <p className="text-sm font-semibold text-slate-200">
                  Punganuru, Andhra Pradesh, India
                </p>
              </div>
            </div>
          </div>
          
          <div className="h-2" />
        </div>

        {/* Contact Form (Right column) */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-10 rounded-2xl glass-card space-y-6 relative overflow-hidden"
          >
            {/* Ambient visual overlay */}
            <div className="absolute right-[-10%] top-[-10%] w-[30%] h-[30%] bg-indigo-500/5 rounded-full filter blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label htmlFor="name" className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={`w-full bg-slate-900/60 border ${
                    errors.name ? 'border-rose-500' : 'border-slate-800'
                  } focus:border-indigo-500 focus:glow-primary rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-all`}
                />
                {errors.name && <p className="text-xs text-rose-400 font-semibold">{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className={`w-full bg-slate-900/60 border ${
                    errors.email ? 'border-rose-500' : 'border-slate-800'
                  } focus:border-indigo-500 focus:glow-primary rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-all`}
                />
                {errors.email && <p className="text-xs text-rose-400 font-semibold">{errors.email}</p>}
              </div>
            </div>

            {/* Subject */}
            <div className="space-y-2">
              <label htmlFor="subject" className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Job opportunity / Project inquiry"
                className={`w-full bg-slate-900/60 border ${
                  errors.subject ? 'border-rose-500' : 'border-slate-800'
                } focus:border-indigo-500 focus:glow-primary rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-all`}
              />
              {errors.subject && <p className="text-xs text-rose-400 font-semibold">{errors.subject}</p>}
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label htmlFor="message" className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                placeholder="Write your message here..."
                className={`w-full bg-slate-900/60 border ${
                  errors.message ? 'border-rose-500' : 'border-slate-800'
                } focus:border-indigo-500 focus:glow-primary rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-all`}
              />
              {errors.message && <p className="text-xs text-rose-400 font-semibold">{errors.message}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-primary to-accent text-white py-3.5 px-6 rounded-xl font-semibold shadow-lg hover:shadow-primary/30 transition duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <FiLoader className="w-5 h-5 animate-spin" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <FiSend className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;
