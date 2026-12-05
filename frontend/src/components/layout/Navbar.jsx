import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X, ArrowUpRight, Mail, MessageSquare } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { profileData } from '../../data/profile';

const WHATSAPP_URL =
  'https://wa.me/916383437823?text=Hi%20Nandhakumar!%20%F0%9F%91%8B%20I%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect%20with%20you%20regarding%20a%20project%2C%20opportunity%2C%20or%20collaboration.';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bouncingItem, setBouncingItem] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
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
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'fixed border-b border-[#171412]/10 backdrop-blur-xl bg-[#f6f4f0]/90 shadow-xs'
          : 'absolute bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left Side: NK at top -> Social Icons (WhatsApp, Email, GitHub, LinkedIn) on scroll */}
        <div className="flex items-center shrink-0 sm:min-w-[160px]">
          <AnimatePresence mode="wait">
            {!scrolled ? (
              <motion.a
                key="nk-logo"
                href="#home"
                onClick={(e) => handleNavClick(e, '#home', 'logo')}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.25 }}
                className="text-xl sm:text-2xl font-black tracking-tight text-[#171717] leading-none cursor-pointer"
              >
                NK
              </motion.a>
            ) : (
              <motion.div
                key="nav-socials"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-1.5 sm:gap-2"
              >
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Let's Chat on WhatsApp"
                  title="Let's Chat on WhatsApp"
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-full border border-[#171717]/15 bg-[#efe9df] text-[#171717] hover:bg-[#171717] hover:text-white hover:border-[#171717] flex items-center justify-center transition-all"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="currentColor" aria-hidden="true">
                    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.219-1.625-1.219-3.094s.766-2.188 1.047-2.484c.266-.297.594-.375.797-.375h.578c.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.375-.422.5-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.141.281.094 1.75.828 2.047.984.297.141.5.219.578.344.078.125.078.719-.172 1.422z" />
                  </svg>
                </a>
                <a
                  href={`mailto:${profileData.email}`}
                  aria-label="Send an Email"
                  title="Send an Email"
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-full border border-[#171717]/15 bg-[#efe9df] text-[#171717] hover:bg-[#171717] hover:text-white hover:border-[#171717] flex items-center justify-center transition-all"
                >
                  <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="View on GitHub"
                  title="View on GitHub"
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-full border border-[#171717]/15 bg-[#efe9df] text-[#171717] hover:bg-[#171717] hover:text-white hover:border-[#171717] flex items-center justify-center transition-all"
                >
                  <GithubIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Connect on LinkedIn"
                  title="Connect on LinkedIn"
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-full border border-[#171717]/15 bg-[#efe9df] text-[#171717] hover:bg-[#171717] hover:text-white hover:border-[#171717] flex items-center justify-center transition-all"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Center: PORTFOLIO © 2026 at top -> Desktop Nav Links on scroll */}
        {!scrolled ? (
          <p className="hidden md:block font-mono text-[10px] sm:text-xs tracking-[0.35em] uppercase text-[#77746F] mx-auto">
            PORTFOLIO © 2026
          </p>
        ) : (
          <motion.nav
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium ml-auto mr-4"
          >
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
          </motion.nav>
        )}

        {/* Right Actions: Enquiry + Resume + Mobile Hamburger */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact', 'Enquiry')}
            className="inline-flex items-center gap-1 px-2.5 sm:px-4 py-1.5 sm:py-2.5 rounded-full text-[11px] sm:text-sm font-semibold text-[#171717] bg-[#efe9df] border border-[#171717]/15 hover:bg-[#171717] hover:text-white transition-colors cursor-pointer"
          >
            <MessageSquare className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>Enquiry</span>
          </a>

          <motion.a
            href={profileData.resumeUrl}
            download
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ y: 1, scale: 0.97 }}
            className="inline-flex items-center gap-1 sm:gap-2 px-2.5 sm:px-5 py-1.5 sm:py-2.5 rounded-full text-[11px] sm:text-sm font-semibold text-[#f6f4f0] bg-[#171412] hover:bg-[#ff4829] transition-colors shadow-sm group cursor-pointer"
          >
            <span>Resume</span>
            <Download className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover:translate-y-0.5 transition-transform stroke-[2.2]" />
          </motion.a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="lg:hidden p-1.5 sm:p-2 rounded-lg sm:rounded-xl border border-[#171412]/15 bg-[#efe9df] text-[#171412] hover:border-[#ff4829] transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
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
            className="lg:hidden border-t border-[#171412]/10 px-6 py-5 space-y-2 backdrop-blur-xl bg-[#f6f4f0]/98 text-[#171412] shadow-lg"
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
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact', 'Enquiry')}
                className="py-2.5 text-base font-semibold text-[#ff4829] flex items-center justify-between"
              >
                <span>Enquiry</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
