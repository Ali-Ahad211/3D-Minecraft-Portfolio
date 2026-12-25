import React, { useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, Twitter, Send, CheckCircle2, X } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { VoxelGrassLogo } from '../components/VoxelGrassLogo';
import { sounds } from '../utils/audio';

export const ContactSection: React.FC = () => {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email) return;
    sounds.playLevelUp();
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setContactModalOpen(false);
      setFormData({ name: '', email: '', message: '' });
    }, 2200);
  };

  return (
    <footer id="contact" className="relative pt-24 pb-12 px-6 sm:px-10 lg:px-16 overflow-hidden">
      {/* Landscape Voxel Background Illustration / Card */}
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#EBF3E8] via-[#FAF8F5] to-white border border-[#E5DFD3] shadow-xl p-8 sm:p-14 lg:p-20 text-center flex flex-col items-center">
          {/* Subtle Isometric Minecraft Decorative elements */}
          <div className="absolute top-6 left-8 opacity-40 hidden sm:block animate-soft-float">
            <VoxelGrassLogo size={36} />
          </div>
          <div className="absolute top-10 right-10 opacity-40 hidden sm:block animate-soft-float-delayed">
            <VoxelGrassLogo size={28} />
          </div>

          {/* Small Top Label */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#C5DEC0] text-[#24472F] text-xs font-semibold tracking-wider uppercase shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[#5B8C36]" />
            <span className="font-pixel text-[11px] tracking-normal">
              LET'S BUILD SOMETHING GREAT TOGETHER
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-heading font-extrabold text-4xl sm:text-6xl text-[#173420] tracking-tight max-w-2xl leading-tight">
            Have a project in mind?
          </h2>

          {/* Description */}
          <p className="text-base sm:text-xl text-[#3D5C45] max-w-md mt-4 mb-8 leading-relaxed">
            I'd love to hear from you.
          </p>

          {/* Get In Touch Button */}
          <button
            onClick={() => {
              sounds.playLevelUp();
              setContactModalOpen(true);
            }}
            className="group px-8 py-4 rounded-full bg-[#173420] hover:bg-[#254C2E] text-white font-semibold text-base transition-all duration-200 shadow-lg shadow-[#173420]/15 flex items-center gap-2.5 cursor-pointer active:scale-95 mb-10"
          >
            <span>Get In Touch</span>
            <ArrowUpRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-3 pt-4 border-t border-[#E5DFD3]/80 w-full max-w-md">
            {SOCIAL_LINKS.map((link) => {
              const Icon =
                link.icon === 'Github'
                  ? Github
                  : link.icon === 'Linkedin'
                  ? Linkedin
                  : link.icon === 'Mail'
                  ? Mail
                  : Twitter;

              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sounds.playPop()}
                  className="w-11 h-11 rounded-full bg-white hover:bg-[#173420] text-[#173420] hover:text-white border border-[#E5DFD3] flex items-center justify-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md cursor-pointer"
                  title={link.name}
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#52796F] font-medium px-4">
          <div className="flex items-center gap-2">
            <VoxelGrassLogo size={20} />
            <span>© 2026 Rashed. All voxel rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <span>Crafted with Three.js & Passion</span>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                sounds.playPop();
              }}
              className="hover:text-[#173420] transition-colors cursor-pointer"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Contact Modal */}
      {contactModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm animate-fadeIn">
          <div
            className="relative w-full max-w-lg bg-white rounded-3xl border border-[#E5DFD3] shadow-2xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-4">
              <div>
                <span className="font-pixel text-[10px] text-[#5B8C36] uppercase">Direct Dispatch</span>
                <h3 className="font-heading font-bold text-2xl text-[#173420]">
                  Send a Message
                </h3>
              </div>
              <button
                onClick={() => setContactModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#FAF8F5] hover:bg-[#F3EFE6] text-slate-700 flex items-center justify-center cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formSent ? (
              <div className="py-8 flex flex-col items-center text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-[#EAF3EA] text-[#447028] flex items-center justify-center shadow-inner">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-heading font-bold text-xl text-[#173420]">
                  Message Dispatched!
                </h4>
                <p className="text-xs text-[#52796F] max-w-xs">
                  Thanks for reaching out! I typically respond within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#52796F] mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Steve or Alex"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E5DFD3] focus:border-[#5B8C36] focus:outline-none text-sm text-[#173420]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#52796F] mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E5DFD3] focus:border-[#5B8C36] focus:outline-none text-sm text-[#173420]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#52796F] mb-1">
                    Project Vision / Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about what you're crafting..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E5DFD3] focus:border-[#5B8C36] focus:outline-none text-sm text-[#173420]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xs text-[#52796F]">
                    Or email: <a href="mailto:contact@rashed.dev" className="underline font-semibold text-[#173420]">contact@rashed.dev</a>
                  </span>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-[#173420] hover:bg-[#254C2E] text-white text-sm font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <span>Send</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  );
};
