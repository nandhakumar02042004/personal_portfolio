import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { ArrowDown, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { profileData } from '../../data/profile';

const ROLE_SLOGANS = [
    {
        role: 'WEB APPLICATION DEVELOPER',
        slogan: 'From Ideas to Digital Experiences.',
    },
    {
        role: 'FULL-STACK DEVELOPER',
        slogan: 'From Pixels to Production.',
    },
    {
        role: 'UI/UX DESIGNER',
        slogan: 'Designing with Purpose and Precision.',
    },
    {
        role: 'CMS DEVELOPER',
        slogan: 'Empowering Content Through Code.',
    },
    {
        role: 'E-COMMERCE DEVELOPER',
        slogan: 'Turning Clicks into Customers.',
    },
    {
        role: 'TECHNICAL SEO SPECIALIST',
        slogan: 'Optimising Performance. Maximising Visibility.',
    },
];

const WHATSAPP_URL =
    'https://wa.me/916383437823?text=Hi%20Nandhakumar!%20%F0%9F%91%8B%20I%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect%20with%20you%20regarding%20a%20project%2C%20opportunity%2C%20or%20collaboration.';

export default function Hero() {
    const heroRef = useRef(null);
    const [spot, setSpot] = useState({ x: 0, y: 0, active: false });
    const [roleIndex, setRoleIndex] = useState(0);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setRoleIndex((prev) => (prev + 1) % ROLE_SLOGANS.length);
        }, 3500);
        return () => window.clearInterval(timer);
    }, []);

    const pointerX = useMotionValue(0);
    const pointerY = useMotionValue(0);
    const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20 });
    const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20 });

    const portraitX = useTransform(smoothX, [-1, 1], [-14, 14]);
    const textX = useTransform(smoothX, [-1, 1], [8, -8]);
    const textY = useTransform(smoothY, [-1, 1], [5, -5]);

    // Page scroll: background DEVELOPER typography gradually expands and fades
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });
    const scrollTextScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
    const scrollTextOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.12]);

    const handleMouseMove = (e) => {
        if (!heroRef.current) return;
        const rect = heroRef.current.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        pointerX.set(nx);
        pointerY.set(ny);
        setSpot({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            active: true,
        });
    };

    const handleMouseLeave = () => {
        pointerX.set(0);
        pointerY.set(0);
        setSpot((prev) => ({ ...prev, active: false }));
    };

    const handleScrollExplore = () => {
        const nextSection = heroRef.current?.nextElementSibling;
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const currentIdentity = ROLE_SLOGANS[roleIndex];
    const spotMask = `radial-gradient(circle ${spot.active ? 150 : 0}px at ${spot.x}px ${spot.y}px, #000 0%, #000 68%, transparent 100%)`;

    return (
        <section
            ref={heroRef}
            id="home"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative min-h-0 sm:min-h-[100svh] pt-16 sm:pt-20 w-full overflow-hidden bg-[#F5F4EF] text-[#171717] flex flex-col justify-between select-none"
        >
            {/* Subtle Studio Top-Light & Soft Floor Reflection */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-56 opacity-75"
                style={{
                    background:
                        'radial-gradient(ellipse 65% 55% at 50% 0%, rgba(255,255,255,0.95) 0%, rgba(239,233,223,0.3) 55%, transparent 100%)',
                }}
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                style={{
                    background:
                        'linear-gradient(to top, rgba(23,23,23,0.07) 0%, rgba(23,23,23,0.015) 50%, transparent 100%)',
                }}
            />

            {/* Top Centre: PORTFOLIO © 2026 */}
            <div className="relative z-30 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-2 sm:pt-3 flex items-center justify-center">
                <motion.p
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="font-mono text-[10px] sm:text-xs tracking-[0.35em] uppercase text-[#77746F]"
                >
                    PORTFOLIO © 2026
                </motion.p>
            </div>

            {/* Center Stage: Giant Outline "DEVELOPER" Behind Centered Portrait */}
            <div className="relative flex-1 flex flex-col sm:flex-row items-center justify-center w-full pt-4 sm:pt-0">
                {/* Right Side: Minimal Vertical Social Icons (Black-fill hover + Floating Tooltips) */}
                <motion.div
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="hidden sm:flex flex-col items-center gap-3 absolute right-4 sm:right-6 lg:right-10 top-1/2 -translate-y-1/2 z-30"
                >
                    <span className="w-[1px] h-8 bg-[#171717]/20" />
                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Let's Chat on WhatsApp"
                        title="Let's Chat on WhatsApp"
                        className="group/wa relative w-9 h-9 rounded-full border border-[#171717]/15 bg-[#F5F4EF]/85 backdrop-blur-sm text-[#171717] hover:bg-[#171717] hover:text-white hover:border-[#171717] flex items-center justify-center transition-all hover:scale-110"
                    >
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.219-1.625-1.219-3.094s.766-2.188 1.047-2.484c.266-.297.594-.375.797-.375h.578c.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.375-.422.5-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.141.281.094 1.75.828 2.047.984.297.141.5.219.578.344.078.125.078.719-.172 1.422z" />
                        </svg>
                        <span className="pointer-events-none absolute right-12 whitespace-nowrap rounded-full bg-[#171717] px-3 py-1 font-mono text-[10px] font-medium tracking-wider text-[#F5F4EF] opacity-0 shadow-md transition-all duration-200 group-hover/wa:opacity-100">
                            Let&apos;s Chat on WhatsApp
                        </span>
                    </a>
                    <a
                        href={`mailto:${profileData.email}`}
                        aria-label="Send an Email"
                        title="Send an Email"
                        className="group/em relative w-9 h-9 rounded-full border border-[#171717]/15 bg-[#F5F4EF]/85 backdrop-blur-sm text-[#171717] hover:bg-[#171717] hover:text-white hover:border-[#171717] flex items-center justify-center transition-all hover:scale-110"
                    >
                        <Mail size={15} />
                        <span className="pointer-events-none absolute right-12 whitespace-nowrap rounded-full bg-[#171717] px-3 py-1 font-mono text-[10px] font-medium tracking-wider text-[#F5F4EF] opacity-0 shadow-md transition-all duration-200 group-hover/em:opacity-100">
                            Send an Email
                        </span>
                    </a>
                    <a
                        href={profileData.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="View on GitHub"
                        title="View on GitHub"
                        className="group/gh relative w-9 h-9 rounded-full border border-[#171717]/15 bg-[#F5F4EF]/85 backdrop-blur-sm text-[#171717] hover:bg-[#171717] hover:text-white hover:border-[#171717] flex items-center justify-center transition-all hover:scale-110"
                    >
                        <GithubIcon className="w-4 h-4" />
                        <span className="pointer-events-none absolute right-12 whitespace-nowrap rounded-full bg-[#171717] px-3 py-1 font-mono text-[10px] font-medium tracking-wider text-[#F5F4EF] opacity-0 shadow-md transition-all duration-200 group-hover/gh:opacity-100">
                            View on GitHub
                        </span>
                    </a>
                    <a
                        href={profileData.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Connect on LinkedIn"
                        title="Connect on LinkedIn"
                        className="group/li relative w-9 h-9 rounded-full border border-[#171717]/15 bg-[#F5F4EF]/85 backdrop-blur-sm text-[#171717] hover:bg-[#171717] hover:text-white hover:border-[#171717] flex items-center justify-center transition-all hover:scale-110"
                    >
                        <LinkedinIcon className="w-4 h-4" />
                        <span className="pointer-events-none absolute right-12 whitespace-nowrap rounded-full bg-[#171717] px-3 py-1 font-mono text-[10px] font-medium tracking-wider text-[#F5F4EF] opacity-0 shadow-md transition-all duration-200 group-hover/li:opacity-100">
                            Connect on LinkedIn
                        </span>
                    </a>
                    <span className="w-[1px] h-8 bg-[#171717]/20" />
                </motion.div>

                {/* Giant Condensed Outline Typography with Scroll Expand/Fade & Smooth Horizontal Reveal */}
                <motion.div
                    style={{ x: textX, y: textY, scale: scrollTextScale, opacity: scrollTextOpacity }}
                    initial={{ opacity: 0, clipPath: 'inset(0% 50% 0% 50%)' }}
                    animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                    transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-10 w-full flex items-center justify-center px-2 sm:px-6 sm:-mt-12"
                >
                    <h1
                        className="font-netflix uppercase text-center leading-[0.84] tracking-[0.015em] whitespace-nowrap"
                        style={{
                            fontSize: 'clamp(4.6rem, 23.5vw, 24rem)',
                            color: 'transparent',
                            WebkitTextStroke: '2px #363636',
                        }}
                    >
                        DEVELOPER
                    </h1>

                    {/* Cursor Spotlight Accent Fill Reveal */}
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 flex items-center justify-center font-netflix uppercase text-center leading-[0.84] tracking-[0.015em] whitespace-nowrap transition-opacity duration-200"
                        style={{
                            fontSize: 'clamp(4.6rem, 23.5vw, 24rem)',
                            color: '#FF4D2E',
                            WebkitMaskImage: spotMask,
                            maskImage: spotMask,
                            opacity: spot.active ? 1 : 0,
                        }}
                    >
                        DEVELOPER
                    </span>
                </motion.div>

                {/* Portrait Standing in Front of Outline Typography */}
                <motion.div
                    style={{ x: portraitX }}
                    initial={{ opacity: 0, y: 36 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none relative -mt-20 sm:mt-0 sm:absolute sm:bottom-0 sm:left-1/2 sm:-translate-x-1/2 z-20 flex justify-center items-end"
                >
                    <img
                        src="/image.png"
                        alt="Nandhakumar D. - Web Application Developer"
                        width={1024}
                        height={1536}
                        fetchPriority="high"
                        className="h-[46svh] sm:h-[70svh] lg:h-[78svh] w-auto max-w-none object-contain drop-shadow-[0_18px_36px_rgba(23,23,23,0.16)]"
                    />
                </motion.div>
            </div>

            {/* Bottom Bar: Static Signature + Rotating Role/Slogan (Left), Scroll Indicator (Centre), Location (Right) */}
            <div className="relative z-30 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-4 pb-6 sm:pt-0 sm:pb-7 flex flex-col sm:flex-row items-center sm:items-end justify-center sm:justify-between gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.25 }}
                    className="w-full sm:w-auto text-center sm:text-left max-w-xs sm:max-w-sm"
                >
                    <p className="font-handwriting text-3xl sm:text-4xl text-[#171717] leading-none mb-1.5">
                        Nandhakumar D.
                    </p>

                    <div className="min-h-[42px] sm:min-h-[46px] flex flex-col justify-center overflow-hidden">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIdentity.role}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <p className="font-mono text-xs sm:text-[13px] font-semibold tracking-[0.16em] uppercase text-[#171717]">
                                    {currentIdentity.role}
                                </p>
                                <p className="font-mono text-[11px] sm:text-xs tracking-[0.06em] text-[#77746F] mt-0.5">
                                    {currentIdentity.slogan}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <span className="block w-7 h-[2px] bg-[#FF4D2E] mt-2 mx-auto sm:mx-0" />

                    {/* Mobile Social Icons Row */}
                    <div className="flex sm:hidden items-center justify-center gap-3 mt-4">
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Let's Chat on WhatsApp"
                            className="w-9 h-9 rounded-full border border-[#171717]/15 bg-white/70 text-[#171717] hover:bg-[#171717] hover:text-white flex items-center justify-center transition-all"
                        >
                            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                                <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.219-1.625-1.219-3.094s.766-2.188 1.047-2.484c.266-.297.594-.375.797-.375h.578c.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.375-.422.5-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.141.281.094 1.75.828 2.047.984.297.141.5.219.578.344.078.125.078.719-.172 1.422z" />
                            </svg>
                        </a>
                        <a
                            href={`mailto:${profileData.email}`}
                            aria-label="Send an Email"
                            className="w-9 h-9 rounded-full border border-[#171717]/15 bg-white/70 text-[#171717] hover:bg-[#171717] hover:text-white flex items-center justify-center transition-all"
                        >
                            <Mail size={15} />
                        </a>
                        <a
                            href={profileData.github}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="View on GitHub"
                            className="w-9 h-9 rounded-full border border-[#171717]/15 bg-white/70 text-[#171717] hover:bg-[#171717] hover:text-white flex items-center justify-center transition-all"
                        >
                            <GithubIcon className="w-4 h-4" />
                        </a>
                        <a
                            href={profileData.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Connect on LinkedIn"
                            className="w-9 h-9 rounded-full border border-[#171717]/15 bg-white/70 text-[#171717] hover:bg-[#171717] hover:text-white flex items-center justify-center transition-all"
                        >
                            <LinkedinIcon className="w-4 h-4" />
                        </a>
                    </div>
                </motion.div>

                {/* Bottom Centre: Animated Scroll Indicator */}
                <motion.button
                    type="button"
                    onClick={handleScrollExplore}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="flex md:absolute md:left-1/2 md:-translate-x-1/2 md:bottom-7 flex-col items-center gap-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[#77746F] hover:text-[#FF4D2E] transition-colors cursor-pointer"
                >
                    <motion.span
                        animate={{ y: [0, 5, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                        className="inline-flex items-center gap-1.5"
                    >
                        <ArrowDown size={13} className="text-[#FF4D2E]" />
                        <span>Scroll to Explore</span>
                    </motion.span>
                </motion.button>

                {/* Bottom Right: Location */}
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.25 }}
                    className="hidden sm:block text-right font-mono text-[11px] sm:text-xs leading-relaxed tracking-[0.18em] uppercase text-[#171717] font-semibold"
                >
                    <p>ERODE, TAMIL NADU</p>
                    <span className="block w-6 h-[2px] bg-[#171717] mt-2 ml-auto" />
                </motion.div>
            </div>
        </section>
    );
}
