import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  showTagline?: boolean;
}

export const BrandMark: React.FC<{ variant?: 'light' | 'dark'; className?: string }> = ({
  variant = 'light',
  className = 'h-10 w-10',
}) => {
  const capColor = variant === 'light' ? '#0C7A3D' : '#FFFFFF';
  const accentColor = variant === 'light' ? '#18A84B' : '#35C969';

  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Graduation cap diamond top */}
      <path d="M32 4L4 17.5L32 31L60 17.5L32 4Z" fill={capColor} />
      {/* Subtle top highlight */}
      <path d="M32 4L32 31L60 17.5L32 4Z" fill={accentColor} fillOpacity="0.35" />
      {/* Shielded T monogram base */}
      <path
        d="M17 26.5V41C17 44.5 23.5 51.5 32 53C40.5 51.5 47 44.5 47 41V26.5L32 33.8L17 26.5Z"
        fill={capColor}
      />
      {/* Stylized white T cutout */}
      <path
        d="M23.5 31.5H40.5V35.2H34V47.8H30V35.2H23.5V31.5Z"
        fill={variant === 'light' ? '#FFFFFF' : '#0F171A'}
      />
      {/* Tassel */}
      <path d="M53.5 20.5V34.5" stroke={accentColor} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="53.5" cy="36.2" r="2.6" fill={accentColor} />
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  compact = false,
  showTagline = false,
}) => {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <BrandMark
        variant={variant}
        className={compact ? 'h-9 w-10 shrink-0' : 'h-10 w-11 shrink-0'}
      />
      <span className="flex flex-col leading-none text-left">
        <span
          className={`font-display font-extrabold tracking-tight ${
            compact ? 'text-[19px]' : 'text-[23px]'
          } ${isLight ? 'text-[#0F1D14]' : 'text-white'}`}
        >
          Technolangs
        </span>
        <span
          className={`font-sans font-semibold tracking-[0.01em] mt-0.5 ${
            compact ? 'text-[10.5px]' : 'text-[11.5px]'
          } ${isLight ? 'text-[#1E3325]' : 'text-emerald-100/90'}`}
        >
          IT Training Institute
        </span>
        {showTagline && (
          <span className="font-sans text-[11px] font-medium text-emerald-200/80 mt-1.5 tracking-wide">
            Learn Today, Lead Tomorrow
          </span>
        )}
      </span>
    </span>
  );
};
