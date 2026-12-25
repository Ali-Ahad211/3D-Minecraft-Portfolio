import React, { useState } from 'react';
import { sounds } from '../utils/audio';

export const CreeperIcon: React.FC<{ size?: number; className?: string }> = ({ size = 28, className = '' }) => {
  const [isHissing, setIsHissing] = useState(false);

  const handleClick = () => {
    setIsHissing(true);
    sounds.playPop();
    setTimeout(() => setIsHissing(false), 600);
  };

  return (
    <div
      onClick={handleClick}
      className={`inline-block cursor-pointer select-none transition-transform duration-150 ${
        isHissing ? 'scale-125 rotate-6' : 'hover:scale-110 active:scale-95'
      } ${className}`}
      style={{ width: size, height: size }}
      title="Click the Creeper!"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="rounded shadow-sm"
      >
        {/* Creeper face background */}
        <rect width="16" height="16" fill="#4CAF50" />
        {/* Pixel texture specs */}
        <rect x="0" y="0" width="3" height="3" fill="#388E3C" />
        <rect x="13" y="1" width="3" height="3" fill="#66BB6A" />
        <rect x="1" y="12" width="3" height="3" fill="#2E7D32" />
        <rect x="12" y="11" width="3" height="3" fill="#43A047" />

        {/* Eyes */}
        <rect x="3" y="4" width="3" height="3" fill="#1B281B" />
        <rect x="10" y="4" width="3" height="3" fill="#1B281B" />

        {/* Nose bridge */}
        <rect x="6" y="7" width="4" height="4" fill="#1B281B" />

        {/* Mouth sides & bottom */}
        <rect x="4" y="9" width="2" height="5" fill="#1B281B" />
        <rect x="10" y="9" width="2" height="5" fill="#1B281B" />
        <rect x="6" y="11" width="4" height="3" fill="#4CAF50" />
      </svg>
    </div>
  );
};
