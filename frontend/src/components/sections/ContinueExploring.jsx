import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Code2, Layers, LayoutGrid, TrendingUp, Send } from 'lucide-react';
import SpotlightHeading from '../ui/SpotlightHeading';

/* ── 01. THE DEVELOPER: Editorial Code Card ── */
function DeveloperVisual() {
  return (
    <div className="w-full h-full bg-[#171412] p-3 flex flex-col justify-between select-none relative overflow-hidden font-mono text-[11px] text-[#f6f4f0]">
      <div className="flex items-center justify-between pb-1.5 border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#ff4829]" />
          <div className="w-2 h-2 rounded-full bg-[#f6f4f0]/40" />
          <div className="w-2 h-2 rounded-full bg-[#f6f4f0]/20" />
        </div>
        <span className="text-[10px] text-[#f6f4f0]/50 font-mono tracking-wider">developer.tsx</span>
      </div>

      <div className="space-y-1 text-[11px] leading-relaxed pt-1">
        <div className="flex items-center gap-1 text-[#f6f4f0]/60">
          <span className="text-[#ff4829]">const</span>
          <span className="text-[#f6f4f0] font-semibold">dev</span>
          <span className="text-[#ff4829]">=</span>
          <span className="text-[#f6f4f0]/80">&#123;</span>
        </div>
        <div className="pl-3 flex items-center gap-1.5 text-[#f6f4f0]/80">
          <span className="text-[#f6f4f0]/50">role:</span>
          <span className="text-[#f6f4f0]">&apos;Full-Stack&apos;</span>
          <span className="text-[#f6f4f0]/40">,</span>
        </div>
        <div className="pl-3 flex items-center gap-1.5 text-[#f6f4f0]/80">
          <span className="text-[#f6f4f0]/50">status:</span>
          <span className="text-[#ff4829] font-medium">&apos;Building&apos;</span>
          <span className="w-1.5 h-3 bg-[#ff4829] animate-pulse inline-block" />
        </div>
      </div>
    </div>
  );
}

