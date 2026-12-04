import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X, ArrowUpRight, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { profileData } from '../../data/profile';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bouncingItem, setBouncingItem] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      initial={false}
      animate={visible ? { y: 0, opacity: 1 } : { y: -100, opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
      className="fixed top-0 left-0 right-0 w-full z-50 border-b border-[#171412]/10 backdrop-blur-xl bg-[#f6f4f0]/90 transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Left Social Icons (GitHub, LinkedIn, Email) */}
        <div className="flex items-center gap-2.5">
          <a
            href={profileData.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="w-9 h-9 rounded-full border border-[#171412]/15 bg-[#efe9df] text-[#171412] hover:bg-[#ff4829] hover:text-white hover:border-[#ff4829] flex items-center justify-center transition-all"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="w-9 h-9 rounded-full border border-[#171412]/15 bg-[#efe9df] text-[#171412] hover:bg-[#ff4829] hover:text-white hover:border-[#ff4829] flex items-center justify-center transition-all"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${profileData.email}`}
            aria-label="Email"
            title="Email"
            className="w-9 h-9 rounded-full border border-[#171412]/15 bg-[#efe9df] text-[#171412] hover:bg-[#ff4829] hover:text-white hover:border-[#ff4829] flex items-center justify-center transition-all"
          >
            <Mail size={16} />
          </a>
        </div>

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
