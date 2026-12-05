import React from 'react';
import { motion } from 'framer-motion';
import { NotchedProjectCard } from '@/components/ui/notched-project-card';
import SpotlightHeading from '../ui/SpotlightHeading';
import { featuredProjects } from '../../data/projects';

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 sm:py-24 scroll-mt-20 relative overflow-hidden bg-[#0a0a0a] text-white border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        {/* SECTION HEADER (Centered, no Episode 03 or View All) */}
        <div className="w-full text-center mb-12 sm:mb-14 pb-6 border-b border-white/10">
          <SpotlightHeading
            strokeColor="#ff4829"
            className="font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-white leading-none"
          >
            FEATURED <span className="text-[#ff4829]">PROJECTS</span>
          </SpotlightHeading>
        </div>

        {/* 3-COLUMN NOTCHED PROJECT CARDS WITH AUTOMATIC SLIDESHOW */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-12 lg:gap-x-8"
        >
          {featuredProjects.map((project) => (
            <NotchedProjectCard
              key={project.id}
              href={project.liveUrl || '#'}
              title={project.title}
              description={project.description}
              image={project.image}
              images={project.images}
              tags={project.tags}
              surface="#0a0a0a"
              accent="#ff4829"
              accentForeground="#ffffff"
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
