'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-gray-950 transition-colors duration-300 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Professional Visual / Imagery Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-800 aspect-[4/3] bg-gray-100 dark:bg-gray-900">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
                  alt="Skylorix Digital Team" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="text-xs uppercase tracking-wider text-blue-400 font-semibold">Our Philosophy</p>
                  <p className="text-lg font-bold mt-1">"Driven by Data, Scaled by Strategy."</p>
                </div>
              </div>

              {/* Floating Trust Badge Box */}
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -right-6 sm:bottom-8 sm:-right-8 bg-white/90 dark:bg-gray-900/95 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 max-w-[220px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-gray-800 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-lg">
                    5+
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Years of Experience</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">Global Expertise</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side: Content & Agency Story */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-gray-900 border border-blue-100 dark:border-gray-800 text-blue-600 dark:text-blue-400 text-sm font-medium">
              About Skylorix Digital
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight">
              We Empower Brands to Dominate Their Market Through Proven Digital Excellence
            </h2>

            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base">
              At <strong className="text-gray-900 dark:text-white">Skylorix Digital</strong>, we don’t just run ads or build websites—we engineer complete growth engines. Founded with a mission to eliminate guesswork in digital marketing, our team of certified media buyers, SEO strategists, and web developers partner with ambitious businesses to turn digital investments into scalable revenue.
            </p>

            {/* Bullet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-50 dark:bg-gray-800 flex items-center justify-center text-blue-600 dark:text-blue-400 mt-0.5 shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-sm">Data-First Approach</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Every decision is backed by analytics and real-time market data.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-50 dark:bg-gray-800 flex items-center justify-center text-blue-600 dark:text-blue-400 mt-0.5 shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-sm">Dedicated Experts</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Work directly with certified professionals dedicated to your growth.</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <Link 
                href="#contact" 
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-center transition-all shadow-lg shadow-blue-600/25 hover:scale-105 active:scale-95"
              >
                Work With Us
              </Link>
              <Link 
                href="#services" 
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gray-100 dark:bg-gray-900 hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-900 dark:text-white font-semibold text-center transition-all border border-gray-200 dark:border-gray-800"
              >
                Explore Services
              </Link>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;