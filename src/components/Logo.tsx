import React from "react";

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
  iconColor?: string;
  textColor?: string;
}

export default function Logo({
  className = "",
  iconOnly = false,
  size = 'md',
  iconColor = "text-[#00E5FF]",
  textColor = "text-slate-900"
}: LogoProps) {
  const sizeClasses = {
    sm: { height: "h-6 sm:h-7", icon: "h-5 w-5", spacing: "gap-1.5" },
    md: { height: "h-8 sm:h-9", icon: "h-7 w-7", spacing: "gap-2" },
    lg: { height: "h-11 sm:h-12", icon: "h-10 w-10", spacing: "gap-2.5" }
  };

  const currentSize = sizeClasses[size];

  // The custom 'O' representation as an SVG signifies progress, systems that scale, and forward momentum.
  // Drawn with the gap at the bottom-left quadrant matching the official Eliyo brand guidelines.
  const LogoIcon = (
    <svg 
      viewBox="0 0 100 100" 
      className={`${currentSize.icon} fill-none stroke-current ${iconColor} transition-all duration-300 group-hover:rotate-12`}
      strokeWidth="14"
      strokeLinecap="round"
      id="eliyo-logo-icon"
    >
      <path 
        d="M 15.56 66.06 A 38 38 0 1 1 33.94 84.44" 
        stroke="currentColor"
        strokeLinecap="round"
      />
    </svg>
  );

  if (iconOnly) {
    return LogoIcon;
  }

  return (
    <div className={`flex items-center ${currentSize.spacing} select-none group cursor-pointer ${className}`} id="eliyo-logo-container">
      {/* 
        Unified, premium inline SVG representing the exact wordmark:
        - Sleek custom 'E' made of three slanted bars.
        - Perfectly proportional 'L', 'I', and 'Y'.
        - Signature C-shaped primary cyan 'O' with its gap at the bottom-left.
      */}
      <svg 
        viewBox="0 0 395 100" 
        className={`${currentSize.height} fill-current ${textColor} transition-all duration-300`}
        id="eliyo-full-brand-logo"
      >
        {/* Custom 'E' - three straight parallel horizontal bars matching official Eliyo brand guidelines */}
        <g className="fill-current">
          <rect x="24" y="17" width="76" height="16" />
          <rect x="24" y="42" width="76" height="16" />
          <rect x="24" y="67" width="76" height="16" />
        </g>

        {/* 'L' - Geometric, bold */}
        <path d="M 125 17 L 141 17 L 141 67 L 175 67 L 175 83 L 125 83 Z" className="fill-current" />

        {/* 'I' - Crisp vertical bar */}
        <rect x="200" y="17" width="16" height="66" className="fill-current" />

        {/* 'Y' - Perfectly balanced symmetric polygon elements */}
        <g className="fill-current">
          <rect x="251" y="47" width="16" height="36" />
          <polygon points="231,17 249,17 261,49 243,49" />
          <polygon points="287,17 271,17 259,49 275,49" />
        </g>

        {/* 'O' - The signature high-contrast Neon Cyan core circle with bottom-left progress gap */}
        <path 
          d="M 323.28 64.79 A 35 35 0 1 1 340.21 81.72" 
          stroke="#00E5FF" 
          strokeWidth="14" 
          strokeLinecap="round" 
          fill="none" 
        />
      </svg>
    </div>
  );
}

