import React from 'react';
import { X, ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import { Project } from '../types';
import { sounds } from '../utils/audio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-3xl bg-white rounded-3xl border border-[#E5DFD3] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Image */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#FAF8F5]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              // Fallback
              (e.currentTarget as HTMLElement).style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Close Button */}
          <button
            onClick={() => {
              sounds.playPop();
              onClose();
            }}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center shadow-md transition-colors cursor-pointer"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Category Badge & Title on Image */}
          <div className="absolute bottom-5 left-6 right-6 text-white">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md uppercase tracking-wider">
              {project.category}
            </span>
            <h3 className="text-2xl sm:text-3xl font-heading font-bold mt-2">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <p className="text-base sm:text-lg text-[#3D5C45] leading-relaxed">
            {project.longDescription}
          </p>

          {/* Key Metrics / Highlights */}
          {project.stats && (
            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3]">
              {project.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col items-center text-center">
                  <span className="text-xl sm:text-2xl font-bold text-[#173420] tabular-nums">
                    {stat.value}
                  </span>
                  <span className="text-xs text-[#52796F] font-medium mt-0.5">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Tech Stack Tags */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#52796F] mb-2.5">
              Technologies & Tools
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-[#EAF3EA] text-[#173420] text-xs font-semibold border border-[#C5DEC0]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Modal Actions */}
          <div className="flex items-center gap-3 pt-3 border-t border-[#E5DFD3]">
            <a
              href={project.liveUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sounds.playLevelUp()}
              className="flex-1 py-3 px-5 rounded-full bg-[#173420] hover:bg-[#254C2E] text-white text-center text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Launch Live Project</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href={project.githubUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sounds.playPop()}
              className="py-3 px-5 rounded-full bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#173420] text-sm font-semibold border border-[#E5DFD3] transition-colors flex items-center justify-center gap-2"
            >
              <Github className="w-4 h-4" />
              <span>Source</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
