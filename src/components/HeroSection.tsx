import { HERO_PORTRAIT_URL } from '../data/portfolio';
import { ContactButton } from './Buttons';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenContact: () => void;
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  return (
    <section
      className="relative h-screen min-h-[640px] flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Top area: Navbar + Massive Heading */}
      <div className="relative z-20 flex flex-col">
        <FadeIn delay={0} y={-20} as="header">
          <nav
            aria-label="Primary Navigation"
            className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
          >
            <a
              href="#about"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 hover:opacity-70 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] rounded-sm"
            >
              About
            </a>
            <a
              href="#services"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 hover:opacity-70 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] rounded-sm"
            >
              Price
            </a>
            <a
              href="#projects"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 hover:opacity-70 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] rounded-sm"
            >
              Projects
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 cursor-pointer bg-transparent border-0 hover:opacity-70 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] rounded-sm"
            >
              Contact
            </button>
          </nav>
        </FadeIn>

        <div className="overflow-hidden px-4 sm:px-6 md:px-10">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[9.5vw] sm:text-[10.5vw] md:text-[11.2vw] lg:text-[11.8vw] mt-6 sm:mt-4 md:-mt-5 select-none">
              Hi, i&rsquo;m hein sitt
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Centered Magnetic 3D Portrait */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] pointer-events-auto">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="w-full"
          >
            <ResilientImage
              src={HERO_PORTRAIT_URL}
              alt="Hein Sitt 3D creator portrait"
              loading="eager"
              fallbackLabel="Hein Sitt · 3D Creator"
              className="w-full h-auto block select-none pointer-events-none object-contain"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 gap-4">
        <FadeIn delay={0.35} y={20}>
          <p
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
          >
            a 3d creator driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
}
