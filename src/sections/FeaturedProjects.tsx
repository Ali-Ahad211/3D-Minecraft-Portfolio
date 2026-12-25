import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from '../components/ProjectModal';
import { sounds } from '../utils/audio';

export const FeaturedProjects: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(1); // Default to middle card (Owatonna Bakery)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handlePrev = () => {
    sounds.playPop();
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : FEATURED_PROJECTS.length - 1));
  };

  const handleNext = () => {
    sounds.playPop();
    setActiveIndex((prev) => (prev < FEATURED_PROJECTS.length - 1 ? prev + 1 : 0));
  };

  const openProject = (project: Project) => {
    sounds.playLevelUp();
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="relative py-28 px-6 sm:px-10 lg:px-16 overflow-hidden">
      {/* Background soft pattern */}
      <div className="absolute inset-0 bg-minecraft-grid pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* Left Column: Heading & Description */}
        <div className="lg:col-span-5 flex flex-col items-start space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF3E8] border border-[#C5DEC0] text-[#24472F] text-xs font-semibold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-[#5B8C36]" />
            <span className="font-pixel text-[11px] tracking-normal">FEATURED PROJECTS</span>
          </div>

          <h2 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#173420] tracking-tight leading-tight">
            Ideas into Impact.
          </h2>

          <p className="text-base sm:text-lg text-[#3D5C45] leading-relaxed max-w-md">
            From sleek interfaces to powerful web apps — explore some of my recent work.
          </p>

          <button
            onClick={() => openProject(FEATURED_PROJECTS[activeIndex])}
            className="group px-6 py-3 rounded-full bg-[#173420] hover:bg-[#254C2E] text-white font-semibold text-sm transition-all duration-200 shadow-sm flex items-center gap-2 cursor-pointer active:scale-95"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>

          {/* Carousel controls & pagination dots */}
          <div className="flex items-center gap-4 pt-4">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-white border border-[#E5DFD3] hover:border-[#5B8C36] text-[#173420] flex items-center justify-center shadow-sm transition-colors cursor-pointer active:scale-95"
                aria-label="Previous project"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-white border border-[#E5DFD3] hover:border-[#5B8C36] text-[#173420] flex items-center justify-center shadow-sm transition-colors cursor-pointer active:scale-95"
                aria-label="Next project"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center gap-1.5 ml-2">
              {FEATURED_PROJECTS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    sounds.playPop();
                    setActiveIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === idx ? 'w-6 bg-[#5B8C36]' : 'w-2 bg-[#D1C9BD] hover:bg-[#A3C9A8]'
                  }`}
                  aria-label={`Go to project ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Three Overlapping, Floating Project Cards */}
        <div className="lg:col-span-7 relative h-[520px] sm:h-[560px] flex items-center justify-center">
          <div className="relative w-full max-w-lg h-full flex items-center justify-center">
            {FEATURED_PROJECTS.map((project, idx) => {
              // Calculate relative offset from active index
              const offset = idx - activeIndex;
              const isCenter = offset === 0;
              const isLeft = offset === -1 || (activeIndex === 0 && idx === FEATURED_PROJECTS.length - 1);
              const isRight = offset === 1 || (activeIndex === FEATURED_PROJECTS.length - 1 && idx === 0);

              let transformStyle = '';
              let zIndex = 10;
              let opacity = 0.4;
              let scale = 0.88;

              if (isCenter) {
                transformStyle = 'translateX(0) translateY(0) rotate(0deg)';
                zIndex = 30;
                opacity = 1;
                scale = 1.04;
              } else if (isLeft) {
                transformStyle = 'translateX(-32%) translateY(12px) rotate(-5deg)';
                zIndex = 20;
                opacity = 0.75;
                scale = 0.9;
              } else if (isRight) {
                transformStyle = 'translateX(32%) translateY(12px) rotate(5deg)';
                zIndex = 20;
                opacity = 0.75;
                scale = 0.9;
              } else {
                transformStyle = 'translateX(0) translateY(40px) scale(0.7)';
                zIndex = 5;
                opacity = 0;
              }

              return (
                <div
                  key={project.id}
                  onClick={() => {
                    if (isCenter) openProject(project);
                    else {
                      sounds.playPop();
                      setActiveIndex(idx);
                    }
                  }}
                  style={{
                    transform: `${transformStyle} scale(${scale})`,
                    zIndex,
                    opacity
                  }}
                  className={`absolute top-1/2 -translate-y-1/2 w-[320px] sm:w-[360px] rounded-3xl bg-white border border-[#E5DFD3] shadow-xl hover:shadow-2xl transition-all duration-500 ease-out cursor-pointer overflow-hidden group select-none flex flex-col ${
                    isCenter ? 'ring-2 ring-[#5B8C36]/30' : ''
                  }`}
                >
                  {/* Card Image Container */}
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#FAF8F5]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#173420] text-xs font-bold uppercase tracking-wider shadow-sm">
                        {project.category}
                      </span>
                    </div>

                    {/* Circular Arrow Button (Top Right) */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openProject(project);
                      }}
                      className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 group-hover:bg-[#173420] text-[#173420] group-hover:text-white flex items-center justify-center shadow-md transition-all duration-200 cursor-pointer"
                      title="View Project Details"
                    >
                      <ArrowUpRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>

                  {/* Card Content Footer */}
                  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between bg-white">
                    <div>
                      <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#173420] group-hover:text-[#447028] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#52796F] mt-2 line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Tags preview */}
                    <div className="flex flex-wrap gap-1.5 pt-4 mt-2 border-t border-[#F0ECE1]">
                      {project.tags.slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-medium text-[#44654D] bg-[#FAF8F5] px-2 py-0.5 rounded-md border border-[#E5DFD3]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
