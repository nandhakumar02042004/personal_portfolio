import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { workExperience } from '../../data/experience';
import SpotlightHeading from '../ui/SpotlightHeading';

export default function Experience() {
  return (
    <section id="experience" className="py-14 sm:py-20 bg-[#f6f4f0] text-[#171412] border-t border-[#171412]/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 text-left">
          <div>
            <SpotlightHeading className="font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#171412]">
              WORK <span className="text-[#ff4829]">EXPERIENCE</span>
            </SpotlightHeading>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xs sm:text-sm max-w-md text-[#77716e] leading-relaxed font-normal"
          >
            Professional journey building real-world web applications, production systems, and client solutions.
          </motion.p>
        </div>

        {/* Timeline Layout */}
        <div className="relative pl-6 sm:pl-10 space-y-10 before:absolute before:left-2 sm:before:left-3 before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-[#ff4829] before:via-[#171412]/20 before:to-transparent">
          {workExperience.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="relative group"
            >
              {/* Node Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-2 w-4 h-4 rounded-full bg-[#f6f4f0] border-2 border-[#ff4829] group-hover:scale-125 group-hover:bg-[#ff4829] transition-all" />

              {/* Experience Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-[#efe9df] border border-[#171412]/12 hover:border-[#ff4829] transition-all duration-300 relative overflow-hidden">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4 pb-4 border-b border-[#171412]/10">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171412] mb-1">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
                      <span className="text-[#ff4829]">{exp.company}</span>
                      {exp.location && (
                        <span className="inline-flex items-center gap-1 text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#f6f4f0] border border-[#171412]/12 text-[#77716e]">
                          <MapPin size={12} className="text-[#ff4829]" />
                          <span>{exp.location}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-3 py-1 rounded-full bg-[#f6f4f0] text-[#171412] border border-[#171412]/15 shrink-0 self-start md:self-auto">
                    <Calendar size={13} className="text-[#ff4829]" />
                    <span>{exp.period}</span>
                  </span>
                </div>

                {exp.desc && (
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#171412]/80 mb-5 font-normal">
                    {exp.desc}
                  </p>
                )}

                {exp.bullets && exp.bullets.length > 0 && (
                  <ul className="space-y-2.5">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 text-[#77716e]"
                      >
                        <CheckCircle2 size={16} className="text-[#ff4829] mt-0.5 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
