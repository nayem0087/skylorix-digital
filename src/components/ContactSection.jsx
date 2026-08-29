'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can handle form submission logic (e.g., API call)
    setSubmitted(true);
  };

  return (
    <section className="py-24 bg-white dark:bg-black transition-colors duration-300 w-full relative overflow-hidden">
      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-blue-600 dark:text-blue-400 font-semibold text-xs uppercase tracking-widest bg-blue-50 dark:bg-gray-900 px-4 py-1.5 rounded-full border border-blue-100 dark:border-gray-800">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Tell us about the business. We'll map the system it needs.
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            No pressure, no generic proposal.
          </p>
        </div>

        {/* Contact Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Info Box */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -6, scale: 1.01 }}
            className="group lg:col-span-5 bg-gray-50 dark:bg-gray-950 p-8 sm:p-10 rounded-3xl border border-gray-100 dark:border-gray-900 space-y-8 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-blue-600/10 hover:border-blue-200 dark:hover:border-blue-900"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                Contact Information
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Say hello to our experts or drop us a line, and our strategy team will get back to you within 24 hours.
              </p>
            </div>

            <div className="space-y-6">
              <motion.div whileHover={{ x: 6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} className="flex items-start space-x-4 cursor-default">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-gray-900 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Email Us</h4>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5 transition-colors duration-300 hover:text-blue-600 dark:hover:text-blue-400">hello@skylorixdigital.com</p>
                </div>
              </motion.div>

              <motion.div whileHover={{ x: 6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} className="flex items-start space-x-4 cursor-default">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-gray-900 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Location</h4>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5 transition-colors duration-300 hover:text-blue-600 dark:hover:text-blue-400">Bangladesh — working worldwide</p>
                </div>
              </motion.div>
            </div>

            <div className="pt-6 border-t border-gray-200/60 dark:border-gray-900">
              <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Response Time: Within 24 Hours</span>
            </div>
          </motion.div>

          {/* Right Form Box */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -6, scale: 1.01 }}
            className="relative group lg:col-span-7 bg-gray-50 dark:bg-gray-950 p-8 sm:p-10 pt-12 sm:pt-14 rounded-3xl border border-gray-100 dark:border-gray-900 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-blue-600/10 hover:border-blue-200 dark:hover:border-blue-900"
          >
            {/* Contact Us Badge */}
            <motion.div
              className="absolute -top-5 left-1/2 -translate-x-1/2 z-10"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="relative inline-flex items-center px-5 py-2 rounded-full bg-blue-600 text-white text-xs font-bold uppercase tracking-widest shadow-lg shadow-blue-600/40">
                <span className="absolute inset-0 rounded-full bg-blue-500 animate-ping opacity-60"></span>
                <span className="relative">Contact Us</span>
              </span>
            </motion.div>
            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                  ✓
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Message Sent Successfully!</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                  Thank you for reaching out. Our strategy team has received your message and will get back to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-2.5 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2 group/field">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 transition-colors duration-300 group-focus-within/field:text-blue-600 dark:group-focus-within/field:text-blue-400">Name</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="Nayem Ahmmed"
                      className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl px-4 py-3.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 focus:ring-4 focus:ring-blue-600/10 hover:border-blue-300 dark:hover:border-blue-800 transition-all duration-300 focus:scale-[1.02]"
                    />
                  </div>
                  <div className="space-y-2 group/field">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 transition-colors duration-300 group-focus-within/field:text-blue-600 dark:group-focus-within/field:text-blue-400">Email</label>
                    <input 
                      type="email" 
                      required 
                      placeholder="nayem@example.com"
                      className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl px-4 py-3.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 focus:ring-4 focus:ring-blue-600/10 hover:border-blue-300 dark:hover:border-blue-800 transition-all duration-300 focus:scale-[1.02]"
                    />
                  </div>
                </div>

                <div className="space-y-2 group/field">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400 transition-colors duration-300 group-focus-within/field:text-blue-600 dark:group-focus-within/field:text-blue-400">Message</label>
                  <textarea 
                    rows="4" 
                    required 
                    placeholder="What does your business need?"
                    className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl px-4 py-3.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 focus:ring-4 focus:ring-blue-600/10 hover:border-blue-300 dark:hover:border-blue-800 transition-all duration-300 resize-none"
                  ></textarea>
                </div>

                <motion.button 
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-widest rounded-2xl transition-colors duration-300 shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40"
                >
                  Send it over
                </motion.button>
              </form>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;