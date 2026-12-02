import { ABOUT_DECOR_IMAGES } from '../data/portfolio';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './Buttons';
import { FadeIn } from './FadeIn';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onOpenContact: () => void;
}

const ABOUT_BIO =
  "As a DevOps Engineer, I focus on cloud infrastructure, Kubernetes orchestration, CI/CD automation, and resilient observability pipelines. I enjoy helping engineering teams ship faster with reliable, scalable, and secure production systems. Let's build something rock-solid together!";

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 bg-[#0C0C0C] overflow-hidden"
    >
      {/* Top-Left Decorative 3D Moon */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px] pointer-events-none select-none z-0">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECOR_IMAGES.moon}
            alt="Decorative 3D moon sculpture"
            loading="lazy"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom-Left Decorative 3D Object */}
      <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px] pointer-events-none select-none z-0">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECOR_IMAGES.objectLeft}
            alt="Decorative 3D geometric object"
            loading="lazy"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Top-Right Decorative 3D Lego */}
      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px] pointer-events-none select-none z-0">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECOR_IMAGES.lego}
            alt="Decorative 3D modular block"
            loading="lazy"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom-Right Decorative 3D Group */}
      <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px] pointer-events-none select-none z-0">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <ResilientImage
            src={ABOUT_DECOR_IMAGES.groupRight}
            alt="Decorative 3D sculptural composition"
            loading="lazy"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_BIO}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px] text-[clamp(1rem,2vw,1.35rem)]"
          />
        </div>

        <FadeIn delay={0.2} y={24}>
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
}
