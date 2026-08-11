'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Sun, Moon } from 'lucide-react';
// Uporer logo image-ti tomar 'public' folder-e 'logo.png' name-e save kore nibe

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch by mounting first
  useEffect(() => {
    setMounted(true);
    const isDark = document.documentElement.classList.contains('dark');
    setIsDarkMode(isDark);
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const toggleMenu = () => setIsOpen(!isOpen);

  if (!mounted) return null; // Prevent server/client mismatch during SSR

  return (
    <nav className="fixed w-full z-50 bg-white/80 dark:bg-gray-900/85 backdrop-blur-md shadow-sm dark:shadow-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo with Image & Name */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 overflow-hidden rounded-xl shadow-md">
                <Image 
                  src="/logo.jpg" 
                  alt="Skylorix Digital Logo" 
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                Skylorix<span className="text-gray-900 dark:text-white">Digital</span>
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {[
              { name: 'Home', href: '/' },
              { name: 'Services', href: '#services' },
              { name: 'About', href: '#about' },
              { name: 'Case Studies', href: '#case-studies' },
            ].map((item) => (
              <Link key={item.name} href={item.href} className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">
                {item.name}
              </Link>
            ))}

            {/* Dark/Light Mode Toggle */}
            <button 
              onClick={toggleTheme} 
              aria-label="Toggle Theme"
              className="p-2.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-yellow-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* CTA Button */}
            <Link href="#contact" className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20">
              Book a Call
            </Link>
          </div>

          {/* Mobile Toggle Button & Theme Switch */}
          <div className="md:hidden flex items-center space-x-3">
            <button 
              onClick={toggleTheme} 
              aria-label="Toggle Theme"
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-yellow-400 cursor-pointer"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button onClick={toggleMenu} aria-label="Toggle Menu" className="text-gray-700 dark:text-gray-300 focus:outline-none p-1">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-800 shadow-xl transition-all">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {[
              { name: 'Home', href: '/' },
              { name: 'Services', href: '#services' },
              { name: 'About', href: '#about' },
              { name: 'Case Studies', href: '#case-studies' },
            ].map((item) => (
              <Link 
                key={item.name} 
                href={item.href} 
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 rounded-md transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-2">
              <Link 
                href="#contact" 
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 shadow-md"
              >
                Book a Call
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;