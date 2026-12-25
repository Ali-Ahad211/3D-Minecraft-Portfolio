import React, { useState } from 'react';
import { ArrowRight, Code, Sparkles, Layers, Award, MapPin, X } from 'lucide-react';
import { ABOUT_DETAILS, SKILLS_LIST } from '../data/portfolioData';
import { sounds } from '../utils/audio';

export const AboutMe: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="about" className="relative py-28 px-6 sm:px-10 lg:px-16 overflow-hidden">
      {/* Background soft pattern */}
      <div className="absolute inset-0 bg-minecraft-grid pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-12">
        {/* Section Heading & Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Side: Large Minecraft Landscape Artwork Container */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-[#E5DFD3] shadow-xl group bg-white">
            <div className="relative h-[380px] sm:h-[460px] w-full overflow-hidden">
              <img
                src="/src/assets/images/about_minecraft_landscape_1798190934006.jpg"
                alt="Minecraft developer character crafting at an oak workbench with castle in background"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

              {/* Floating Voxel Badge Overlay */}
              <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-xl bg-white/90 backdrop-blur-md border border-[#E5DFD3] shadow-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#5B8C36]" />
                <span className="text-xs font-semibold text-[#173420]">Crafting Sanctuary</span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs uppercase font-semibold text-[#C7E9C0] tracking-wider mb-1">
                  Creative Philosophy
                </p>
                <p className="text-sm sm:text-base font-medium italic opacity-95 leading-relaxed">
                  "Good software, like an enduring voxel world, invites exploration and rewards curiosity."
                </p>
              </div>
            </div>
          </div>

          {/* Center Card: Building with Purpose */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-[#E5DFD3] p-8 sm:p-10 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden">
            {/* Subtle corner accent */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#EBF3E8] rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF3E8] border border-[#C5DEC0] text-[#24472F] text-xs font-semibold tracking-wider uppercase">
                <span className="w-2 h-2 rounded-full bg-[#5B8C36]" />
                <span className="font-pixel text-[11px] tracking-normal">{ABOUT_DETAILS.label}</span>
              </div>

              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#173420] tracking-tight">
                {ABOUT_DETAILS.heading}
              </h2>

              <p className="text-sm sm:text-base text-[#3D5C45] leading-relaxed">
                {ABOUT_DETAILS.lead}
              </p>

              <div className="pt-2 text-xs text-[#52796F] space-y-1.5">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#5B8C36]" />
                  <span>{ABOUT_DETAILS.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#5B8C36]" />
                  <span>{ABOUT_DETAILS.availability}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                sounds.playLevelUp();
                setModalOpen(true);
              }}
              className="group w-full py-3 px-5 rounded-full bg-[#173420] hover:bg-[#254C2E] text-white font-semibold text-sm transition-all duration-200 shadow-sm flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right Side: Vertical Tech Stack */}
          <div className="lg:col-span-3 bg-white/70 backdrop-blur-sm rounded-3xl border border-[#E5DFD3] p-6 shadow-md flex flex-col space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#52796F] px-2 mb-1 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#5B8C36]" />
              <span>Core Stack</span>
            </h3>

            <div className="space-y-2">
              {SKILLS_LIST.map((skill, idx) => (
                <div
                  key={skill.id}
                  onMouseEnter={() => sounds.playPop()}
                  className="flex items-center justify-between p-3 rounded-2xl bg-white hover:bg-[#FAF8F5] border border-[#E5DFD3] transition-all duration-200 hover:translate-x-1 hover:shadow-sm cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    {/* Voxel color pip */}
                    <div
                      className="w-3.5 h-3.5 rounded-md shadow-inner transition-transform group-hover:scale-110"
                      style={{ backgroundColor: skill.voxelColor }}
                    />
                    <span className="text-xs sm:text-sm font-semibold text-[#173420] group-hover:text-[#447028] transition-colors">
                      {skill.name}
                    </span>
                  </div>

                  <span className="text-[11px] font-medium text-[#52796F]">
                    {skill.experience}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Learn More Expanded Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm animate-fadeIn">
          <div
            className="relative w-full max-w-2xl bg-white rounded-3xl border border-[#E5DFD3] shadow-2xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-4">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-[#5B8C36]" />
                <h3 className="font-heading font-bold text-2xl text-[#173420]">
                  About Rashed
                </h3>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#FAF8F5] hover:bg-[#F3EFE6] text-slate-700 flex items-center justify-center cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-base text-[#3D5C45] leading-relaxed">
              {ABOUT_DETAILS.extendedBio}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {ABOUT_DETAILS.stats.map((st, i) => (
                <div key={i} className="p-3 rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] text-center">
                  <div className="text-xl font-extrabold text-[#173420] tabular-nums">
                    {st.value}
                  </div>
                  <div className="text-[11px] text-[#52796F] font-medium mt-0.5">
                    {st.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setModalOpen(false)}
                className="px-6 py-2.5 rounded-full bg-[#173420] text-white text-sm font-semibold hover:bg-[#254C2E] transition-colors cursor-pointer"
              >
                Close Story
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
