import React from 'react';
import { ChevronRight } from 'lucide-react';
import { PageId } from '../data/instituteData';

interface PageBannerProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
  image?: string;
  imageAlt?: string;
  imageClassName?: string;
  customVisual?: React.ReactNode;
  onNavigateHome: (page: PageId) => void;
}

export const PageBanner: React.FC<PageBannerProps> = ({
  title,
  subtitle,
  breadcrumb,
  image,
  imageAlt = '',
  imageClassName = 'object-cover object-center',
  customVisual,
  onNavigateHome,
}) => {
  return (
    <section className="relative w-full h-[215px] sm:h-[245px] lg:h-[265px] overflow-hidden bg-[#034625]">
      {/* Right-aligned background photography */}
      {image && (
        <img
          src={image}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full ${imageClassName}`}
        />
      )}

      {/* Custom right-side visual (e.g., Contact 3D pin banner) */}
      {customVisual}

      {/* Deep emerald directional scrim matching reference banners */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(96deg, rgba(2,66,34,0.97) 0%, rgba(4,82,42,0.93) 38%, rgba(6,104,52,0.45) 66%, rgba(3,70,37,0.12) 100%)',
        }}
      />

      {/* Subtle curved emerald light accent wave */}
      <svg
        viewBox="0 0 1440 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 190C240 250 480 120 760 185C1010 245 1230 165 1440 215V280H0V190Z"
          fill="#18A84B"
        />
      </svg>

      {/* Banner Text */}
      <div className="relative z-10 max-w-[1220px] mx-auto px-5 lg:px-8 h-full flex flex-col justify-center">
        <h1 className="font-display font-extrabold text-white text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.08] tracking-tight">
          {title}
        </h1>
        <p className="font-display font-semibold text-white/95 text-[16px] sm:text-[19px] mt-2">
          {subtitle}
        </p>
        <div className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-emerald-100/95">
          <button
            type="button"
            onClick={() => onNavigateHome('home')}
            className="hover:text-white underline-offset-4 hover:underline cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-emerald-300" />
          <span className="text-white font-semibold">{breadcrumb}</span>
        </div>
      </div>
    </section>
  );
};
