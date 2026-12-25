import React, { useState } from 'react';
import { Play, ArrowRight, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { SKILLS_LIST } from '../data/portfolioData';
import { VoxelGrassLogo } from '../components/VoxelGrassLogo';
import { sounds } from '../utils/audio';

export const MySkills: React.FC = () => {
  const [activeSkillId, setActiveSkillId] = useState<string>('react');
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [skillsModalOpen, setSkillsModalOpen] = useState(false);

  // Selected skill details
  const activeSkill = SKILLS_LIST.find((s) => s.id === activeSkillId) || SKILLS_LIST[0];

  // Tech positions orbiting around center grass block (in circular degrees)
  const techOrbital = [
    { id: 'react', label: 'React', angle: 0, x: 105, y: -45, color: '#61DAFB' },
    { id: 'typescript', label: 'TypeScript', angle: 60, x: 115, y: 45, color: '#3178C6' },
    { id: 'tailwind', label: 'Tailwind', angle: 120, x: 0, y: 110, color: '#38BDF8' },
    { id: 'figma', label: 'Figma', angle: 180, x: -115, y: 45, color: '#F24E1E' },
    { id: 'nodejs', label: 'Node.js', angle: 240, x: -105, y: -45, color: '#68A063' },
    { id: 'python', label: 'Python', angle: 300, x: 0, y: -110, color: '#4584B6' }
  ];

  return (
    <section id="skills" className="relative py-28 px-6 sm:px-10 lg:px-16 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-minecraft-grid pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Heading & Skill Details */}
          <div className="lg:col-span-4 flex flex-col items-start space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF3E8] border border-[#C5DEC0] text-[#24472F] text-xs font-semibold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#5B8C36]" />
              <span className="font-pixel text-[11px] tracking-normal">MY SKILLS</span>
            </div>

            <h2 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#173420] tracking-tight leading-tight">
              Crafting with Modern Tools.
            </h2>

            <p className="text-base text-[#3D5C45] leading-relaxed">
              A balanced skillset for building modern web experiences.
            </p>

            {/* Active Skill Info Callout */}
            <div className="w-full p-4 rounded-2xl bg-white border border-[#E5DFD3] shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-[#173420] flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: activeSkill.voxelColor }}
                  />
                  {activeSkill.name}
                </span>
                <span className="text-xs font-semibold text-[#52796F]">
                  {activeSkill.proficiency}% Mastery
                </span>
              </div>
              <p className="text-xs text-[#52796F] leading-normal">
                {activeSkill.description}
              </p>
            </div>

            <button
              onClick={() => {
                sounds.playLevelUp();
                setSkillsModalOpen(true);
              }}
              className="group px-6 py-3 rounded-full bg-[#173420] hover:bg-[#254C2E] text-white font-semibold text-sm transition-all duration-200 shadow-sm flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <span>View Skills</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Center Column: Floating Minecraft Grass Block with Orbiting Tech Icons */}
          <div className="lg:col-span-4 relative h-[360px] sm:h-[400px] flex items-center justify-center">
            {/* Ambient glow behind center */}
            <div className="absolute w-56 h-56 rounded-full bg-[#EBF3E8] blur-3xl pointer-events-none opacity-80" />

            {/* SVG Connecting Lines to center grass block */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="-160 -160 320 320"
            >
              {techOrbital.map((tech) => {
                const isActive = tech.id === activeSkillId;
                return (
                  <g key={tech.id}>
                    <line
                      x1={0}
                      y1={0}
                      x2={tech.x}
                      y2={tech.y}
                      stroke={isActive ? '#5B8C36' : '#D5CDBF'}
                      strokeWidth={isActive ? 2 : 1}
                      strokeDasharray={isActive ? '4 2' : 'none'}
                      strokeOpacity={isActive ? 0.9 : 0.4}
                      className={isActive ? 'animate-pulse' : ''}
                    />
                    {isActive && (
                      <circle
                        cx={tech.x * 0.5}
                        cy={tech.y * 0.5}
                        r={2.5}
                        fill="#5B8C36"
                        className="animate-ping"
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Center Floating Grass Block */}
            <div
              onClick={() => {
                sounds.playBlockClick();
              }}
              className="relative z-20 w-24 h-24 rounded-2xl bg-white/90 backdrop-blur-md border border-[#E5DFD3] shadow-xl flex flex-col items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-transform duration-200 group animate-soft-float"
              title="Click the Core Voxel Block"
            >
              <VoxelGrassLogo size={46} />
              <span className="font-pixel text-[9px] text-[#447028] mt-1 font-bold">
                CORE
              </span>
            </div>

            {/* Orbiting Tech Badges */}
            {techOrbital.map((tech) => {
              const isActive = tech.id === activeSkillId;
              return (
                <button
                  key={tech.id}
                  onClick={() => {
                    sounds.playPop();
                    setActiveSkillId(tech.id);
                  }}
                  style={{
                    transform: `translate(${tech.x}px, ${tech.y}px)`,
                  }}
                  className={`absolute z-30 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer flex items-center gap-1.5 shadow-md ${
                    isActive
                      ? 'bg-[#173420] text-white ring-2 ring-[#5B8C36] scale-110'
                      : 'bg-white hover:bg-[#FAF8F5] text-[#173420] border border-[#E5DFD3] hover:scale-105'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: tech.color }}
                  />
                  <span>{tech.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Rounded Video Thumbnail "Watch My Journey" */}
          <div className="lg:col-span-4 relative rounded-3xl overflow-hidden border border-[#E5DFD3] shadow-xl group bg-white">
            <div className="relative h-[340px] sm:h-[380px] w-full overflow-hidden">
              <img
                src="/src/assets/images/video_minecraft_journey_1798190933468.jpg"
                alt="Breathtaking Minecraft voxel mountain landscape with floating islands"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30 group-hover:via-black/10 transition-colors" />

              {/* Play Button Overlay */}
              <button
                onClick={() => {
                  sounds.playLevelUp();
                  setVideoModalOpen(true);
                }}
                className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-white/95 group-hover:bg-white text-[#173420] flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110 active:scale-95 cursor-pointer"
                aria-label="Play Developer Journey Video"
              >
                <Play className="w-7 h-7 fill-[#173420] text-[#173420] translate-x-0.5" />
              </button>

              {/* Video Info Labels on Thumbnail */}
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#C7E9C0] font-semibold block mb-0.5">
                    Showreel
                  </span>
                  <h4 className="font-heading font-bold text-lg text-white">
                    Watch My Journey
                  </h4>
                </div>

                <div className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-xs font-semibold tabular-nums border border-white/20">
                  3:45 min
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Showreel Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div
            className="relative w-full max-w-3xl bg-[#172018] rounded-3xl border border-[#3E5242] shadow-2xl overflow-hidden flex flex-col text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
              <img
                src="/src/assets/images/video_minecraft_journey_1798190933468.jpg"
                alt="Minecraft developer journey video presentation"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-black/40">
                <span className="w-12 h-12 rounded-full bg-[#5B8C36] flex items-center justify-center mb-3 shadow-lg">
                  <Play className="w-6 h-6 fill-white text-white translate-x-0.5" />
                </span>
                <h3 className="font-heading font-bold text-2xl text-white">
                  Rashed — Developer Journey & Showreel
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md mt-2">
                  A cinematic breakdown of architectural patterns, Three.js shaders, and high-impact web design.
                </p>
              </div>

              <button
                onClick={() => setVideoModalOpen(false)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center cursor-pointer"
                aria-label="Close video player"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 flex items-center justify-between text-xs text-slate-400 border-t border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#5B8C36]" />
                <span className="text-white font-medium">Interactive Demo Available</span>
              </div>
              <button
                onClick={() => setVideoModalOpen(false)}
                className="px-4 py-1.5 rounded-full bg-[#5B8C36] hover:bg-[#4D7A2D] text-white font-semibold transition-colors cursor-pointer"
              >
                Done Watching
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Comprehensive Skills Modal */}
      {skillsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm animate-fadeIn">
          <div
            className="relative w-full max-w-2xl bg-white rounded-3xl border border-[#E5DFD3] shadow-2xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-4">
              <div>
                <span className="font-pixel text-[10px] text-[#5B8C36] uppercase">Skill Arsenal</span>
                <h3 className="font-heading font-bold text-2xl text-[#173420]">
                  Technical Proficiency
                </h3>
              </div>
              <button
                onClick={() => setSkillsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#FAF8F5] hover:bg-[#F3EFE6] text-slate-700 flex items-center justify-center cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              {SKILLS_LIST.map((sk) => (
                <div key={sk.id} className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#173420]">{sk.name}</span>
                    <span className="text-xs font-semibold text-[#52796F] tabular-nums">
                      {sk.proficiency}% • {sk.experience}
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full h-2 rounded-full bg-[#E5DFD3] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${sk.proficiency}%`, backgroundColor: sk.voxelColor }}
                    />
                  </div>
                  <p className="text-xs text-[#52796F]">{sk.description}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSkillsModalOpen(false)}
                className="px-6 py-2 rounded-full bg-[#173420] text-white text-sm font-semibold hover:bg-[#254C2E] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
