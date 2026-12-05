import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Code2, Layers, LayoutGrid, TrendingUp, Send } from 'lucide-react';
import SpotlightHeading from '../ui/SpotlightHeading';

/* ── 01. BEHIND THE CODE: Live Code Typing Effect on Hover ── */
const CODE_LINES = [
  'const developer = {',
  '  name: "Nandhakumar",',
  '  passion: "Building",',
  '  status: "Creating"',
  '};',
];
const FULL_CODE = CODE_LINES.join('\n');

function DeveloperVisual({ isHovered }) {
  const [typedLen, setTypedLen] = useState(FULL_CODE.length);

  useEffect(() => {
    if (!isHovered) {
      setTypedLen(FULL_CODE.length);
      return;
    }
    setTypedLen(0);
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 2;
      setTypedLen(Math.min(idx, FULL_CODE.length));
      if (idx >= FULL_CODE.length) window.clearInterval(timer);
    }, 28);
    return () => window.clearInterval(timer);
  }, [isHovered]);

  const displayed = FULL_CODE.slice(0, typedLen);

  return (
    <div className="w-full h-full bg-[#171412] p-3 flex flex-col justify-between select-none relative overflow-hidden font-mono text-[10px] text-[#f6f4f0]">
      <div className="flex items-center justify-between pb-1 border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#ff4829]" />
          <div className="w-2 h-2 rounded-full bg-[#f6f4f0]/40" />
          <div className="w-2 h-2 rounded-full bg-[#f6f4f0]/20" />
        </div>
        <span className="text-[9.5px] text-[#f6f4f0]/55 font-mono tracking-wider">developer.tsx</span>
      </div>

      <pre className="text-[9.5px] leading-[1.35] text-[#f6f4f0]/90 font-mono whitespace-pre overflow-hidden pt-1">
        {displayed}
        <span className="inline-block w-1.5 h-3 bg-[#ff4829] align-middle ml-0.5 animate-pulse" />
      </pre>
    </div>
  );
}

/* ── 02. DIGITAL ARSENAL: Tech Icons Rearranging on Hover ── */
const ARSENAL_ITEMS = ['React', 'Next.js', 'Python', 'FastAPI', 'Shopify', 'WordPress'];
const SHUFFLED_ITEMS = ['Next.js', 'Shopify', 'React', 'WordPress', 'FastAPI', 'Python'];

