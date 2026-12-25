import React from 'react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { sounds } from '../utils/audio';
import { Pickaxe, Compass, Hammer, Sparkles } from 'lucide-react';

export const CreativeProcess: React.FC = () => {
  const icons = [Compass, Pickaxe, Hammer];

  return (
    <section className="relative py-28 px-6 sm:px-10 lg:px-16 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-minecraft-grid pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-12">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF3E8] border border-[#C5DEC0] text-[#24472F] text-xs font-semibold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-[#5B8C36]" />
            <span className="font-pixel text-[11px] tracking-normal">HOW I CRAFT</span>
          </div>

          <h2 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#173420] tracking-tight">
            From Idea to Creation.
          </h2>

          <p className="text-base text-[#3D5C45] leading-relaxed">
            A battle-tested workflow turning creative vision into reliable, polished digital reality.
          </p>
        </div>

        {/* Three Minimal Cards: Discover, Design, Develop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {PROCESS_STEPS.map((step, idx) => {
            const IconComponent = icons[idx] || Sparkles;
            return (
              <div
                key={step.number}
                onMouseEnter={() => sounds.playPop()}
                className="group relative rounded-3xl bg-white border border-[#E5DFD3] p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden"
              >
                {/* Subtle top indicator */}
                <div className="flex items-center justify-between pb-6 border-b border-[#F0ECE1]">
                  <span className="font-pixel text-xs text-[#5B8C36] font-bold">
                    STEP {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-2xl bg-[#FAF8F5] group-hover:bg-[#EAF3EA] border border-[#E5DFD3] group-hover:border-[#C5DEC0] flex items-center justify-center text-[#173420] transition-colors shadow-sm">
                    <IconComponent className="w-5 h-5 text-[#5B8C36]" />
                  </div>
                </div>

                <div className="py-6 space-y-3 flex-1">
                  <h3 className="font-heading font-bold text-2xl text-[#173420] group-hover:text-[#447028] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#52796F]">
                    {step.subtitle}
                  </p>
                  <p className="text-sm text-[#3D5C45] leading-relaxed pt-1">
                    {step.description}
                  </p>
                </div>

                {/* Minecraft analogy quote */}
                <div className="pt-4 border-t border-[#F0ECE1] bg-[#FAF8F5] -mx-8 -mb-8 p-6 text-xs text-[#52796F] italic">
                  <span>⛏️ {step.minecraftAnalogy}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
