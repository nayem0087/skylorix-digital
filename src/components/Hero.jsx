'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-42 md:pb-32 overflow-hidden bg-white dark:bg-gray-950 transition-colors duration-300">
      {/* Background Glow Effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[600px] md:h-[600px] bg-blue-500/15 dark:bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 text-center lg:text-left space-y-6"
          >
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-gray-900 border border-blue-100 dark:border-gray-800 text-blue-600 dark:text-blue-400 text-sm font-medium shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
              Trusted Digital Growth Partner for Ambitious Brands
            </div>

            {/* Main High-Converting Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-[1.15]">
              We Turn Your Ad Spend Into <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                Predictable Revenue.
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Stop wasting budget on low-converting campaigns. Skylorix Digital delivers high-ROI performance marketing, dominant SEO, and sales-focused web engineering.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link 
                href="#contact" 
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-center transition-all shadow-xl shadow-blue-600/30 hover:scale-105 active:scale-95"
              >
                Claim Free Growth Audit ($300 Value)
              </Link>
              <Link 
                href="#case-studies" 
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gray-100 dark:bg-gray-900 hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-900 dark:text-white font-semibold text-center transition-all border border-gray-200 dark:border-gray-800 hover:scale-105 active:scale-95"
              >
                View Client Success Stories
              </Link>
            </div>

            {/* Credibility Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100 dark:border-gray-900 max-w-lg mx-auto lg:mx-0">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">3.8x</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Average ROAS</p>
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">$10M+</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Revenue Generated</p>
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">100%</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Transparent Reports</p>
              </div>
            </div>

          </motion.div>

          {/* Right Visual / Dynamic Client Performance Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 relative"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-blue-600/10 to-cyan-500/20 border border-blue-500/20 dark:border-blue-500/10 p-4 shadow-2xl flex items-center justify-center">
              
              <motion.div 
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-6 rounded-2xl bg-white/90 dark:bg-gray-900/95 backdrop-blur-xl p-6 shadow-xl flex flex-col justify-between border border-gray-100 dark:border-gray-800"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-900">
                    Active Campaign Live
                  </span>
                </div>

                <div className="space-y-4 my-auto">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500 dark:text-gray-400">Client Conversions</span>
                      <span className="font-bold text-green-500">+340% MoM</span>
                    </div>
                    <div className="w-full bg-gray-100 dark:bg-gray-800 h-2.5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "90%" }}
                        transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
                        className="bg-gradient-to-r from-blue-600 to-cyan-400 h-full rounded-full" 
                      />
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-gray-800/50 border border-blue-100 dark:border-gray-700">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Recent Milestone</p>
                    <p className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">500+ Qualified Leads Captured</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-400">
                  <span>Skylorix Analytics</span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">Verified Results</span>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;