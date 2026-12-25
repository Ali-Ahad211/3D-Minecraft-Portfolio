import React from 'react';

export const VoxelGrassLogo: React.FC<{ size?: number; className?: string }> = ({ size = 32, className = '' }) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center transition-transform hover:scale-110 active:scale-95 duration-200 ${className}`}
      style={{ width: size, height: size }}
      title="Minecraft Grass Block"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="filter drop-shadow-sm"
      >
        {/* Isometric top face - Vibrant Grass */}
        <polygon points="16,2 30,9 16,16 2,9" fill="#5B8C36" />
        <polygon points="16,2 23,5.5 16,9 9,5.5" fill="#679E3C" />
        <polygon points="12,7.5 16,9.5 14,10.5 10,8.5" fill="#4B772A" />
        <polygon points="20,7.5 24,9.5 22,10.5 18,8.5" fill="#78B545" />

        {/* Isometric left face - Dirt with grass fringe */}
        <polygon points="2,9 16,16 16,30 2,23" fill="#866043" />
        {/* Grass overhang drips left */}
        <polygon points="2,9 16,16 16,19 14,18 12,20 10,17 7,19 4,16 2,17" fill="#4D7A2D" />
        <rect x="5" y="21" width="3" height="3" fill="#6B4B32" transform="skewY(26.5) scale(0.9, 0.7)" />
        <rect x="10" y="22" width="2" height="2" fill="#543A26" transform="skewY(26.5) scale(0.9, 0.7)" />

        {/* Isometric right face - Dirt with shadow */}
        <polygon points="16,16 30,9 30,23 16,30" fill="#684830" />
        {/* Grass overhang drips right */}
        <polygon points="16,16 30,9 30,17 28,16 26,19 23,17 21,20 18,18 16,19" fill="#3E6523" />
        <rect x="19" y="12" width="3" height="3" fill="#4A3320" transform="skewY(-26.5) scale(0.9, 0.7)" />
        <rect x="24" y="14" width="2" height="2" fill="#543A26" transform="skewY(-26.5) scale(0.9, 0.7)" />
      </svg>
    </div>
  );
};
