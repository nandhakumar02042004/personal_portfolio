import React from 'react';
import { motion } from 'framer-motion';
import { Award, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import SpotlightHeading from '../ui/SpotlightHeading';

export default function Education() {
  return (
    <section id="education" className="py-14 sm:py-20 bg-[#f6f4f0] text-[#171412] border-t border-[#171412]/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 text-left">
          <div>
            <SpotlightHeading className="font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#171412]">
              ACADEMIC <span className="text-[#ff4829]">BACKGROUND</span>
            </SpotlightHeading>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xs sm:text-sm max-w-md text-[#77716e] leading-relaxed font-normal"
          >
            Formal collegiate education, computer application foundations, and professional full-stack engineering certifications.
          </motion.p>
        </div>

        {/* Full-Width Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Card 1: College Degree */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-[#efe9df] border border-[#171412]/12 hover:border-[#ff4829] rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="w-full h-44 sm:h-56 rounded-xl overflow-hidden border border-[#171412]/12 mb-6 relative">
                <img
                  src="/images/collage/BCAS.webp"
                  alt="Bharathidasan College of Arts and Science"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 left-3 text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-[#171412]/85 text-[#f6f4f0] backdrop-blur-md">
                  College Campus
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
                <h3 className="text-xl sm:text-2xl font-bold text-[#171412] tracking-tight">
                  Bharathidasan College of Arts and Science
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[#171412] px-2.5 py-0.5 rounded-full bg-[#f6f4f0] border border-[#171412]/15 shrink-0">
                  <Calendar size={12} className="text-[#ff4829]" />
                  <span>2021 – 2024</span>
                </span>
              </div>

              <div className="text-sm font-semibold text-[#ff4829] mb-2">
                Bachelor of Commerce with Computer Application (B.Com CA)
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[#77716e] font-mono mb-4">
                <MapPin size={13} className="text-[#ff4829]" />
                <span>Erode, Tamil Nadu</span>
              </div>

              <p className="text-xs sm:text-sm text-[#171412]/80 leading-relaxed font-normal mb-5">
                Completed comprehensive 3-year collegiate degree blending commerce systems with computer programming, relational databases (DBMS), web development fundamentals, and computational applications.
              </p>
            </div>

            <div className="pt-4 border-t border-[#171412]/10 flex flex-wrap gap-2">
              {['DBMS & SQL', 'Web Application Basics', 'Programming Logic', 'Business Systems', 'Accounting'].map((tag) => (
                <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#f6f4f0] border border-[#171412]/12 text-[#171412]/80">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Professional Technical Certification */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 bg-[#efe9df] border border-[#171412]/12 hover:border-[#ff4829] rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#f6f4f0] border border-[#171412]/12 flex items-center justify-center text-[#ff4829] mb-6">
                <Award size={26} />
              </div>

              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-mono font-medium tracking-[0.22em] text-[#ff4829] uppercase">
                  Professional Certification
                </span>
                <span className="text-xs font-mono font-medium text-[#77716e]">
                  Certified
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#171412] tracking-tight mb-2">
                Python Fullstack Development
              </h3>

              <div className="text-sm font-semibold text-[#ff4829] mb-3">
                Indra Institute of Education
              </div>

              <p className="text-xs sm:text-sm text-[#171412]/80 leading-relaxed font-normal mb-6">
                Intensive professional development curriculum covering Python, FastAPI, React frontend integration, PostgreSQL relational architecture, RESTful API design, and full-stack software deployment.
              </p>

              <div className="space-y-2.5 mb-6">
                {[
                  'Python Architecture & Object-Oriented Design',
                  'FastAPI Asynchronous Backend APIs',
                  'React.js Component Ecosystem & State',
                  'PostgreSQL Schema Design & Query Optimization'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs sm:text-[13px] text-[#77716e]">
                    <CheckCircle2 size={15} className="text-[#ff4829] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#171412]/10 flex flex-wrap gap-2">
              {['Python', 'FastAPI', 'React.js', 'PostgreSQL', 'REST APIs', 'Git'].map((s) => (
                <span key={s} className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-lg bg-[#f6f4f0] border border-[#171412]/12 text-[#171412]">
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
