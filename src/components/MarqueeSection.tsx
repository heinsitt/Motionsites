import { useEffect, useRef, useState } from 'react';
import { MARQUEE_IMAGES } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

const ROW_1_IMAGES = MARQUEE_IMAGES.slice(0, 11);
const ROW_2_IMAGES = MARQUEE_IMAGES.slice(11);

const ROW_1_TRIPLED = [...ROW_1_IMAGES, ...ROW_1_IMAGES, ...ROW_1_IMAGES];
const ROW_2_TRIPLED = [...ROW_2_IMAGES, ...ROW_2_IMAGES, ...ROW_2_IMAGES];

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateOffset = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const computed = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(computed);
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateOffset);
    };

    updateOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateOffset, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateOffset);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Featured 3D Motion Showcase"
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div className="flex justify-center overflow-visible">
          <div
            className="flex gap-3 w-max"
            style={{
              transform: `translateX(${offset - 200}px)`,
              willChange: 'transform',
            }}
          >
            {ROW_1_TRIPLED.map((src, idx) => (
              <ResilientImage
                key={`row1-${idx}`}
                src={src}
                alt={`3D visual project preview ${(idx % ROW_1_IMAGES.length) + 1}`}
                loading="lazy"
                fallbackLabel="3D Showcase"
                className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover bg-[#141414]"
              />
            ))}
          </div>
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div className="flex justify-center overflow-visible">
          <div
            className="flex gap-3 w-max"
            style={{
              transform: `translateX(${-(offset - 200)}px)`,
              willChange: 'transform',
            }}
          >
            {ROW_2_TRIPLED.map((src, idx) => (
              <ResilientImage
                key={`row2-${idx}`}
                src={src}
                alt={`3D visual project preview ${ROW_1_IMAGES.length + (idx % ROW_2_IMAGES.length) + 1}`}
                loading="lazy"
                fallbackLabel="3D Showcase"
                className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover bg-[#141414]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
