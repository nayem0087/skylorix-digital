'use client';

import React from 'react';
import { motion } from 'framer-motion';

const ProcessSection = () => {
  const steps = [
    {
      number: "01",
      title: "Strategy",
      heading: "Diagnose before we build",
      body: "Market research, audience positioning, and funnel mapping come first to eliminate guesswork.",
      extra: "Deliverables: Competitor Audit & Funnel Blueprint"
    },
    {
      number: "02",
      title: "Execution",
      heading: "Build it as one system",
      body: "Everything is built together on one unified brief — creatives, tracking, and ads working in absolute sync.",
      extra: "Deliverables: Omnichannel Assets & CAPI Setup"
    },
    {
      number: "03",
      title: "Growth",
      heading: "Let results talk back",
      body: "Real-time performance data feeds directly back into strategy, compounding results cycle after cycle.",
      extra: "Deliverables: A/B Testing & Weekly Optimization"
    },
  ];

  return (
    <section id="process" className="py-20 bg-transparent overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto space-y-3 mb-16"
        >
          <span className="text-blue-600 dark:text-blue-400 font-semibold text-xs uppercase tracking-wider bg-blue-50 dark:bg-gray-800 px-3.5 py-1.5 rounded-full border border-blue-100 dark:border-gray-700 shadow-sm">
            How we work
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Strategy &rarr; Execution &rarr; Growth
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed font-medium">
            Our streamlined 3-step execution framework built to transition your business from foundation to predictable scale.
          </p>
        </motion.div>

        {/* 3-Step Row Grid with Professional Interactive Hover */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ 
                y: -8, 
                transition: { duration: 0.3, ease: "easeOut" } 
              }}
              className="bg-white dark:bg-gray-800/60 rounded-2xl p-7 border border-gray-100 dark:border-gray-800/80 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 hover:border-blue-500/30 dark:hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Subtle top glowing gradient line on hover */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div>
                {/* Step Label & Number Both Styled as Badges with Micro Hover Interaction */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-gray-900 text-blue-600 dark:text-blue-400 font-mono tracking-wide border border-blue-100 dark:border-gray-800 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    {step.number} / {step.title}
                  </span>
                  <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-300 font-mono tracking-wider border border-gray-200 dark:border-gray-800 group-hover:border-blue-500/40 group-hover:text-blue-500 transition-colors duration-300">
                    {step.number}
                  </span>
                </div>

                {/* Step Heading */}
                <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2.5 leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                  {step.heading}
                </h3>

                {/* Step Body */}
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                  {step.body}
                </p>
              </div>

              {/* Extra Info / Deliverable line with slide-in icon effect */}
              <div className="pt-4 border-t border-gray-100 dark:border-gray-700/60 flex items-center gap-2 text-[11px] font-medium text-blue-600 dark:text-blue-400">
                <svg className="w-3.5 h-3.5 shrink-0 transform group-hover:scale-110 group-hover:translate-x-0.5 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{step.extra}</span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProcessSection;