import React, { useEffect, useRef, useState, useCallback } from 'react';
import { createMinecraftWorld, MinecraftSceneHandle } from '../3d/MinecraftWorld';
import { Volume2, VolumeX, Sparkles, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { sounds } from '../utils/audio';

interface MinecraftCanvasProps {
  scrollProgress: number;
}

export const MinecraftCanvas: React.FC<MinecraftCanvasProps> = ({ scrollProgress }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<MinecraftSceneHandle | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isDockCollapsed, setIsDockCollapsed] = useState(false);

  // Initialize Three.js scene once
  useEffect(() => {
    if (!mountRef.current) return;

    const handle = createMinecraftWorld(mountRef.current);
    sceneRef.current = handle;

    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -(e.clientY / window.innerHeight) * 2 + 1;
      handle.setPointer(normX * 0.8, normY * 0.8);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      handle.dispose();
      sceneRef.current = null;
    };
  }, []);

  // Update scroll progress
  useEffect(() => {
    if (sceneRef.current) {
      sceneRef.current.setScrollProgress(scrollProgress);
    }
  }, [scrollProgress]);

  const handleToggleSound = useCallback(() => {
    const muted = sounds.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      sounds.playLevelUp();
    }
  }, []);

  const handleTriggerBounce = useCallback(() => {
    sceneRef.current?.triggerBounce();
    sounds.playBlockClick();
  }, []);

  return (
    <>
      {/* 3D WebGL Canvas Layer - Fixed behind DOM elements */}
      <div
        ref={mountRef}
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        style={{ width: '100vw', height: '100vh' }}
      />

      {/* Interactive Raycast Overlay for Hero Section */}
      <div
        className="absolute top-0 right-0 w-full lg:w-1/2 h-[90vh] z-10 cursor-pointer pointer-events-auto"
        onClick={handleTriggerBounce}
        title="Click the floating Minecraft island to interact!"
      />

      {/* Collapsible Ergonomic Bottom HUD Dock (Three.js skill directive: zero viewport occlusion) */}
      <aside
        aria-label="3D World Controls"
        className="fixed z-40 transition-transform duration-300 ease-out"
        style={{
          bottom: '20px',
          left: '50%',
          transform: isDockCollapsed
            ? 'translateX(-50%) translateY(calc(100% + 20px))'
            : 'translateX(-50%) translateY(0)',
          maxWidth: 'min(940px, 94vw)'
        }}
      >
        {/* Collapse / Expand Tab */}
        <button
          onClick={() => setIsDockCollapsed(!isDockCollapsed)}
          className="absolute -top-7 left-1/2 -translate-x-1/2 px-3 py-1 bg-white/95 text-[#173420] text-xs font-semibold rounded-t-lg border border-[#E5DFD3] border-b-0 shadow-sm hover:bg-[#F3EFE6] transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          title={isDockCollapsed ? 'Show 3D World Controls' : 'Hide Controls for Fullscreen View'}
        >
          {isDockCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          <span>{isDockCollapsed ? 'Show Controls' : 'Cinema Mode'}</span>
        </button>

        {/* Compact Dock Surface */}
        <div className="bg-white/95 rounded-2xl border border-[#E5DFD3] shadow-lg px-4 py-2.5 flex items-center gap-4 text-xs font-medium text-[#173420]">
          {/* Voxel World Indicator */}
          <div className="flex items-center gap-2 pr-3 border-r border-[#E5DFD3]">
            <div className="w-4 h-4 rounded bg-[#5B8C36] border border-[#3E6523] flex items-center justify-center text-[9px] text-white font-pixel">
              MC
            </div>
            <span className="font-semibold text-slate-800 hidden sm:inline">Voxel World</span>
          </div>

          {/* Interactive Block Bounce Action */}
          <button
            onClick={handleTriggerBounce}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#F3EFE6] border border-[#E5DFD3] transition-colors cursor-pointer text-[#173420]"
            title="Trigger Island Physics Bounce"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#5B8C36]" />
            <span>Bounce Island</span>
          </button>

          {/* Audio Synthesizer Toggle */}
          <button
            onClick={handleToggleSound}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
              isMuted
                ? 'bg-[#FAF8F5] border-[#E5DFD3] text-slate-400 hover:text-slate-600'
                : 'bg-[#EAF3EA] border-[#B7D3B5] text-[#173420] hover:bg-[#DFEDDF]'
            }`}
            title={isMuted ? 'Unmute Minecraft Sounds' : 'Mute Sounds'}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#5B8C36]" />}
            <span>{isMuted ? 'Muted' : 'Audio On'}</span>
          </button>

          {/* Camera Reset to Hero */}
          <button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              sounds.playPop();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#F3EFE6] border border-[#E5DFD3] transition-colors cursor-pointer text-[#173420]"
            title="Reset Camera to Hero"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
            <span className="hidden sm:inline">Top</span>
          </button>
        </div>
      </aside>
    </>
  );
};
