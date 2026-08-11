'use client';

import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    title: "Data-First Precision",
    desc: "We operate on pure analytics. Every campaign, tweak, or pixel we deploy is backed by rigorous data testing to ensure we hit your revenue targets, not just vanity metrics.",
    highlight: "ROI Focused"
  },
  {
    title: "Next-Gen Infrastructure",
    desc: "We leverage cutting-edge tech stacks like Next.js and AI-integrated funnels to build digital experiences that load faster and convert 3x higher than standard industry templates.",
    highlight: "Speed Optimized"
  },
  {
    title: "Elite Growth Partner",
    desc: "We function as an extension of your internal team. You don't just get a service provider; you get dedicated strategists deeply invested in scaling your long-term valuation.",
    highlight: "Dedicated Experts"
  },
  {
    title: "Market Domination Strategy",
    desc: "We map your competitive landscape to find untapped opportunities. Our focus is to position your brand as the undisputed leader in your niche, making you the obvious choice.",
    highlight: "Authority Driven"
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-white dark:bg-black transition-colors duration-300 w-full relative">
      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-xl">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Why Global Brands Choose <span className="text-blue-600 dark:text-blue-400">Skylorix</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              We engineer growth engines that turn digital presence into a measurable competitive advantage.
            </p>
          </div>
          <div className="hidden md:block text-blue-600 dark:text-blue-400 font-bold text-6xl opacity-10">02.</div>
        </div>

        {/* Unique Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200 dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-800">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-950 p-10 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors duration-500 group relative"
            >
              <div className="absolute top-10 right-10 text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 4.5l15 15m0 0V8.25m0 11.25H8.25" />
                </svg>
              </div>
              
              <span className="inline-block px-3 py-1 mb-6 text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-gray-800 rounded-full">
                {item.highlight}
              </span>
              
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {item.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-sm">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;