/* ── 02. TECH STACK: Editorial Tech Badges ── */
function TechStackVisual() {
  const tags = ['React', 'FastAPI', 'Python', 'Postgres', 'Next.js', 'Node.js'];
  return (
    <div className="w-full h-full bg-[#f6f4f0] p-2.5 flex flex-col justify-center items-center select-none relative overflow-hidden">
      <div className="grid grid-cols-3 gap-1.5 w-full">
        {tags.map((tag, i) => (
          <div
            key={tag}
            className={`flex items-center justify-center py-1.5 px-1 rounded-md border text-[10px] font-mono font-medium transition-colors ${
              i === 4
                ? 'bg-[#171412] text-[#f6f4f0] border-[#171412]'
                : 'bg-[#efe9df] text-[#171412] border-[#171412]/12'
            }`}
          >
            {tag}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── 03. SELECTED WORK: Editorial Browser Mockup ── */
function SelectedWorkVisual() {
  return (
    <div className="w-full h-full bg-[#f6f4f0] p-2.5 flex flex-col justify-between select-none relative overflow-hidden">
      <div className="flex items-center gap-1.5 pb-1.5 border-b border-[#171412]/10">
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-[#ff4829]" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#171412]/30" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#171412]/20" />
        </div>
        <div className="flex-1 h-3.5 rounded bg-[#efe9df] border border-[#171412]/10 flex items-center px-1.5">
          <span className="text-[8.5px] text-[#171412] font-mono truncate">portal.kiot.ac.in</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1 pt-1">
        <div className="h-9 rounded bg-[#efe9df] border border-[#ff4829]/40 p-1 flex flex-col justify-between">
          <span className="text-[7.5px] text-[#77716e] uppercase font-mono">Users</span>
          <span className="text-[10px] font-bold text-[#171412] font-mono">4.2k+</span>
        </div>
        <div className="h-9 rounded bg-[#efe9df] border border-[#171412]/10 p-1 flex flex-col justify-between">
          <span className="text-[7.5px] text-[#77716e] uppercase font-mono">Modules</span>
          <span className="text-[10px] font-bold text-[#ff4829] font-mono">24</span>
        </div>
        <div className="h-9 rounded bg-[#efe9df] border border-[#171412]/10 p-1 flex flex-col justify-between">
          <span className="text-[7.5px] text-[#77716e] uppercase font-mono">Status</span>
          <span className="text-[10px] font-bold text-emerald-700 font-mono">99.9%</span>
        </div>
      </div>
    </div>
  );
}

/* ── 04. EXPERIENCE: Editorial Analytics Bars ── */
function ExperienceVisual() {
  return (
    <div className="w-full h-full bg-[#f6f4f0] p-2.5 flex flex-col justify-between select-none relative overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="text-[9.5px] uppercase tracking-wider text-[#77716e] font-mono">Impact</span>
        <span className="text-[9.5px] font-bold text-[#ff4829] font-mono">+100% Growth</span>
      </div>

      <div className="flex items-end justify-between gap-1.5 h-10 px-1 pt-1">
        <div className="w-1/5 h-3 bg-[#171412]/15 rounded-t" />
        <div className="w-1/5 h-5 bg-[#171412]/30 rounded-t" />
        <div className="w-1/5 h-7 bg-[#171412]/50 rounded-t" />
        <div className="w-1/5 h-9 bg-[#ff4829]/80 rounded-t" />
        <div className="w-1/5 h-10 bg-[#ff4829] rounded-t" />
      </div>
    </div>
  );
}

/* ── 05. LET'S CONNECT: Editorial Status Card ── */
function ConnectVisual() {
  return (
    <div className="w-full h-full bg-[#f6f4f0] p-2.5 flex flex-col justify-between select-none relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-600/30">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
          <span className="text-[8.5px] text-emerald-800 font-mono font-semibold uppercase">Open to work</span>
        </div>
        <span className="text-[9.5px] text-[#77716e] font-mono">Chennai, IN</span>
      </div>

      <div className="py-1.5 px-2 rounded-lg bg-[#efe9df] border border-[#171412]/12 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-md bg-[#ff4829]/15 flex items-center justify-center text-[#ff4829] text-[10px]">
            ✉
          </div>
          <span className="text-[10px] font-bold text-[#171412]">Start Conversation</span>
        </div>
        <span className="text-xs text-[#ff4829]">&rarr;</span>
      </div>
    </div>
  );
}

/* ── MAIN COMPONENT: EXPLORE MY JOURNEY ── */
export default function ContinueExploring() {
  const [activeCard, setActiveCard] = useState(1);

  const chapters = [
    {
      number: '01',
      title: 'THE DEVELOPER',
      subtitle: 'My story, mindset & what drives me',
      target: '#about',
      icon: Code2,
      visual: <DeveloperVisual />
    },
    {
      number: '02',
      title: 'TECH STACK',
      subtitle: 'React, Next.js, Node.js & PostgreSQL',
      target: '#skills',
      icon: Layers,
      visual: <TechStackVisual />
    },
    {
      number: '03',
      title: 'SELECTED WORK',
      subtitle: 'College ERP, web platforms & real-world builds',
      target: '#projects',
      icon: LayoutGrid,
      visual: <SelectedWorkVisual />
    },
    {
      number: '04',
      title: 'EXPERIENCE',
      subtitle: 'Projects, teams & professional growth',
      target: '#experience',
      icon: TrendingUp,
      visual: <ExperienceVisual />
    },
    {
      number: '05',
      title: "LET'S CONNECT",
      subtitle: 'Ideas, collaboration & contact',
      target: '#contact',
      icon: Send,
      visual: <ConnectVisual />
    }
  ];

  const sectionRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      if (window.innerWidth >= 1024) return;
      setActiveCard((prev) => {
        const next = (prev + 1) % chapters.length;
        if (scrollContainerRef.current) {
          const cardElements = scrollContainerRef.current.children;
          if (cardElements && cardElements[next]) {
            cardElements[next].scrollIntoView({
              behavior: 'smooth',
              block: 'nearest',
              inline: 'center'
            });
          }
        }
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [isInView, chapters.length]);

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
    <section ref={sectionRef} className="relative z-20 pt-10 sm:pt-14 pb-10 sm:pb-14 bg-[#f6f4f0] text-[#171412] border-t border-[#171412]/10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#ff4829] mb-2">
            ≡ Index · Chapters
          </div>
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <SpotlightHeading className="font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#171412]">
              EXPLORE MY <span className="text-[#ff4829]">JOURNEY</span>
            </SpotlightHeading>
          </motion.div>
        </div>

        {/* 5 Chapters Grid */}
        <div
          ref={scrollContainerRef}
          className="flex lg:grid lg:grid-cols-5 gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible pb-6 pt-2 px-4 -mx-4 sm:px-0 sm:mx-0 snap-x snap-mandatory scroll-smooth no-scrollbar"
        >
          {chapters.map((ch, idx) => {
            const Icon = ch.icon;
            const isActive = activeCard === idx;

            return (
              <motion.div
                key={ch.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: 'easeOut' }}
                onClick={() => handleCardClick(ch.target, idx)}
                onMouseEnter={() => setActiveCard(idx)}
                className="group relative flex-shrink-0 w-[260px] sm:w-[270px] lg:w-auto snap-center cursor-pointer select-none"
              >
                <div
                  className={`relative rounded-2xl p-4 sm:p-5 flex flex-col justify-between overflow-hidden bg-[#efe9df] transition-all duration-300 ${
                    isActive
                      ? 'border-2 border-[#ff4829] shadow-md -translate-y-1'
                      : 'border border-[#171412]/12 hover:border-[#171412]/30 hover:-translate-y-0.5'
                  }`}
                  style={{ minHeight: '260px' }}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs sm:text-sm font-bold text-[#171412] tracking-wider font-mono">
                        {ch.number}
                      </span>
                      <div className="w-6 h-[1.5px] bg-[#171412]/25 rounded-full" />
                    </div>

                    <div className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-all ${
                      isActive
                        ? 'bg-[#ff4829] border-[#ff4829] text-white'
                        : 'bg-[#f6f4f0] border-[#171412]/12 text-[#ff4829] group-hover:bg-[#ff4829] group-hover:text-white group-hover:border-[#ff4829]'
                    }`}>
                      <Icon size={14} />
                    </div>
                  </div>

                  <div className="relative w-full h-[100px] sm:h-[105px] rounded-xl overflow-hidden border border-[#171412]/12 mb-3 group-hover:border-[#ff4829]/50 transition-colors">
                    {ch.visual}
                  </div>

                  <h3 className="text-sm font-black tracking-wide text-[#171412] uppercase mb-1 group-hover:text-[#ff4829] transition-colors leading-tight">
                    {ch.title}
                  </h3>

                  <p className="text-xs text-[#77716e] font-normal leading-relaxed line-clamp-2">
                    {ch.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
