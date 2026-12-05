import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Plus,
  Minus,
  Code2,
  Users,
  Palette,
  ShoppingBag,
  Search,
  Smartphone,
  Eye
} from 'lucide-react';
import SpotlightHeading from '../ui/SpotlightHeading';

const ACCORDION_ITEMS = [
  {
    number: '01',
    title: 'What I Build',
    content:
      'Full-stack web applications, mobile interfaces, institutional portals, custom CMS platforms and e-commerce websites.',
  },
  {
    number: '02',
    title: 'How I Work',
    content:
      'Understanding requirements, planning architecture, designing interfaces, developing features, testing and deployment.',
  },
  {
    number: '03',
    title: 'What Drives Me',
    content:
      'Solving real-world problems, exploring emerging technologies and growing as a developer and team leader.',
  },
  {
    number: '04',
    title: 'Beyond the Screen',
    content:
      'Travelling, gaming, discovering creative ideas and exploring the intersection of design and technology.',
  },
];

const CAPABILITY_PILLS = [
  { label: 'Web Applications', icon: Code2 },
  { label: 'Team Leadership & Client Coordination', icon: Users },
  { label: 'UI/UX & Mobile Interfaces', icon: Smartphone },
  { label: 'Shopify & CMS', icon: ShoppingBag },
  { label: 'Technical SEO', icon: Search },
  { label: 'Product Craft', icon: Palette },
];

export default function TheFullStory() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="about"
      className="relative z-20 py-14 sm:py-20 bg-[#f6f4f0] text-[#171412] border-t border-[#171412]/10 overflow-hidden scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* MAIN 2-COLUMN BALANCED SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Heading, Bio, Capability Pills */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between text-left w-full"
          >
            <div>
              <SpotlightHeading className="font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#171412] leading-[1.02] mb-6">
                THE PERSON BEHIND <br />
                <span className="text-[#ff4829]">THE PIXELS.</span>
              </SpotlightHeading>

              <div className="space-y-4 text-[#171412]/85 text-sm sm:text-base leading-relaxed text-justify mb-8 w-full font-normal">
                <p>
                  Hi, I am <span className="font-bold text-[#ff4829]">Nandhakumar</span>, a Web Application Developer working across frontend, backend, and CMS platforms. From crafting responsive interfaces to developing web applications, managing websites, and handling deployment, I take care of the complete web development process.
                </p>
                <p>
                  My technical toolkit includes HTML, CSS, Tailwind CSS, JavaScript, React.js, Next.js, NestJS, Python FastAPI, and Node.js, along with WordPress, Shopify, Git, domain management, hosting, and website maintenance.
                </p>
                <p>
                  I enjoy turning complex requirements into practical, functional, and well-crafted digital solutions.
                </p>
              </div>
            </div>

            {/* Highlighted Keywords */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {CAPABILITY_PILLS.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#efe9df] border border-[#171412]/12 text-[#171412] text-xs font-mono font-medium hover:border-[#ff4829] transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-[#ff4829]" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Accordion + Resume Overview Box */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 w-full flex flex-col justify-between gap-5"
          >
            {/* Accordion Items */}
            <div className="space-y-3">
              {ACCORDION_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;

                return (
                  <div
                    key={item.number}
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? 'bg-[#efe9df] border-[#ff4829] shadow-sm'
                        : 'bg-[#efe9df]/60 border-[#171412]/12 hover:border-[#171412]/30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`font-mono text-xs sm:text-sm font-bold tracking-wider ${
                            isOpen ? 'text-[#ff4829]' : 'text-[#77716e]'
                          }`}
                        >
                          {item.number}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-[#171412] tracking-tight">
                          {item.title}
                        </h3>
                      </div>

                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center border transition-colors shrink-0 ${
                          isOpen
                            ? 'bg-[#ff4829] border-[#ff4829] text-white'
                            : 'bg-[#f6f4f0] border-[#171412]/15 text-[#171412]'
                        }`}
                      >
                        {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-4 pl-12 sm:pl-14 text-xs sm:text-sm leading-relaxed text-[#77716e]">
                            {item.content}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Resume Overview Card Inside Right Column */}
            <div className="bg-[#efe9df] border border-[#171412]/12 rounded-2xl p-5 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-left space-y-1">
                  <h3 className="text-lg sm:text-xl text-[#171412] font-bold tracking-tight">
                    Every episode, on one page.
                  </h3>
                  <p className="text-xs text-[#77716e] leading-relaxed">
                    All stories, coding, projects, work experience and certifications — review online or download an authentic copy to take with you.
                  </p>
                </div>
              </div>

              {/* Single View Resume Button */}
              <div>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-6 rounded-full font-mono font-bold text-xs tracking-wider uppercase bg-[#171412] text-[#f6f4f0] hover:bg-[#ff4829] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>View Resume</span>
                </a>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-3 text-center pt-4 border-t border-[#171412]/10">
                <div className="p-2.5 rounded-xl bg-[#f6f4f0] border border-[#171412]/10">
                  <div className="text-lg sm:text-xl font-black text-[#171412] font-mono">1+</div>
                  <div className="text-[10px] text-[#77716e] font-mono uppercase tracking-wider mt-0.5">Years Exp</div>
                </div>

                <div className="p-2.5 rounded-xl bg-[#f6f4f0] border border-[#171412]/10">
                  <div className="text-lg sm:text-xl font-black text-[#ff4829] font-mono">6+</div>
                  <div className="text-[10px] text-[#77716e] font-mono uppercase tracking-wider mt-0.5">Projects</div>
                </div>

                <div className="p-2.5 rounded-xl bg-[#f6f4f0] border border-[#171412]/10">
                  <div className="text-lg sm:text-xl font-black text-[#171412] font-mono">100%</div>
                  <div className="text-[10px] text-[#77716e] font-mono uppercase tracking-wider mt-0.5">Quality</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
