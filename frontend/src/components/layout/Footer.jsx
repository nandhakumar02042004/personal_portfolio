import React, { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { profileData } from '../../data/profile';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#171412]/12 bg-[#efe9df] py-10 sm:py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <span className="font-black text-xl sm:text-2xl tracking-tight uppercase text-[#171412]">
            NANDHAKUMAR<span className="text-[#ff4829]">.</span>
          </span>
          <span className="hidden sm:inline text-[#171412]/25">|</span>
          <p className="font-mono text-xs text-[#77716e] tracking-wider uppercase">
            &copy; {new Date().getFullYear()} NANDHAKUMAR. ALL RIGHTS RESERVED.
          </p>
        </div>

        {/* Links & Back to Top */}
        <div className="flex items-center gap-6">
          <a
            href={profileData.github}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs font-medium uppercase tracking-wider text-[#77716e] hover:text-[#ff4829] transition-colors"
          >
            GitHub
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs font-medium uppercase tracking-wider text-[#77716e] hover:text-[#ff4829] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profileData.email}`}
            className="font-mono text-xs font-medium uppercase tracking-wider text-[#77716e] hover:text-[#ff4829] transition-colors"
          >
            Email
          </a>

          <button
            onClick={scrollToTop}
            aria-label="Back to Top"
            className="w-9 h-9 rounded-full flex items-center justify-center border border-[#171412]/15 bg-[#f6f4f0] text-[#171412] hover:bg-[#ff4829] hover:text-white hover:border-[#ff4829] transition-all cursor-pointer"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
