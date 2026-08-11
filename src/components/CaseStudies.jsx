'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const caseStudiesList = [
  {
    client: "E-Commerce Fashion Brand",
    category: "Meta & Google Ads",
    metric: "+340% ROAS",
    description: "Scaled a local apparel brand's monthly revenue from $10k to $45k within 90 days using advanced Meta funnel retargeting and high-converting video creatives.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80",
    results: ["3.8x Return on Ad Spend", "65% Lower Cost Per Acquisition", "$35k+ Extra Monthly Revenue"],
  },
  {
    client: "SaaS & Tech Startup",
    category: "SEO & Content Strategy",
    metric: "Rank #1 on Google",
    description: "Executed a comprehensive technical SEO and authoritative backlink campaign that catapulted high-intent keywords to the top of Google search results.",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",
    results: ["250% Organic Traffic Growth", "1,200+ Qualified Leads/Mo", "Zero Paid Ad Dependency"],
  },
  {
    client: "Real Estate Agency",
    category: "Lead Generation Funnels & Web",
    metric: "500+ Qualified Leads",
    description: "Redesigned their sluggish corporate website into a lightning-fast Next.js platform integrated with automated high-converting lead capture funnels.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80",
    results: ["Modern Next.js Architecture", "Sub-1s Page Load Speed", "3x Higher Conversion Rate"],
  },
];

const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-24 bg-white dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider bg-blue-50 dark:bg-gray-900 px-4 py-1.5 rounded-full border border-blue-100 dark:border-gray-800">
            Proven Track Record
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            How We Drive Real Growth for Our Clients
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Explore our recent success stories and see how our data-driven strategies translate into high revenue and orders.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudiesList.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-gray-50 dark:bg-gray-900 rounded-3xl overflow-hidden border border-gray-200/80 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image Banner with Metric Badge */}
                <div className="relative h-52 w-full overflow-hidden bg-gray-200 dark:bg-gray-800">
                  <img 
                    src={item.image} 
                    alt={item.client} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-950/20 to-transparent" />
                  
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md text-gray-900 dark:text-white px-3 py-1 rounded-full text-xs font-semibold shadow">
                      {item.category}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="text-sm font-medium text-gray-200">{item.client}</span>
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      {item.metric}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 space-y-4">
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {item.description}
                  </p>

                  {/* Bullet Results */}
                  <div className="space-y-2 pt-2 border-t border-gray-200 dark:border-gray-800">
                    {item.results.map((res, rIdx) => (
                      <div key={rIdx} className="flex items-center gap-2 text-xs text-gray-700 dark:text-gray-300 font-medium">
                        <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>{res}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <Link 
                  href="#contact" 
                  className="w-full py-3 px-4 rounded-xl bg-gray-900 dark:bg-gray-800 hover:bg-blue-600 dark:hover:bg-blue-600 text-white font-semibold text-sm text-center block transition-all shadow-md"
                >
                  Get Similar Results &rarr;
                </Link>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CaseStudies;