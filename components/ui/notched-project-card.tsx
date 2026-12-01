"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * NotchedProjectCard
 *
 * A project card whose cover has a rounded notch bitten out of its
 * bottom-right corner, with the "open" arrow nested inside it. The cut is
 * concentric with the arrow disc, and filleted where it meets the cover's
 * edges, so the cover curves into it instead of ending on a point.
 *
 * The notch is drawn by three layers painted in the colour of the surface
 * BEHIND the card (`surface`, the page background by default). Put the card
 * on a different background and pass that colour, or the notch shows.
 *
 * Optional extras:
 * - `images`: optional array of images for an automatic slideshow inside the cover.
 * - `screen`: a product screen layered over the cover photo. The photo holds
 *   still and the screen grows on hover, so the card gains depth instead of
 *   just zooming.
 * - `monochrome`: the cover sits in black and white and takes its colours
 *   back on hover or keyboard focus.
 */

export interface NotchedProjectCardProps {
  href: string;
  title: string;
  description?: string;
  /** cover photograph */
  image: string;
  /** optional slideshow images; cycles automatically when length > 1 */
  images?: string[];
  imageAlt?: string;
  /** a pill at the top of the cover, e.g. the year */
  badge?: string;
  tags?: string[];
  /** a product screen over the photo (transparent PNG/WebP works best) */
  screen?: { src: string; alt: string; className?: string };
  /** a dark wash between the photo and the screen, 0 to 1 */
  dim?: number;
  monochrome?: boolean;
  /** the colour behind the card; the notch is painted in it */
  surface?: string;
  /** the arrow disc's fill on hover (any CSS colour); defaults to the theme's primary */
  accent?: string;
  /** the arrow's colour on that fill; pick one that contrasts with `accent` */
  accentForeground?: string;
  /** optional click handler (e.g. to open gallery modal) */
  onCardClick?: (e: React.MouseEvent<HTMLAnchorElement>, currentSlideIndex: number) => void;
  className?: string;
}

const DISC = 46; // the arrow disc, px
const BLOCK = 58; // the notch block, px (radius = BLOCK - DISC / 2)
const FILLET = 22; // the curve where the cut meets the cover's edges, px

export function NotchedProjectCard({
  href,
  title,
  description,
  image,
  images = [],
  imageAlt = "",
  badge,
  tags = [],
  screen,
  dim = screen ? 0.45 : 0,
  monochrome = false,
  surface = "var(--color-background)",
  accent,
  accentForeground = "#0a0a0a",
  onCardClick,
  className,
}: NotchedProjectCardProps) {
  const slides = images.length > 0 ? images : [image];
  const [slideIndex, setSlideIndex] = React.useState(0);
  const [hovered, setHovered] = React.useState(false);

  React.useEffect(() => {
    if (hovered || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [hovered, slides.length]);

  const tone = monochrome
    ? "grayscale transition-[filter,transform,opacity] duration-500 group-hover:grayscale-0 group-focus-visible:grayscale-0"
    : "transition-[transform,opacity] duration-500";

  return (
    <a
      href={href}
      target={href && href !== "#" ? "_blank" : undefined}
      rel={href && href !== "#" ? "noreferrer" : undefined}
      onClick={(e) => onCardClick?.(e, slideIndex)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "group flex flex-col rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background",
        className,
      )}
    >
      <div className="relative">
        {/* the cover */}
        <div className="relative h-[340px] sm:h-[380px] lg:h-[420px] overflow-hidden rounded-[28px] bg-neutral-900">
          {slides.map((src, idx) => (
            <img
              key={`${src}-${idx}`}
              src={src}
              alt={screen ? "" : `${imageAlt || title} ${idx + 1}`}
              className={cn(
                "absolute inset-0 h-full w-full object-cover object-top",
                tone,
                !screen && "group-hover:scale-[1.04]",
                idx === slideIndex ? "opacity-100 z-[1]" : "opacity-0 z-0",
              )}
            />
          ))}
          {dim > 0 && (
            <div aria-hidden className="absolute inset-0 z-[2]" style={{ backgroundColor: `rgb(0 0 0 / ${dim})` }} />
          )}
          {screen && (
            <img
              src={screen.src}
              alt={screen.alt}
              className={cn(
                "absolute bottom-0 right-0 z-[3] w-[82%] origin-bottom-right drop-shadow-[0_18px_40px_rgba(0,0,0,0.5)] group-hover:scale-[1.07]",
                tone,
                screen.className,
              )}
            />
          )}
          {badge && (
            <div className="pointer-events-none absolute inset-x-0 top-0 z-[4] flex justify-center pt-4">
              <span className="rounded-full border border-white/40 bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                {badge}
              </span>
            </div>
          )}
          {slides.length > 1 && (
            <div className="pointer-events-none absolute bottom-3 left-4 z-[4] flex items-center gap-1.5">
              {slides.map((_, idx) => (
                <span
                  key={idx}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    idx === slideIndex ? "w-5 bg-white" : "w-1.5 bg-white/40",
                  )}
                />
              ))}
            </div>
          )}
        </div>

        {/* the notch: a block with a concave corner, and a fillet at each
            end where the cut meets the cover's right and bottom edges */}
        <div
          aria-hidden
          className="absolute bottom-0 right-0 z-[5]"
          style={{ width: BLOCK, height: BLOCK, borderTopLeftRadius: BLOCK - DISC / 2, background: surface }}
        />
        {[
          { bottom: BLOCK, right: 0 },
          { bottom: 0, right: BLOCK },
        ].map((pos, i) => (
          <div
            key={i}
            aria-hidden
            className="absolute z-[5]"
            style={{
              ...pos,
              width: FILLET,
              height: FILLET,
              background: `radial-gradient(circle at top left, transparent ${FILLET - 0.5}px, ${surface} ${FILLET}px)`,
            }}
          />
        ))}

        {/* the arrow, nested in the notch */}
        <span
          aria-hidden
          className={cn(
            "absolute bottom-0 right-0 z-[6] flex items-center justify-center rounded-full bg-neutral-800 text-white transition-[background-color,color,transform] duration-300 group-hover:scale-105",
            accent
              ? "group-hover:bg-[var(--card-accent)] group-hover:text-[var(--card-accent-fg)]"
              : "group-hover:bg-[#ff4829] group-hover:text-white",
          )}
          style={
            {
              width: DISC,
              height: DISC,
              "--card-accent": accent,
              "--card-accent-fg": accentForeground,
            } as React.CSSProperties
          }
        >
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>

      <h3 className="mt-5 text-2xl font-medium tracking-tight text-white">{title}</h3>
      {description && <p className="mt-2 text-sm leading-relaxed text-neutral-400">{description}</p>}
      {tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((t, i) => (
            <li
              key={`${t}-${i}`}
              className="rounded-md bg-neutral-900 border border-white/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-300"
            >
              {t}
            </li>
          ))}
        </ul>
      )}
    </a>
  );
}

export default NotchedProjectCard;
