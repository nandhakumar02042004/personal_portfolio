import React from 'react';
import { Download } from 'lucide-react';
import Elias from '@/components/ui/elias-author-hero';
import { profileData } from '../../data/profile';

export default function Hero() {
    return (
            <section id="home" className="relative">
                {/* Top-Right Download Resume CTA visible in Hero */}
                <div className="absolute top-6 right-4 sm:top-7 sm:right-6 lg:right-10 z-30">
                    <a
                        href={profileData.resumeUrl}
                        download
                        className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#f6f4f0] bg-[#171412] hover:bg-[#ff4829] transition-colors shadow-sm group cursor-pointer"
                    >
                        <span>Download Resume</span>
                        <Download size={14} className="group-hover:translate-y-0.5 transition-transform stroke-[2.2]" />
                    </a>
                </div>

                <Elias
                    name={{ first: 'Nandha', last: 'Kumar' }}
                    portrait={{
                        src: '/profie.png',
                        alt: 'Nandhakumar - Full-Stack Developer',
                        width: 1122,
                        height: 1402
                    }}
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
