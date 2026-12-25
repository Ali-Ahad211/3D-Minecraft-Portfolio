import React from 'react';
import { ArrowRight, ChevronDown, Compass, Sparkles } from 'lucide-react';
import { CreeperIcon } from '../components/CreeperIcon';
import { sounds } from '../utils/audio';

interface HeroProps {
  onExploreWork: () => void;
  onScrollDown: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onScrollDown }) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center pt-24 sm:pt-28 pb-16 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-20">
        {/* Left Column: Typographic Hero */}
        <div className="lg:col-span-6 flex flex-col items-start space-y-6 pt-6 sm:pt-10">
          {/* Small Top Label */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF3E8] border border-[#C5DEC0] text-[#24472F] text-xs font-semibold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-[#5B8C36]" />
            <span className="font-pixel text-[11px] tracking-normal">HEY, I'M RASHED</span>
          </div>

          {/* Large Heading: Rashed + Creeper Icon */}
          <div className="flex items-center gap-4 flex-wrap">
            <h1 className="font-heading font-extrabold text-6xl sm:text-7xl lg:text-8xl tracking-tight text-[#173420] drop-shadow-sm leading-none">
              Rashed
            </h1>
            <div className="pt-2">
              <CreeperIcon size={44} className="hover:rotate-6 transition-transform" />
            </div>
          </div>

          {/* Description */}
          <p className="text-lg sm:text-xl text-[#3D5C45] font-normal leading-relaxed max-w-lg">
            A creative developer who builds delightful web experiences.
          </p>

          {/* Key Specialization Tags / Micro-features */}
          <div className="flex items-center gap-3 text-xs text-[#52796F] font-medium pt-1">
            <span>Spatial WebGL</span>
            <span aria-hidden="true">·</span>
            <span>Frontend Architecture</span>
            <span aria-hidden="true">·</span>
            <span>Full-Stack Craft</span>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-3">
            <button
              onClick={() => {
                sounds.playLevelUp();
                onExploreWork();
              }}
              className="group px-7 py-3.5 rounded-full bg-[#173420] hover:bg-[#254C2E] text-white font-semibold text-sm sm:text-base transition-all duration-200 shadow-md hover:shadow-lg shadow-[#173420]/15 flex items-center gap-2.5 cursor-pointer active:scale-95"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => {
                sounds.playPop();
                onScrollDown();
              }}
              className="px-6 py-3.5 rounded-full bg-white/80 hover:bg-white text-[#173420] font-semibold text-sm sm:text-base border border-[#E5DFD3] hover:border-[#C5DEC0] transition-all duration-200 shadow-sm flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <Compass className="w-4 h-4 text-[#5B8C36]" />
              <span>Scroll Down</span>
            </button>
          </div>

          {/* Interactive World Cue */}
          <div className="pt-4 flex items-center gap-2 text-xs text-[#52796F]">
            <Sparkles className="w-3.5 h-3.5 text-[#5B8C36] animate-pulse" />
            <span>Interactive 3D Voxel World — Move cursor for parallax & click the island</span>
          </div>
        </div>

        {/* Right Column: Transparent viewport area framing the 3D Floating Island */}
        <div className="lg:col-span-6 relative h-[360px] sm:h-[480px] lg:h-[620px] flex items-center justify-center pointer-events-none">
          {/* Subtle floating badge callout matching Minecraft aesthetics */}
          <div className="absolute top-8 right-4 hidden xl:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/85 backdrop-blur-md border border-[#E5DFD3] shadow-sm text-xs font-semibold text-[#173420] animate-soft-float pointer-events-auto">
            <div className="w-2.5 h-2.5 rounded-sm bg-[#5B8C36]" />
            <span>Floating Voxel Sanctuary</span>
          </div>

          <div className="absolute bottom-10 left-4 hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/80 backdrop-blur-md border border-[#E5DFD3] shadow-sm text-xs text-[#3D5C45] animate-soft-float-delayed pointer-events-auto">
            <span className="font-pixel text-[10px] text-[#447028]">LVL 45</span>
            <span>Waterfall & House Active</span>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Down Chevron Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 opacity-70 hover:opacity-100 transition-opacity cursor-pointer">
        <button
          onClick={() => {
            sounds.playPop();
            onScrollDown();
          }}
          className="p-1 rounded-full text-[#3D5C45] hover:text-[#173420] transition-colors"
          aria-label="Scroll to featured projects"
        >
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </button>
      </div>
    </section>
  );
};
