import React from 'react';
import { motion } from 'framer-motion';
import {
  Target,
  Brain,
  TrendingUp,
  Heart,
  Code2,
  Layers,
  Rocket,
  Eye,
  Download
} from 'lucide-react';
import SpotlightHeading from '../ui/SpotlightHeading';

export default function TheFullStory() {
  const cards = [
    {
      title: "My Focus",
      icon: Target,
      desc: "Frontend, Backend Development, CMS Platforms and E-commerce Solutions."
    },
    {
      title: "My Approach",
      icon: Brain,
      desc: "Clean Code, Modern Interfaces, Practical Thinking and Reliable Solutions."
    },
    {
      title: "My Goal",
      icon: TrendingUp,
      desc: "To build useful digital products, solve real-world challenges and continuously evolve with technology."
    },
    {
      title: "Beyond Code",
      icon: Heart,
      desc: "Exploring new technologies, travelling, gaming and discovering creative ideas."
    }
  ];

  return (
    <section id="about" className="relative z-20 py-14 sm:py-20 bg-[#f6f4f0] text-[#171412] border-t border-[#171412]/10 overflow-hidden scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* MAIN 2-COLUMN SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start text-left w-full"
          >
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#ff4829] mb-3 font-medium">
              ≡ Chapter 01 · About
            </div>

            <SpotlightHeading className="font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#171412] leading-[1.02] mb-6">
              THE PERSON BEHIND <br />
              <span className="text-[#ff4829]">THE PIXELS</span>
            </SpotlightHeading>

            <div className="space-y-4 text-[#171412]/80 text-sm sm:text-base leading-relaxed text-justify mb-8 w-full max-w-xl font-normal">
              <p>
                Hi, I am{' '}
                <span className="font-bold text-[#ff4829]">Nandhakumar</span>
                , a Web Application Developer working across frontend, backend, and CMS platforms. From crafting responsive interfaces to developing web applications, managing websites, and handling deployment, I take care of the complete web development process.
              </p>
              <p>
                My technical toolkit includes HTML, CSS, Tailwind CSS, JavaScript, React.js, Next.js, NestJS, Python FastAPI, and Node.js, along with WordPress, Shopify, Git, domain management, hosting, and website maintenance.
              </p>
              <p>
                I enjoy turning complex requirements into practical, functional, and well-crafted digital solutions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2">
              <div className="flex items-center gap-2 text-[#171412] text-sm font-semibold tracking-wide">
                <Code2 className="w-4 h-4 text-[#ff4829]" />
                <span>Build</span>
              </div>
              <div className="w-[1px] h-4 bg-[#171412]/20" />
              <div className="flex items-center gap-2 text-[#171412] text-sm font-semibold tracking-wide">
                <Layers className="w-4 h-4 text-[#ff4829]" />
                <span>Create</span>
              </div>
              <div className="w-[1px] h-4 bg-[#171412]/20" />
              <div className="flex items-center gap-2 text-[#171412] text-sm font-semibold tracking-wide">
                <Rocket className="w-4 h-4 text-[#ff4829]" />
                <span>Improve</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 4 Cards in 2x2 Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 w-full"
          >
            {cards.map((card, idx) => {
              const Icon = card.icon;

              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
                  whileHover={{ y: -4 }}
                  className="group relative p-6 sm:p-7 rounded-2xl bg-[#efe9df] border border-[#171412]/12 hover:border-[#ff4829] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-start"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-xl bg-[#f6f4f0] border border-[#171412]/12 flex items-center justify-center text-[#ff4829] group-hover:bg-[#ff4829] group-hover:text-white group-hover:border-[#ff4829] transition-colors">
                      <Icon size={18} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-[#171412] tracking-tight group-hover:text-[#ff4829] transition-colors">
                      {card.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#77716e] font-normal">
                    {card.desc}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* RESUME OVERVIEW BANNER */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-16 bg-[#efe9df] border border-[#171412]/12 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-2 text-left">
              <h3 className="text-2xl sm:text-3xl text-[#171412] font-bold tracking-tight leading-snug">
                Every episode, on one page.
              </h3>
              <p className="text-xs sm:text-sm text-[#77716e] leading-relaxed max-w-xl">
                All stories, coding, projects, work experience and certifications — review online or download an authentic copy to take with you.
              </p>
            </div>

            <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-6 rounded-full font-mono font-bold text-xs tracking-wider uppercase bg-[#171412] text-[#f6f4f0] hover:bg-[#ff4829] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>View Resume</span>
              </a>

              <a
                href="/resume.pdf"
                download="Nandhakumar_Resume.pdf"
                className="py-3.5 px-6 rounded-full font-mono font-bold text-xs tracking-wider uppercase bg-[#f6f4f0] border border-[#171412]/20 hover:border-[#ff4829] text-[#171412] hover:text-[#ff4829] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="lg:col-span-3 grid grid-cols-3 gap-3 text-center border-t lg:border-t-0 lg:border-l border-[#171412]/12 pt-4 lg:pt-0 lg:pl-6">
              <div className="p-3 rounded-xl bg-[#f6f4f0] border border-[#171412]/10">
                <div className="text-xl sm:text-2xl font-black text-[#171412] font-mono">1+</div>
                <div className="text-[10px] text-[#77716e] font-mono uppercase tracking-wider mt-0.5">Years Exp</div>
              </div>

              <div className="p-3 rounded-xl bg-[#f6f4f0] border border-[#171412]/10">
                <div className="text-xl sm:text-2xl font-black text-[#ff4829] font-mono">6+</div>
                <div className="text-[10px] text-[#77716e] font-mono uppercase tracking-wider mt-0.5">Projects</div>
              </div>

              <div className="p-3 rounded-xl bg-[#f6f4f0] border border-[#171412]/10">
                <div className="text-xl sm:text-2xl font-black text-[#171412] font-mono">100%</div>
                <div className="text-[10px] text-[#77716e] font-mono uppercase tracking-wider mt-0.5">Quality</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
