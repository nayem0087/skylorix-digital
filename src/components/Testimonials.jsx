'use client';

import React from 'react';
import { motion } from 'framer-motion';

const testimonialsList = [
  {
    name: "Alex Morgan",
    role: "Founder, Apex Apparel",
    comment: "Skylorix Digital completely transformed our online sales. Their Meta ads strategy scaled our monthly ROAS to 3.8x within just 60 days. Absolute professionals!",
    rating: 5,
    metric: "+340% Revenue Growth"
  },
  {
    name: "David Vance",
    role: "CEO, TechNova SaaS",
    comment: "Finding a trustworthy growth partner is hard. Their technical SEO and Next.js web optimization gave us the exact competitive edge we needed to rank #1.",
    rating: 5,
    metric: "Rank #1 on Google"
  },
  {
    name: "Sarah Jenkins",
    role: "Director, Luxe Living Real Estate",
    comment: "The lead generation funnel they built is a game-changer. We are pulling in 500+ qualified leads every month on autopilot. Worth every single penny.",
    rating: 5,
    metric: "500+ Qualified Leads"
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-white dark:bg-black transition-colors duration-300 w-full relative overflow-hidden">
      <div className="w-full px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-xs uppercase tracking-widest bg-blue-50 dark:bg-gray-900 px-4 py-1.5 rounded-full border border-blue-100 dark:border-gray-800">
              Client Success Stories
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Trusted By Founders & Industry Leaders
            </h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-base max-w-md mt-2">
            Don't just take our word for it. Hear what our valued partners have to say about working with Skylorix Digital.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsList.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-gray-50 dark:bg-gray-950 p-8 rounded-3xl border border-gray-100 dark:border-gray-900 hover:border-blue-500/40 dark:hover:border-blue-500/40 transition-all duration-300 group shadow-sm hover:shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-6">
                {/* Metric Badge & Stars */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-gray-900 rounded-full border border-blue-100 dark:border-gray-800">
                    {item.metric}
                  </span>
                  <div className="flex text-amber-400 gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                </div>

                {/* Comment */}
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed italic">
                  "{item.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 mt-6 border-t border-gray-200/60 dark:border-gray-900 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-sm">
                    {item.name}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {item.role}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-blue-600/10 dark:bg-blue-400/10 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-sm">
                  {item.name.charAt(0)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;