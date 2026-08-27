'use client';

import React from 'react';
import { motion } from 'framer-motion';

const WhyDifferent = () => {
  return (
    <section id="why-different" className="py-16 transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-4 mb-14"
        >
          <span className="text-blue-600 dark:text-blue-400 font-semibold text-xs uppercase tracking-wider bg-blue-50 dark:bg-gray-800 px-3 py-1 rounded-full border border-blue-100 dark:border-gray-700">
            Why Skylorix looks different
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            You can hire a designer. You can't hire alignment.
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
            Separate vendors optimize their own slice. Nobody owns the outcome. Skylorix does — one team, one system, one number: growth.
          </p>
        </motion.div>

        {/* 2-Column Comparison Grid (Card style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          
          {/* Column A: Hired in pieces */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -6, scale: 1.01 }}
            className="group space-y-4 bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:bg-white dark:hover:bg-gray-800 hover:border-red-200 dark:hover:border-red-500/30 hover:shadow-lg hover:shadow-red-100/50 dark:hover:shadow-black/30 cursor-default"
          >
            <div className="flex items-center gap-2 mb-3">
              {/* Animated Red Light */}
              <span className="relative flex w-2.5 h-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full w-2.5 h-2.5 bg-red-500"></span>
              </span>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Hired in pieces
              </h3>
            </div>

            <div className="space-y-3">
              {[
                "Every vendor optimizes their own slice",
                "No one owns the outcome, only the deliverable",
                "You become the project manager",
                "Assets pile up; results plateau"
              ].map((item, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.08 }}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-300 cursor-default"
                >
                  <motion.svg 
                    whileHover={{ rotate: 90, scale: 1.15 }}
                    transition={{ duration: 0.25 }}
                    className="w-4 h-4 text-red-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"
                  >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </motion.svg>
                  <span className="leading-tight">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Column B: Built as a system — focused / positive card */}
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="group relative space-y-4 bg-gradient-to-br from-blue-50 via-white to-emerald-50 dark:from-blue-950/40 dark:via-gray-900 dark:to-emerald-950/20 border-2 border-blue-200 dark:border-blue-500/40 rounded-2xl p-6 sm:p-8 shadow-md shadow-blue-100/60 dark:shadow-blue-900/20 transition-all duration-300 hover:border-emerald-300 dark:hover:border-emerald-400/50 hover:shadow-xl hover:shadow-emerald-200/60 dark:hover:shadow-emerald-500/10 cursor-default"
          >
            {/* Glow accent */}
            <div className="pointer-events-none absolute -top-3 -right-3 w-20 h-20 bg-emerald-400/20 dark:bg-emerald-400/10 rounded-full blur-2xl"></div>

            {/* Recommended badge */}
            <motion.span
              initial={{ opacity: 0, y: -6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="absolute -top-3 right-6 bg-blue-500 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm"
            >
              The Skylorix Way
            </motion.span>

            <div className="flex items-center gap-2 mb-3">
              {/* Animated Green Light */}
              <span className="relative flex w-2.5 h-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full w-2.5 h-2.5 bg-emerald-500"></span>
              </span>
              <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Built as a system
              </h3>
            </div>

            <div className="space-y-3">
              {[
                "Every part is built to move one number: growth",
                "One team is accountable end to end",
                "You get one point of contact",
                "The system compounds — each cycle sharpens the next"
              ].map((item, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.08 }}
                  whileHover={{ x: 4, scale: 1.01 }}
                  className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-200 font-medium cursor-default"
                >
                  <motion.svg 
                    whileHover={{ scale: 1.25 }}
                    transition={{ type: "spring", stiffness: 400, damping: 12 }}
                    className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </motion.svg>
                  <span className="leading-tight">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyDifferent;