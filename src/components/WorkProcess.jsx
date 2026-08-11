'use client';

import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    step: "01",
    title: "Strategy & Audit",
    desc: "We analyze your current digital footprint, target audience, and competitors to build a custom growth roadmap."
  },
  {
    step: "02",
    title: "Execution & Setup",
    desc: "Our certified experts deploy high-converting ad campaigns, optimized landing pages, or technical SEO frameworks."
  },
  {
    step: "03",
    title: "Scale & Dominate",
    desc: "We continuously monitor, A/B test, and scale your campaigns to maximize ROI and drive predictable orders."
  }
];

const WorkProcess = () => {
  return (
    <section className="py-24 bg-white dark:bg-black transition-colors duration-300 w-full relative">
      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-blue-600 dark:text-blue-400 font-semibold text-xs uppercase tracking-widest bg-blue-50 dark:bg-gray-900 px-4 py-1.5 rounded-full border border-blue-100 dark:border-gray-800">
            How We Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Our Proven 3-Step Growth Process
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            A transparent and seamless workflow designed to deliver maximum results with zero friction.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-gray-50 dark:bg-gray-950 p-8 rounded-3xl border border-gray-100 dark:border-gray-900 hover:border-blue-500/40 dark:hover:border-blue-500/40 transition-all duration-300 group shadow-sm hover:shadow-xl relative flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-extrabold text-blue-600 dark:text-blue-400 font-mono opacity-80 group-hover:opacity-100 transition-opacity">
                    {item.step}
                  </span>
                  <div className="w-3 h-3 rounded-full bg-blue-600/20 dark:bg-blue-400/20 group-hover:bg-blue-600 dark:group-hover:bg-blue-400 transition-colors" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-gray-200/60 dark:border-gray-900 flex items-center justify-between text-xs font-semibold text-gray-400">
                <span>Phase {item.step} of 03</span>
                <span className="text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">Verified Step</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WorkProcess;