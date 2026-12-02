import { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactModal } from './components/ContactModal';
import { ProjectModal } from './components/ProjectModal';
import { ProjectItem } from './data/portfolio';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactProjectHint, setContactProjectHint] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const openContact = (projectHint = '') => {
    setContactProjectHint(projectHint);
    setIsContactOpen(true);
  };

  return (
    <div
      className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ overflowX: 'clip', backgroundColor: '#0C0C0C' }}
    >
      <main>
        <HeroSection onOpenContact={() => openContact()} />
        <MarqueeSection />
        <AboutSection onOpenContact={() => openContact()} />
        <ServicesSection />
        <ProjectsSection onSelectProject={(proj) => setSelectedProject(proj)} />
      </main>

      <footer className="bg-[#0C0C0C] border-t border-[#D7E2EA]/10 px-6 md:px-10 py-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm uppercase tracking-wider text-[#D7E2EA]/60">
          <span>Hein Sitt Tun · 3D Creator</span>
          <div className="flex items-center gap-6">
            <a
              href="#about"
              className="hover:text-[#D7E2EA] transition-colors whitespace-nowrap"
            >
              About
            </a>
            <a
              href="#services"
              className="hover:text-[#D7E2EA] transition-colors whitespace-nowrap"
            >
              Services
            </a>
            <a
              href="#projects"
              className="hover:text-[#D7E2EA] transition-colors whitespace-nowrap"
            >
              Projects
            </a>
            <button
              type="button"
              onClick={() => openContact()}
              className="hover:text-[#D7E2EA] transition-colors uppercase cursor-pointer whitespace-nowrap"
            >
              Contact
            </button>
          </div>
        </div>
      </footer>

      <ContactModal
        isOpen={isContactOpen}
        initialProject={contactProjectHint}
        onClose={() => setIsContactOpen(false)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={(projectName) => openContact(projectName)}
      />
    </div>
  );
}
