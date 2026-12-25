import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, Clock, Calendar, X } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/portfolioData';
import { JournalArticle } from '../types';
import { sounds } from '../utils/audio';

export const LatestJournal: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);

  const openArticle = (art: JournalArticle) => {
    sounds.playLevelUp();
    setSelectedArticle(art);
  };

  return (
    <section id="journal" className="relative py-28 px-6 sm:px-10 lg:px-16 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-minecraft-grid pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-12">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF3E8] border border-[#C5DEC0] text-[#24472F] text-xs font-semibold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-[#5B8C36]" />
            <span className="font-pixel text-[11px] tracking-normal">WRITINGS & EXPERIMENTS</span>
          </div>

          <h2 className="font-heading font-extrabold text-4xl sm:text-5xl text-[#173420] tracking-tight">
            Ideas, Stories & Experiments.
          </h2>

          <p className="text-base text-[#3D5C45] leading-relaxed">
            Reflections on spatial computing, frontend craft, and architectural lessons learned.
          </p>
        </div>

        {/* Three Minimal Article Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {JOURNAL_ARTICLES.map((article) => (
            <article
              key={article.id}
              onClick={() => openArticle(article)}
              className="group rounded-3xl bg-white border border-[#E5DFD3] shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer overflow-hidden flex flex-col justify-between"
            >
              {/* Card Image */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#FAF8F5]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#173420] text-xs font-bold uppercase tracking-wider shadow-sm">
                    {article.category}
                  </span>
                </div>

                {/* Circular Arrow Button (Top Right) */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openArticle(article);
                  }}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 group-hover:bg-[#173420] text-[#173420] group-hover:text-white flex items-center justify-center shadow-md transition-all duration-200 cursor-pointer"
                  aria-label={`Read article: ${article.title}`}
                >
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 text-xs text-[#52796F] font-medium">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {article.date}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-xl text-[#173420] group-hover:text-[#447028] transition-colors leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#3D5C45] line-clamp-2 leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#F0ECE1] flex items-center text-xs font-bold text-[#173420] group-hover:text-[#447028] gap-1 transition-colors">
                  <span>Read Full Article</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm animate-fadeIn">
          <div
            className="relative w-full max-w-2xl bg-white rounded-3xl border border-[#E5DFD3] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 w-full overflow-hidden bg-[#FAF8F5]">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/90 text-slate-800 flex items-center justify-center cursor-pointer shadow"
                aria-label="Close article"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="text-xs uppercase font-semibold text-[#C7E9C0]">
                  {selectedArticle.category} • {selectedArticle.readTime}
                </span>
                <h3 className="text-xl sm:text-2xl font-heading font-bold mt-1">
                  {selectedArticle.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-4 text-sm sm:text-base text-[#3D5C45] leading-relaxed">
              <p className="font-medium text-[#173420] text-lg">
                {selectedArticle.summary}
              </p>
              <p>
                Building interactive software is fundamentally about creating a responsive dialogue between human intention and digital feedback. In Minecraft, every block mined or placed produces an immediate, satisfying tactile clink, a cloud of particles, and spatial vibration.
              </p>
              <p>
                When applied to modern web engineering, this principle means zero unnecessary latency, organic easing curves (such as cubic-bezier spring physics), and giving elements weight and presence in the browser viewport.
              </p>
              <p>
                By combining Three.js scene instancing with lean React component hierarchies, we can deliver rich spatial dioramas without sacrificing Core Web Vitals or mobile battery life.
              </p>
            </div>

            <div className="p-4 border-t border-[#E5DFD3] bg-[#FAF8F5] flex justify-end">
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-6 py-2 rounded-full bg-[#173420] text-white text-sm font-semibold hover:bg-[#254C2E] transition-colors cursor-pointer"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
