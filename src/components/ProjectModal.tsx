import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (projectName: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onInquire,
}: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % 3);
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev + 2) % 3);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const images = project
    ? [project.col2Image, project.col1Images[0], project.col1Images[1]]
    : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-[32px] sm:rounded-[44px] border border-[#D7E2EA]/25 bg-[#0C0C0C] p-5 sm:p-8 text-[#D7E2EA]"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div className="flex items-center gap-4 sm:gap-6">
                <span className="text-3xl sm:text-5xl font-black tabular-nums text-[#D7E2EA]/90 leading-none">
                  {project.number}
                </span>
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.deliverables.join(' / ')}</span>
                  </div>
                  <h2
                    id="project-modal-title"
                    className="text-xl sm:text-3xl font-medium uppercase tracking-wide text-[#D7E2EA]"
                  >
                    {project.name}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="p-2.5 rounded-full border border-[#D7E2EA]/20 text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Active Render Stage */}
            <div className="relative w-full h-[280px] sm:h-[420px] md:h-[480px] rounded-[28px] overflow-hidden bg-[#141418] mb-5">
              <ResilientImage
                src={images[activeIndex]}
                alt={`${project.name} render view ${activeIndex + 1}`}
                fallbackLabel={project.name}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex items-center justify-between pointer-events-none">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 2) % 3)}
                  aria-label="Previous render"
                  className="pointer-events-auto p-2.5 rounded-full bg-black/60 border border-[#D7E2EA]/25 text-[#D7E2EA] hover:bg-black/80 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % 3)}
                  aria-label="Next render"
                  className="pointer-events-auto p-2.5 rounded-full bg-black/60 border border-[#D7E2EA]/25 text-[#D7E2EA] hover:bg-black/80 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Thumbnails + Summary + Action */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="flex items-center gap-3">
                {images.map((img, idx) => (
                  <button
                    key={`thumb-${idx}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Select render ${idx + 1}`}
                    className={`w-20 h-14 rounded-xl overflow-hidden border-2 transition-opacity cursor-pointer ${
                      activeIndex === idx
                        ? 'border-[#D7E2EA] opacity-100'
                        : 'border-transparent opacity-50 hover:opacity-80'
                    }`}
                  >
                    <ResilientImage
                      src={img}
                      alt={`${project.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              <p className="text-sm text-[#D7E2EA]/75 font-light max-w-md leading-relaxed">
                {project.summary}
              </p>

              <button
                type="button"
                onClick={() => {
                  const projectName = project.name;
                  onClose();
                  onInquire(projectName);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] px-6 py-3 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Request Similar</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
