import { useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'motion/react';
import { ProjectItem, PROJECTS } from '../data/portfolio';
import { LiveProjectButton } from './Buttons';
import { FadeIn } from './FadeIn';
import { ResilientImage } from './ResilientImage';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  index,
  totalCards,
  progress,
  onSelectProject,
}: ProjectCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index / totalCards;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="h-[85vh] sticky top-24 md:top-32 flex items-start justify-center w-full">
      <motion.article
        style={{
          scale,
          top: `${index * 28}px`,
          willChange: 'transform',
        }}
        className="relative w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8"
      >
        {/* Top Row: Number, Category + Name, and Live Project CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5 sm:mb-7">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span
              style={{ fontSize: 'clamp(2.5rem, 6.5vw, 96px)' }}
              className="font-black leading-none tabular-nums text-[#D7E2EA] select-none shrink-0"
            >
              {project.number}
            </span>

            <div className="flex flex-col gap-0.5 sm:gap-1">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60 font-light">
                {project.category}
              </span>
              <h3 className="text-lg sm:text-2xl md:text-3xl font-medium uppercase tracking-wide text-[#D7E2EA] leading-tight">
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton onClick={() => onSelectProject(project)} />
        </div>

        {/* Bottom Row: 2-Column Image Grid (40% Left stacked / 60% Right tall) */}
        <div className="grid grid-cols-1 md:grid-cols-[40%_1fr] gap-3 sm:gap-4 md:gap-5 items-stretch">
          <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              aria-label={`Inspect ${project.name} render 1`}
              className="group relative w-full overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            >
              <ResilientImage
                src={project.col1Images[0]}
                alt={`${project.name} 3D visual study 1`}
                loading="lazy"
                fallbackLabel={project.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(project)}
              aria-label={`Inspect ${project.name} render 2`}
              className="group relative w-full overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            >
              <ResilientImage
                src={project.col1Images[1]}
                alt={`${project.name} 3D visual study 2`}
                loading="lazy"
                fallbackLabel={project.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onSelectProject(project)}
            aria-label={`Inspect ${project.name} hero render`}
            className="group relative w-full h-[220px] md:h-auto min-h-0 overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7]"
          >
            <ResilientImage
              src={project.col2Image}
              alt={`${project.name} featured 3D render`}
              loading="lazy"
              fallbackLabel={project.name}
              className="w-full h-full md:absolute md:inset-0 object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </button>
        </div>
      </motion.article>
    </div>
  );
}

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24 sm:pb-32"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          >
            Project
          </h2>
        </FadeIn>

        <div ref={containerRef} className="relative flex flex-col items-center">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              totalCards={PROJECTS.length}
              progress={scrollYProgress}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
