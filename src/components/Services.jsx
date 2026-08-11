'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const servicesList = [
  {
    title: "Meta & Google Ads (PPC)",
    tagline: "Drive high-intent buyers & maximize ROAS",
    price: "Starts at $499/mo",
    timeline: "Setup in 48 hrs",
    description: "Scale your revenue with high-converting Facebook, Instagram, and Google ad campaigns optimized by certified growth experts.",
    features: ["Advanced Audience Targeting", "A/B Creative Testing", "Weekly ROI Performance Reports"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Search Engine Optimization (SEO)",
    tagline: "Rank #1 on Google & capture organic traffic",
    price: "Starts at $599/mo",
    timeline: "Long-term Growth",
    description: "Dominate Google search results, capture high-intent buyers, and build sustainable, long-term organic visibility.",
    features: ["Technical & On-Page SEO", "High-Authority Backlinking", "Keyword Ranking Tracking"],
    image: "https://images.unsplash.com/photo-1432888622747-4eb9a1efeb05?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Social Media Management",
    tagline: "Build an authoritative, engaging brand identity",
    price: "Starts at $399/mo",
    timeline: "Monthly Retainer",
    description: "Build an elite brand presence with professional content strategy, community engagement, and high-end visual aesthetics.",
    features: ["Custom Graphic & Video Design", "Consistent Daily Posting", "Community Growth Strategy"],
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Web Design & Development",
    tagline: "High-speed, conversion-focused Next.js sites",
    price: "Starts at $799",
    timeline: "Delivery in 1-2 Weeks",
    description: "Lightning-fast, mobile-responsive, and conversion-optimized websites engineered to turn casual visitors into paying clients.",
    features: ["Custom Next.js / Tailwind UI", "Lightning Fast Load Speed", "SEO & Mobile Optimized"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Lead Generation Funnels",
    tagline: "End-to-end sales pipelines that close deals",
    price: "Starts at $699",
    timeline: "Setup in 5 Days",
    description: "Complete sales funnel architecture designed to capture, nurture, and convert high-value prospects on autopilot.",
    features: ["High-Converting Landing Pages", "Automated Email Sequences", "CRM Integration"],
    image: "https://images.unsplash.com/photo-1533750349033-2f7b6756fcff?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Brand Strategy & Creative",
    tagline: "Position your business as the market leader",
    price: "Starts at $450",
    timeline: "Quick Turnaround",
    description: "Distinct visual branding, high-end corporate identity kits, and messaging that builds instant trust and authority.",
    features: ["Logo & Brand Guidelines", "Marketing Collaterals", "Corporate Profile Design"],
    image: "https://images.unsplash.com/photo-1542744094-3a31243264d0?auto=format&fit=crop&w=600&q=80",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-gray-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider bg-blue-50 dark:bg-gray-800 px-4 py-1.5 rounded-full border border-blue-100 dark:border-gray-700">
            Our Core Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Data-Driven Services Built to Scale Your Business
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Choose a service below or book a free consultation to get a customized growth blueprint for your brand.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm hover:shadow-xl dark:shadow-gray-800/40 border border-gray-100 dark:border-gray-800 overflow-hidden transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Service Image / Thumbnail with Overlay Tag */}
                <div className="relative h-48 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs font-medium">
                    <span className="bg-blue-600/90 backdrop-blur-md px-3 py-1 rounded-full">{service.price}</span>
                    <span className="bg-black/50 backdrop-blur-md px-3 py-1 rounded-full">{service.timeline}</span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mt-1">
                      {service.tagline}
                    </p>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features Bullet List */}
                  <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-gray-800">
                    {service.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300">
                        <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <Link 
                  href="#contact" 
                  className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm text-center block transition-all shadow-md shadow-blue-600/20 hover:scale-[1.02] active:scale-95"
                >
                  Order Service / Book Call &rarr;
                </Link>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;