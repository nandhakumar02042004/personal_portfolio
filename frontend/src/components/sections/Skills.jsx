import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TechIcon } from '../ui/TechIcons';
import SpotlightHeading from '../ui/SpotlightHeading';

export default function Skills() {
  const [selectedCard, setSelectedCard] = useState('core');
  const [hoveredCard, setHoveredCard] = useState(null);

  const isCardActive = (id) => (hoveredCard ? hoveredCard === id : selectedCard === id);

  const coreStack = [
    { name: "React", key: "react" },
    { name: "Next.js", key: "nextjs" },
    { name: "TypeScript", key: "typescript" },
    { name: "Tailwind CSS", key: "tailwind" },
    { name: "Node.js", key: "nodejs" },
    { name: "Python", key: "python" },
    { name: "FastAPI", key: "fastapi" },
    { name: "PostgreSQL", key: "postgresql" },
    { name: "Shopify", key: "shopify" },
    { name: "WordPress", key: "wordpress" },
  ];

  const frontendSkills = [
    { name: "React", key: "react" },
    { name: "Next.js", key: "nextjs" },
    { name: "TypeScript", key: "typescript" },
    { name: "Tailwind CSS", key: "tailwind" },
    { name: "UI Design", key: "ui design" },
    { name: "Web Applications", key: "web applications" },
  ];

  const backendSkills = [
    { name: "Node.js", key: "nodejs" },
    { name: "Next.js", key: "nextjs" },
    { name: "Express.js", key: "express" },
    { name: "Python", key: "python" },
    { name: "FastAPI", key: "fastapi" },
    { name: "Django", key: "django" },
  ];

  const workflowSkills = [
    { name: "Shopify", key: "shopify" },
    { name: "WordPress", key: "wordpress" },
    { name: "CMS", key: "cms" },
    { name: "Domain Purchase", key: "domain purchase" },
    { name: "Hostings", key: "hostings" },
    { name: "PostgreSQL", key: "postgresql" },
    { name: "MySQL", key: "mysql" },
    { name: "MongoDB", key: "mongodb" },
    { name: "Git", key: "git" },
    { name: "Docker", key: "docker" },
  ];

  return (
    <section id="skills" className="pt-20 pb-16 sm:pt-24 sm:pb-20 scroll-mt-20 relative overflow-hidden bg-[#f6f4f0] text-[#171412] border-t border-[#171412]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* SECTION HEADER */}
        <div className="mb-10 text-left">
          <SpotlightHeading className="font-black text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-[#171412] leading-none">
            TOOLS OF THE <span className="text-[#ff4829]">TRADE</span>
          </SpotlightHeading>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-2.5 mt-3.5 text-xs sm:text-sm text-[#77716e] font-normal"
          >
            <span className="w-2 h-2 rounded-full bg-[#ff4829] inline-block shrink-0" />
            <p>
              A specialized toolkit for building high-performance web applications, fast APIs, and responsive digital products.
            </p>
          </motion.div>

          <div className="w-16 h-1 bg-[#ff4829] rounded-full mt-4" />
        </div>

        {/* TWO-COLUMN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* LEFT COLUMN: CORE STACK CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            onClick={() => setSelectedCard('core')}
            onMouseEnter={() => setHoveredCard('core')}
            onMouseLeave={() => setHoveredCard(null)}
            className={`lg:col-span-5 rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden cursor-pointer transition-all duration-300 bg-[#efe9df] ${
              isCardActive('core')
                ? 'border-2 border-[#ff4829] shadow-md'
                : 'border border-[#171412]/12 hover:border-[#171412]/30'
            }`}
          >
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 pb-5 border-b border-[#171412]/10">
                <div className="flex items-center gap-3 shrink-0">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isCardActive('core')
                      ? 'bg-[#ff4829] border border-[#ff4829] text-white'
                      : 'bg-[#f6f4f0] border border-[#171412]/12 text-[#77716e]'
                  }`}>
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m12 2 10 5-10 5-10-5Z"/>
                      <path d="m2 12 10 5 10-5"/>
                      <path d="m2 17 10 5 10-5"/>
                    </svg>
                  </div>
                  <h3 className="font-black text-2xl sm:text-3xl text-[#171412] tracking-tight uppercase whitespace-nowrap leading-none">
                    CORE STACK
                  </h3>
                </div>

                <div className="hidden sm:block h-4 w-[1px] bg-[#171412]/15 shrink-0" />

                <p className="text-xs text-[#77716e] leading-snug">
                  The primary technologies I use to build, develop and deliver projects.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5 mt-6">
                {coreStack.map((tech, idx) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#f6f4f0] border border-[#171412]/10 hover:border-[#ff4829] transition-all duration-200 group cursor-default"
                  >
                    <div className="w-6 h-6 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-200">
                      <TechIcon name={tech.name} className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold text-[#171412] tracking-wide truncate">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: 3 STACKED CARDS */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4 sm:gap-5">
            {/* 1. FRONTEND & UI DESIGN */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              onClick={() => setSelectedCard('frontend')}
              onMouseEnter={() => setHoveredCard('frontend')}
              onMouseLeave={() => setHoveredCard(null)}
              className={`rounded-2xl p-5 sm:p-6 transition-all duration-300 cursor-pointer relative overflow-hidden bg-[#efe9df] ${
                isCardActive('frontend')
                  ? 'border-2 border-[#ff4829] shadow-md'
                  : 'border border-[#171412]/12 hover:border-[#171412]/30'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 pb-3.5 border-b border-[#171412]/10">
                <div className="flex items-center gap-2.5 shrink-0">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isCardActive('frontend')
                      ? 'bg-[#ff4829] border border-[#ff4829] text-white'
                      : 'bg-[#f6f4f0] border border-[#171412]/12 text-[#77716e]'
                  }`}>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="14" x="2" y="3" rx="2"/>
                      <line x1="8" x2="16" y1="21" y2="21"/>
                      <line x1="12" x2="12" y1="17" y2="21"/>
                    </svg>
                  </div>
                  <h4 className="font-black text-lg sm:text-xl text-[#171412] tracking-tight uppercase whitespace-nowrap leading-none">
                    FRONTEND EXPERIENCE
                  </h4>
                </div>

                <div className="hidden sm:block h-3.5 w-[1px] bg-[#171412]/15 shrink-0" />

                <p className="text-xs text-[#77716e] leading-snug">
                  Building responsive, modern and user-friendly interfaces.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 sm:gap-3 mt-4">
                {frontendSkills.map((tech, idx) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#f6f4f0] border border-[#171412]/10 hover:border-[#ff4829] transition-all duration-200 group cursor-default"
                  >
                    <div className="w-5 h-5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-200">
                      <TechIcon name={tech.name} className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-[#171412]">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* 2. BACKEND & APIS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              onClick={() => setSelectedCard('backend')}
              onMouseEnter={() => setHoveredCard('backend')}
              onMouseLeave={() => setHoveredCard(null)}
              className={`rounded-2xl p-5 sm:p-6 transition-all duration-300 cursor-pointer relative overflow-hidden bg-[#efe9df] ${
                isCardActive('backend')
                  ? 'border-2 border-[#ff4829] shadow-md'
                  : 'border border-[#171412]/12 hover:border-[#171412]/30'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 pb-3.5 border-b border-[#171412]/10">
                <div className="flex items-center gap-2.5 shrink-0">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isCardActive('backend')
                      ? 'bg-[#ff4829] border border-[#ff4829] text-white'
                      : 'bg-[#f6f4f0] border border-[#171412]/12 text-[#77716e]'
                  }`}>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="16 18 22 12 16 6"/>
                      <polyline points="8 6 2 12 8 18"/>
                    </svg>
                  </div>
                  <h4 className="font-black text-lg sm:text-xl text-[#171412] tracking-tight uppercase whitespace-nowrap leading-none">
                    BACKEND & APIS
                  </h4>
                </div>

                <div className="hidden sm:block h-3.5 w-[1px] bg-[#171412]/15 shrink-0" />

                <p className="text-xs text-[#77716e] leading-snug">
                  Developing robust APIs and scalable application logic.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 sm:gap-3 mt-4">
                {backendSkills.map((tech, idx) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#f6f4f0] border border-[#171412]/10 hover:border-[#ff4829] transition-all duration-200 group cursor-default"
                  >
                    <div className="w-5 h-5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-200">
                      <TechIcon name={tech.name} className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-[#171412]">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* 3. DATA, CMS & WORKFLOW */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              onClick={() => setSelectedCard('workflow')}
              onMouseEnter={() => setHoveredCard('workflow')}
              onMouseLeave={() => setHoveredCard(null)}
              className={`rounded-2xl p-5 sm:p-6 transition-all duration-300 cursor-pointer relative overflow-hidden bg-[#efe9df] ${
                isCardActive('workflow')
                  ? 'border-2 border-[#ff4829] shadow-md'
                  : 'border border-[#171412]/12 hover:border-[#171412]/30'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 pb-3.5 border-b border-[#171412]/10">
                <div className="flex items-center gap-2.5 shrink-0">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isCardActive('workflow')
                      ? 'bg-[#ff4829] border border-[#ff4829] text-white'
                      : 'bg-[#f6f4f0] border border-[#171412]/12 text-[#77716e]'
                  }`}>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <ellipse cx="12" cy="5" rx="9" ry="3"/>
                      <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/>
                      <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/>
                    </svg>
                  </div>
                  <h4 className="font-black text-lg sm:text-xl text-[#171412] tracking-tight uppercase whitespace-nowrap leading-none">
                    DATA, CMS & WORKFLOW
                  </h4>
                </div>

                <div className="hidden sm:block h-3.5 w-[1px] bg-[#171412]/15 shrink-0" />

                <p className="text-xs text-[#77716e] leading-snug">
                  Managing data, content, domains, hosting and deployment workflows.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 sm:gap-3 mt-4">
                {workflowSkills.map((tech, idx) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: idx * 0.03 }}
                    className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#f6f4f0] border border-[#171412]/10 hover:border-[#ff4829] transition-all duration-200 group cursor-default"
                  >
                    <div className="w-5 h-5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-200">
                      <TechIcon name={tech.name} className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-[#171412]">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* BOTTOM CAPSULE: CURRENTLY EXPLORING */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          onClick={() => setSelectedCard('exploring')}
          onMouseEnter={() => setHoveredCard('exploring')}
          onMouseLeave={() => setHoveredCard(null)}
          className={`mt-6 rounded-2xl px-6 py-4 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 transition-all duration-300 text-center sm:text-left cursor-pointer relative overflow-hidden bg-[#efe9df] ${
            isCardActive('exploring')
              ? 'border-2 border-[#ff4829] shadow-md'
              : 'border border-[#171412]/12 hover:border-[#171412]/30'
          }`}
        >
          <div className="flex items-center gap-2.5 shrink-0">
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
              isCardActive('exploring')
                ? 'bg-[#ff4829] border border-[#ff4829] text-white'
                : 'bg-[#f6f4f0] border border-[#171412]/12 text-[#77716e]'
            }`}>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
              </svg>
            </div>
            <span className="font-black text-base sm:text-lg tracking-tight text-[#171412] uppercase whitespace-nowrap leading-none">
              CURRENTLY EXPLORING
            </span>
          </div>

          <div className="hidden sm:block h-3.5 w-[1px] bg-[#171412]/15 shrink-0" />

          <p className="text-xs text-[#77716e] leading-relaxed">
            Continuously learning, improving and exploring new possibilities with modern web technologies.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
