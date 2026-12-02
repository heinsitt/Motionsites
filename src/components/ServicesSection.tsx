import { SERVICES } from '../data/portfolio';
import { FadeIn } from './FadeIn';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-32 md:pb-44"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          >
            Services
          </h2>
        </FadeIn>

        <div className="flex flex-col">
          {SERVICES.map((service, i) => (
            <FadeIn key={service.number} delay={i * 0.1} y={30}>
              <div className="flex items-start sm:items-center gap-6 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12 border-t border-[rgba(12,12,12,0.15)] last:border-b">
                <span
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                  className="font-black leading-none tabular-nums text-[#0C0C0C] shrink-0 select-none"
                >
                  {service.number}
                </span>

                <div className="flex flex-col gap-2 sm:gap-3">
                  <h3
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                    className="font-medium uppercase text-[#0C0C0C] tracking-wide leading-tight"
                  >
                    {service.name}
                  </h3>
                  <p
                    style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                    className="font-light leading-relaxed max-w-2xl text-[#0C0C0C] opacity-60"
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
