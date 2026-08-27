'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const packagesList = [
  {
    name: "Skylorix IGNITE",
    badge: "🚀 Starter",
    forWho: "New or small businesses ready to start marketing",
    investment: "BDT 18,000 – 28,000",
    period: "/ month",
    description: "Ideal foundation for businesses stepping into structured digital marketing.",
    features: [
      "Meta Ads strategy & full management (1 platform)",
      "Meta Pixel + Conversion Tracking setup",
      "10 professional creatives per month",
      "Target audience research & positioning",
      "Monthly performance report"
    ],
    highlighted: false,
  },
  {
    name: "Skylorix ASCEND",
    badge: "📈 Growth",
    forWho: "Businesses with existing sales, ready to scale",
    investment: "BDT 40,000 – 60,000",
    period: "/ month",
    description: "Designed to expand reach, optimize funnels, and scale revenue aggressively.",
    features: [
      "Meta Ads + Google Ads combined management",
      "Meta CAPI + Server-Side Tracking setup",
      "Funnel strategy + landing page guidance",
      "18 creatives per month + content calendar",
      "Weekly A/B testing & optimization"
    ],
    highlighted: true, // Most Popular
  },
  {
    name: "Skylorix APEX",
    badge: "👑 Pro Scale",
    forWho: "Businesses that want entire marketing system handled",
    investment: "BDT 75,000 – 1,25,000",
    period: "/ month",
    description: "Complete end-to-end ecosystem management for high-growth brands.",
    features: [
      "Meta + Google Ads + full server-side tracking",
      "Brand strategy & quarterly planning",
      "Website / landing page design & development",
      "Full content production (25+ creatives/mo)",
      "Dedicated account manager + weekly calls"
    ],
    highlighted: false,
  },
  {
    name: "Skylorix ORBIT",
    badge: "🌐 Enterprise",
    forWho: "Enterprise businesses needing international reach",
    investment: "BDT 1,50,000+",
    period: "/ month (Custom)",
    description: "Multi-channel elite infrastructure, custom roadmaps, and growth squads.",
    features: [
      "Multi-platform performance marketing (Meta, Google, TikTok)",
      "Enterprise server-side data infrastructure",
      "Full brand ecosystem & custom roadmap",
      "Dedicated team + priority support",
      "Quarterly business review"
    ],
    highlighted: false,
  },
];

const ServicePackages = () => {
  return (
    <section id="packages" className="py-16 bg-gray-50 dark:bg-gray-900/50 transition-colors duration-300 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto space-y-2 mb-10"
        >
          <span className="text-blue-600 dark:text-blue-400 font-semibold text-xs uppercase tracking-wider bg-blue-50 dark:bg-gray-800 px-3 py-1 rounded-full border border-blue-100 dark:border-gray-700">
            Service Packages — 2026
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            We Don't Just Provide Services. We Build Businesses.
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Choose from our four growth-stage service packages for your brand.
          </p>
        </motion.div>

        {/* Packages Grid (2x2 layout, compact height) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {packagesList.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`relative bg-white dark:bg-gray-900 rounded-2xl p-6 flex flex-col justify-between transition-colors duration-300 border ${
                pkg.highlighted 
                  ? 'border-blue-600 dark:border-blue-500 shadow-xl shadow-blue-500/10 ring-2 ring-blue-600/20' 
                  : 'border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl dark:hover:shadow-gray-800/40'
              }`}
            >
              {/* Most Popular Animated Badge */}
              {pkg.highlighted && (
                <motion.div 
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wider"
                >
                  🔥 Most Popular
                </motion.div>
              )}

              <div>
                {/* Badge & Title */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-gray-800 text-blue-600 dark:text-blue-400">
                    {pkg.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {pkg.name}
                </h3>
                
                <p className="text-[11px] text-blue-600 dark:text-blue-400 font-medium mb-3">
                  {pkg.forWho}
                </p>

                <p className="text-gray-600 dark:text-gray-400 text-xs mb-4 leading-relaxed line-clamp-2">
                  {pkg.description}
                </p>

                {/* Investment / Price Box */}
                <div className="mb-4 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-800 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider block">Investment</span>
                    <div className="text-base font-extrabold text-gray-900 dark:text-white">
                      {pkg.investment}
                    </div>
                  </div>
                  <span className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">{pkg.period}</span>
                </div>

                {/* Features List */}
                <div className="space-y-2 pt-1 border-t border-gray-100 dark:border-gray-800 mb-4">
                  <span className="text-[11px] font-bold text-gray-900 dark:text-white uppercase tracking-wider block mb-2">What's Included:</span>
                  {pkg.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-[11px] text-gray-600 dark:text-gray-300">
                      <svg className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span className="leading-tight">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div>
                <motion.div whileTap={{ scale: 0.95 }}>
                  <Link 
                    href="#contact" 
                    className={`w-full py-2.5 px-4 rounded-xl font-semibold text-xs text-center block transition-all shadow-sm ${
                      pkg.highlighted 
                        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20' 
                        : 'bg-gray-900 dark:bg-gray-800 hover:bg-blue-600 dark:hover:bg-blue-600 text-white shadow-gray-900/10'
                    }`}
                  >
                    Choose {pkg.name.split(' ')[1]} &rarr;
                  </Link>
                </motion.div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Note Box */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 max-w-2xl mx-auto bg-blue-50/50 dark:bg-gray-800/40 border border-blue-100 dark:border-gray-700/80 rounded-xl p-3 text-center"
        >
          <p className="text-[11px] text-gray-600 dark:text-gray-300">
            <strong className="text-gray-900 dark:text-white">Note:</strong> All fees listed are management fees. Advertising spend is separate and managed as part of the client's own budget.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default ServicePackages;