function TechStackVisual({ isHovered }) {
  const items = isHovered ? SHUFFLED_ITEMS : ARSENAL_ITEMS;
  return (
    <div className="w-full h-full bg-[#f6f4f0] p-2.5 flex flex-col justify-center items-center select-none relative overflow-hidden">
      <div className="grid grid-cols-3 gap-1.5 w-full">
        {items.map((tag) => (
          <motion.div
            layout
            key={tag}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className={`flex items-center justify-center py-1.5 px-1 rounded-md border text-[9.5px] font-mono font-medium transition-colors ${
              tag === 'Next.js' || tag === 'React'
                ? 'bg-[#171412] text-[#f6f4f0] border-[#171412]'
                : 'bg-[#efe9df] text-[#171412] border-[#171412]/12'
            }`}
          >
            {tag}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ── 03. SELECTED WORKS: Miniature Browser with Auto-Scroll Preview on Hover ── */
function SelectedWorkVisual({ isHovered }) {
  return (
    <div className="w-full h-full bg-[#f6f4f0] p-2 flex flex-col justify-between select-none relative overflow-hidden">
      <div className="flex items-center gap-1.5 pb-1 border-b border-[#171412]/10 shrink-0">
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-[#ff4829]" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#171412]/30" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#171412]/20" />
        </div>
        <div className="flex-1 h-3.5 rounded bg-[#efe9df] border border-[#171412]/10 flex items-center px-1.5">
          <span className="text-[8px] text-[#171412] font-mono truncate">kiot.ac.in · kongu.ac.in</span>
        </div>
      </div>

      <div className="relative flex-1 mt-1.5 rounded-md overflow-hidden border border-[#171412]/10 bg-white">
        <motion.div
          animate={isHovered ? { y: ['0%', '-66%'] } : { y: '0%' }}
          transition={
            isHovered
              ? { duration: 4.5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }
              : { duration: 0.4 }
          }
          className="w-full flex flex-col"
        >
          <img src="/kiot_thumbnail.png" alt="KIOT Preview" className="w-full h-[64px] object-cover object-top" />
          <img src="/kec_thumbnail.png" alt="KEC Preview" className="w-full h-[64px] object-cover object-top" />
          <img src="/naturopathy_thumbnail.png" alt="KNC Preview" className="w-full h-[64px] object-cover object-top" />
        </motion.div>
      </div>
    </div>
  );
}

/* ── 04. CAREER JOURNEY: Miniature Timeline with Progress Animation on Hover ── */
function ExperienceVisual({ isHovered }) {
  const milestones = [
    { role: 'Full-Stack Dev', tag: 'Production' },
    { role: 'CMS & ERP', tag: 'Portals' },
    { role: 'B.Com CA', tag: 'Foundation' },
  ];

  return (
    <div className="w-full h-full bg-[#f6f4f0] p-2.5 flex flex-col justify-center select-none relative overflow-hidden">
      <div className="relative pl-4 space-y-2">
        {/* Track */}
        <div className="absolute left-[5px] top-1.5 bottom-1.5 w-[2px] bg-[#171412]/15 rounded-full" />
        {/* Animated Progress Fill on Hover */}
        <motion.div
          initial={{ scaleY: 0.25 }}
          animate={{ scaleY: isHovered ? 1 : 0.35 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-[5px] top-1.5 bottom-1.5 w-[2px] bg-[#ff4829] rounded-full origin-top"
        />

        {milestones.map((m, idx) => (
          <div key={m.role} className="relative flex items-center justify-between text-[9.5px] font-mono">
            <span
              className={`absolute -left-4 w-2.5 h-2.5 rounded-full border-2 transition-colors ${
                isHovered || idx === 0
                  ? 'bg-[#ff4829] border-[#ff4829]'
                  : 'bg-[#f6f4f0] border-[#171412]/35'
              }`}
            />
            <span className="font-semibold text-[#171412] truncate">{m.role}</span>
            <span className="text-[8.5px] text-[#77716e]">{m.tag}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── 05. LET'S CONNECT: Paper Plane Fly Animation on Hover ── */
function ConnectVisual({ isHovered }) {
  return (
    <div className="w-full h-full bg-[#f6f4f0] p-2.5 flex flex-col justify-between select-none relative overflow-hidden">
      <div className="flex items-center justify-between gap-1">
        <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-600/30">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
          <span className="text-[7.5px] text-emerald-800 font-mono font-semibold uppercase">
            Open to Opportunities
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between px-0.5">
        <span className="text-[9.5px] text-[#77716e] font-mono font-medium">Erode, India</span>
      </div>

      <div className="py-1.5 px-2.5 rounded-lg bg-[#efe9df] border border-[#171412]/12 flex items-center justify-between overflow-hidden">
        <span className="text-[10px] font-bold text-[#171412]">Start Conversation</span>
        <motion.div
          animate={
            isHovered
              ? { x: [0, 8, -4, 0], y: [0, -6, 2, 0], rotate: [0, -12, 0] }
              : { x: 0, y: 0, rotate: 0 }
          }
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-[#ff4829]"
        >
          <Send size={13} />
        </motion.div>
      </div>
    </div>
  );
}

/* ── MAIN COMPONENT ── */
export default function ContinueExploring() {
  const [activeCard, setActiveCard] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const chapters = [
    {
      number: '01',
      title: 'BEHIND THE CODE',
      subtitle: 'My story, mindset and creative approach.',
      target: '#about',
      icon: Code2,
      renderVisual: (hov) => <DeveloperVisual isHovered={hov} />,
    },
    {
      number: '02',
      title: 'DIGITAL ARSENAL',
      subtitle: 'The technologies behind my work.',
      target: '#skills',
      icon: Layers,
      renderVisual: (hov) => <TechStackVisual isHovered={hov} />,
    },
    {
      number: '03',
      title: 'SELECTED WORKS',
      subtitle: 'Real projects. Real challenges. Practical solutions.',
      target: '#projects',
      icon: LayoutGrid,
      renderVisual: (hov) => <SelectedWorkVisual isHovered={hov} />,
    },
    {
      number: '04',
      title: 'CAREER JOURNEY',
      subtitle: 'Experience, milestones and professional growth.',
      target: '#experience',
      icon: TrendingUp,
      renderVisual: (hov) => <ExperienceVisual isHovered={hov} />,
    },
    {
      number: '05',
      title: "LET'S CONNECT",
      subtitle: "Let's discuss ideas, projects and opportunities.",
      target: '#contact',
      icon: Send,
      renderVisual: (hov) => <ConnectVisual isHovered={hov} />,
    },
  ];

  const sectionRef = useRef(null);
  const scrollContainerRef = useRef(null);

  const handleCardClick = (target, index) => {
    setActiveCard(index);
    const el = document.querySelector(target);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative z-20 pt-10 sm:pt-14 pb-10 sm:pb-14 bg-[#f6f4f0] text-[#171412] border-t border-[#171412]/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <SpotlightHeading className="font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#171412]">
            EXPLORE MY <span className="text-[#ff4829]">JOURNEY</span>
          </SpotlightHeading>
        </div>

        {/* 5 Chapters Grid */}
        <div
          ref={scrollContainerRef}
          className="flex lg:grid lg:grid-cols-5 gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible pb-6 pt-2 px-4 -mx-4 sm:px-0 sm:mx-0 snap-x snap-mandatory scroll-smooth no-scrollbar"
        >
          {chapters.map((ch, idx) => {
            const Icon = ch.icon;
            const isHovered = hoveredIdx === idx;
            const isActive = isHovered || (hoveredIdx === null && activeCard === idx);

            return (
              <motion.div
                key={ch.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: 'easeOut' }}
                onClick={() => handleCardClick(ch.target, idx)}
                onMouseEnter={() => {
                  setHoveredIdx(idx);
                  setActiveCard(idx);
                }}
                onMouseLeave={() => setHoveredIdx(null)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(ch.target, idx);
                  }
                }}
                className="group relative flex-shrink-0 w-[260px] sm:w-[270px] lg:w-auto snap-center cursor-pointer select-none flex"
              >
                <div
                  className={`relative w-full rounded-2xl p-4 sm:p-5 flex flex-col justify-between overflow-hidden bg-[#efe9df] transition-all duration-300 ${
                    isActive
                      ? 'border-2 border-[#ff4829] shadow-md -translate-y-1'
                      : 'border border-[#171412]/12 hover:border-[#ff4829] hover:-translate-y-0.5'
                  }`}
                  style={{ minHeight: '268px' }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs sm:text-sm font-bold text-[#171412] tracking-wider font-mono">
                          {ch.number}
                        </span>
                        <div className="w-6 h-[1.5px] bg-[#171412]/25 rounded-full" />
                      </div>

                      <div
                        className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-all ${
                          isActive
                            ? 'bg-[#ff4829] border-[#ff4829] text-white'
                            : 'bg-[#f6f4f0] border-[#171412]/12 text-[#ff4829] group-hover:bg-[#ff4829] group-hover:text-white group-hover:border-[#ff4829]'
                        }`}
                      >
                        <Icon size={14} />
                      </div>
                    </div>

                    <div className="relative w-full h-[106px] rounded-xl overflow-hidden border border-[#171412]/12 mb-3.5 group-hover:border-[#ff4829]/50 transition-colors">
                      {ch.renderVisual(isHovered)}
                    </div>
                  </div>

                  {/* Consistent Horizontal Alignment for Titles & Subtitles */}
                  <div className="flex flex-col flex-1 justify-start">
                    <h3 className="text-sm font-black tracking-wide text-[#171412] uppercase mb-1.5 group-hover:text-[#ff4829] transition-colors leading-tight min-h-[1.25rem]">
                      {ch.title}
                    </h3>
                    <p className="text-xs text-[#77716e] font-normal leading-relaxed line-clamp-2">
                      {ch.subtitle}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
