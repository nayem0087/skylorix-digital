'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Counter = ({ end, duration = 2, suffix = "+" }) => {
  const [count, setCount] = useState(0);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, []);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

const statsData = [
  { value: 150, suffix: "+", label: "Projects Completed" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 50, suffix: "+", label: "Brands Scaled" },
  { value: 5, suffix: "+", label: "Years Experience" },
];

const StatsSection = () => {
  return (
    <section className="py-20 bg-white dark:bg-black transition-colors duration-300 w-full">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-blue-600 dark:text-blue-400 font-semibold text-xs uppercase tracking-widest">Our Track Record</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Numbers That Speak Excellence
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Real data-driven results for ambitious businesses.</p>
        </div>

        {/* Full-Width Unified Container with Item Hover Effects */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gray-50 dark:bg-gray-950 py-10 px-6 sm:px-12 rounded-3xl border border-gray-100 dark:border-gray-900 shadow-sm w-full"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {statsData.map((stat, index) => (
              <div 
                key={index} 
                className="text-center space-y-2 p-4 rounded-2xl transition-all duration-300 hover:bg-white dark:hover:bg-gray-900 hover:shadow-lg hover:-translate-y-1 cursor-pointer group border border-transparent hover:border-gray-200 dark:hover:border-gray-800"
              >
                <h3 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white font-mono group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </h3>
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default StatsSection;