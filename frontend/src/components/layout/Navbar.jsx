import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X, ArrowUpRight } from 'lucide-react';
import { profileData } from '../../data/profile';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bouncingItem, setBouncingItem] = useState(null);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleNavClick = (e, href, label) => {
    e.preventDefault();
    if (label) setBouncingItem(label);
    setMobileMenuOpen(false);

    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: href === '#home' ? 0 : offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 50);
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 w-full z-50 border-b border-[#171412]/10 backdrop-blur-xl bg-[#f6f4f0]/90 transition-all duration-300"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home', 'logo')}
          className="text-xl sm:text-2xl font-black tracking-tight flex items-center group cursor-pointer text-[#171412]"
        >
          <motion.span
            className="inline-block"
            animate={bouncingItem === 'logo' ? { y: [0, -5, 2, 0] } : {}}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ y: 1, scale: 0.98 }}
            onAnimationComplete={() => {
              if (bouncingItem === 'logo') setBouncingItem(null);
            }}
          >
            Nandhakumar<span className="text-[#ff4829]">.</span>
          </motion.span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-medium">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href, link.label)}
              className="relative text-[#171412]/80 hover:text-[#ff4829] transition-colors duration-200 cursor-pointer py-1.5 group"
            >
              <motion.span
                className="inline-block select-none"
                animate={bouncingItem === link.label ? { y: [0, -4, 1, 0] } : {}}
                whileHover={{ y: -2 }}
                whileTap={{ y: 1 }}
                onAnimationComplete={() => {
                  if (bouncingItem === link.label) setBouncingItem(null);
                }}
              >
                {link.label}
              </motion.span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#ff4829] group-hover:w-full transition-all duration-300 rounded-full" />
            </a>
          ))}
        </nav>

        {/* Right Actions: Resume Button & Mobile Hamburger */}
        <div className="flex items-center gap-3 sm:gap-4">
          <motion.a
            href={profileData.resumeUrl}
            download
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ y: 1, scale: 0.97 }}
            className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#f6f4f0] bg-[#171412] hover:bg-[#ff4829] transition-colors shadow-sm group cursor-pointer"
          >
            <span>Download Resume</span>
            <Download size={14} className="group-hover:translate-y-0.5 transition-transform stroke-[2.2]" />
          </motion.a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-xl border border-[#171412]/15 bg-[#efe9df] text-[#171412] hover:border-[#ff4829] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-t border-[#171412]/10 px-6 py-5 space-y-2 backdrop-blur-xl bg-[#f6f4f0]/98 text-[#171412] shadow-lg"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.label)}
                  className="py-2.5 text-base font-medium transition-colors flex items-center justify-between text-[#171412] hover:text-[#ff4829]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={16} className="opacity-60" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
