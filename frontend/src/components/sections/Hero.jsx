import React from 'react';
import Elias from '@/components/ui/elias-author-hero';
import { profileData } from '../../data/profile';

const featuredBooks = [
  {
    label: 'Featured Build 01',
    title: 'Knowledge Institute of Technology',
    coverLines: ['Knowledge', 'Institute of', 'Technology'],
    topics: ['React', 'FastAPI', 'PostgreSQL'],
    art: 'sunrise',
    colors: { cover: '#F4DFC8', type: '#1A1614', spine: '#E8C5A0' },
    chapter: 'Case Study 01',
    chapterTitle: 'Institutional CMS & Portal',
    text: 'Dynamic content management, SEO-optimized architecture, and a secure role-based admin dashboard for an engineering institution.'
  },
  {
    label: 'Featured Build 02',
    title: 'Kongu Engineering College',
    coverLines: ['Kongu', 'Engineering', 'College'],
    topics: ['React.js', 'FastAPI', 'Tailwind'],
    art: 'lamp',
    colors: { cover: '#DCE8E2', type: '#15201B', spine: '#BBD1C6' },
    chapter: 'Case Study 02',
    chapterTitle: 'Enterprise Academic Portal',
    text: 'High-traffic academic portal featuring alumni management, search modules, department portals, and a custom administrative CMS.'
  },
  {
    label: 'Featured Build 03',
    title: 'Kongu Naturopathy College',
    coverLines: ['Kongu', 'Naturopathy', 'College'],
    topics: ['React.js', 'Python', 'CMS'],
    art: 'path',
    colors: { cover: '#E6DFF2', type: '#1E1829', spine: '#CBBDE3' },
    chapter: 'Case Study 03',
    chapterTitle: 'Healthcare & Education Platform',
    text: 'Responsive UI with course management, treatment service showcases, and streamlined administrative workflows.'
  }
];

export default function Hero() {
  return (
    <section id="home" className="relative pt-16 sm:pt-20">
      <Elias
        name={{ first: 'Nandha', last: 'Kumar' }}
        intro={{
          roles: [profileData.role, 'UI & CMS Specialist'],
          headline: ['Building modern', 'web & mobile', 'experiences.'],
          description: profileData.bio
        }}
        portrait={{
          src: '/profie.png',
          alt: 'Nandhakumar - Full-Stack Developer',
          width: 1122,
          height: 1402
        }}
        books={featuredBooks}
        bookCard={{
          href: '#projects',
          open: 'Read case study',
          close: 'Close & next project',
          folio: '01'
        }}
        socialLinks={[
          { label: 'GitHub', href: profileData.github },
          { label: 'LinkedIn', href: profileData.linkedin },
          { label: 'Email', href: `mailto:${profileData.email}` },
          { label: 'Resume', href: profileData.resumeUrl }
        ]}
        splash={{
          drawAt: 0.05,
          drawDuration: 0.5,
          floodAt: 0.45,
          floodDuration: 0.45,
          openAt: 0.9,
          openDuration: 0.65,
          fontTimeout: 0.8
        }}
      />
    </section>
  );
}
