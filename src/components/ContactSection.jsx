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
            Let's Scale Your Brand Together
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Ready to dominate your market? Fill out the form below or drop us a line, and our strategy team will get back to you within 24 hours.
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
            className="lg:col-span-5 bg-gray-50 dark:bg-gray-950 p-8 sm:p-10 rounded-3xl border border-gray-100 dark:border-gray-900 space-y-8 shadow-sm"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Contact Information
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Say hello to our experts or visit our digital hub for tailored growth consultation.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-gray-900 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Email Us</h4>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5">contact@skylorixdigital.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-gray-900 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Call Us</h4>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5">+880 123 456 789</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-gray-900 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 shadow-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Location</h4>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5">Dhaka, Bangladesh</p>
                </div>
              </div>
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
            className="lg:col-span-7 bg-gray-50 dark:bg-gray-950 p-8 sm:p-10 rounded-3xl border border-gray-100 dark:border-gray-900 shadow-sm"
          >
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
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">Your Name</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="Nayem Ahmmed"
                      className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl px-4 py-3.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">Your Email</label>
                    <input 
                      type="email" 
                      required 
                      placeholder="nayem@example.com"
                      className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl px-4 py-3.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">Project Type / Service</label>
                  <select 
                    className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl px-4 py-3.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 transition-colors"
                  >
                    <option>Meta Ads & Paid Growth</option>
                    <option>Next.js Web Development</option>
                    <option>Technical SEO & Optimization</option>
                    <option>Full-Scale Digital Strategy</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">Your Message</label>
                  <textarea 
                    rows="4" 
                    required 
                    placeholder="Tell us about your project goals and objectives..."
                    className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl px-4 py-3.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 transition-colors resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-widest rounded-2xl transition-all duration-300 shadow-lg shadow-blue-600/20"
                >
                  Send Message &rarr;
                </button>
              </form>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;