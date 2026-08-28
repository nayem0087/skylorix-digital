'use client';

import React from 'react';
import { motion } from 'framer-motion';

const ServicesPillarsSection = () => {
  const pillars = [
    {
      number: "01",
      title: "Strategy & Intelligence",
      description: "Market research, funnel strategy, brand positioning, and audience segmentation.",
      badge: "Foundation",
      features: ["Competitor Deep-Dive", "Funnel Architecture"]
    },
    {
      number: "02",
      title: "Creative & Content",
      description: "High-converting content creation, professional video editing, and graphic design.",
      badge: "Visuals",
      features: ["Ad Creatives", "Short-Form Reels"]
    },
    {
      number: "03",
      title: "Growth & Performance",
      description: "Data-driven Meta Ads, Google Ads scaling, and aggressive performance marketing.",
      badge: "Scale",
      features: ["Omnichannel ROAS", "Media Buying"]
    },
    {
      number: "04",
      title: "Digital Presence",
      description: "Custom website design & development, UI/UX optimization, and conversion tracking.",
      badge: "Ecosystem",
      features: ["Next.js & UI", "CAPI & Analytics"]
    },
  ];

  return (
    <section id="services-pillars" className="py-24 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto space-y-4 mb-16"
        >
          <span className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-widest bg-blue-50/80 dark:bg-gray-800/80 px-4 py-1.5 rounded-full border border-blue-100 dark:border-gray-700 shadow-sm backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse"></span>
            What the system is made of
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white tracking-tight">
            Four pillars. One system.
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed font-normal">
            A plan, something worth noticing, a way to convert it, and a place for it to land — built to depend on each other, not sold separately.
          </p>
        </motion.div>

        {/* 4-Column Grid Layout with New Dynamic Hover Style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.03,
                y: -5,
                transition: { duration: 0.2, ease: "easeInOut" } 
              }}
              className="bg-white dark:bg-gray-800/60 rounded-3xl p-7 border border-gray-200/80 dark:border-gray-700/60 shadow-sm hover:shadow-2xl hover:shadow-blue-500/15 hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Unique Hover Corner Glow Effect */}
              <div className="absolute -right-16 -top-16 w-32 h-32 bg-blue-500/10 dark:bg-blue-400/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none"></div>

              <div>
                {/* Header: Badge & Number */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-black px-3 py-1 rounded-xl bg-blue-50 dark:bg-gray-900 text-blue-600 dark:text-blue-400 font-mono tracking-wider border border-blue-100 dark:border-gray-800 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    {pillar.number}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-900 px-2.5 py-1 rounded-lg group-hover:text-blue-500 transition-colors duration-300">
                    {pillar.badge}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2.5 tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                  {pillar.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-normal mb-6">
                  {pillar.description}
                </p>
              </div>

              {/* Sub-features */}
              <div className="space-y-2 pt-4 border-t border-gray-100 dark:border-gray-700/60 group-hover:border-blue-500/20 transition-colors duration-300">
                {pillar.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-2 text-[11px] font-medium text-gray-500 dark:text-gray-400">
                    <svg className="w-3.5 h-3.5 text-blue-500 shrink-0 transform group-hover:translate-x-0.5 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesPillarsSection;