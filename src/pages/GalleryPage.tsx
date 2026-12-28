import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Maximize2,
  X,
} from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  IMAGES,
  PageId,
} from '../data/instituteData';
import { PageBanner } from '../components/PageBanner';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
  onOpenApply: () => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({
  onNavigate,
  onOpenApply,
}) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] || null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (cat: GalleryCategory) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <div className="w-full bg-white">
      <PageBanner
        title="Our Gallery"
        subtitle="Inside Technolangs Campus & Labs"
        breadcrumb="Gallery"
        image={IMAGES.galleryWebLab}
        imageAlt="Technolangs IT Training Institute modern web development computer lab"
        imageClassName="object-cover object-center"
        onNavigateHome={onNavigate}
      />

      <section className="max-w-[1220px] mx-auto px-5 lg:px-8 py-12 lg:py-14">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-block bg-[#CBEAD5] text-[#05582D] font-display font-bold text-[12.5px] px-4 py-1 rounded-full mb-2">
            Campus Life
          </div>
          <h2 className="font-display font-extrabold text-[#0F1D14] text-[30px] sm:text-[34px] tracking-tight">
            Explore Our Institute
          </h2>
          <p className="text-[#46594D] text-[14.5px] sm:text-[15px] mt-1.5">
            Take a look at our modern computer labs, practical classes, seminars,
            and collaborative student spaces in D-Ground, Faisalabad.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-9">
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`px-4.5 py-2 rounded-full text-[13.5px] font-display font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05582D] ${
                  isActive
                    ? 'bg-[#05582D] text-white shadow-[0_4px_12px_rgba(5,88,45,0.2)]'
                    : 'bg-[#EFF7F2] text-[#173121] hover:bg-[#CBEAD5] hover:text-[#05582D]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-left bg-white border border-[#DCEAE1] hover:border-[#0C7A3D] rounded-2xl overflow-hidden shadow-[0_3px_14px_rgba(3,70,37,0.05)] hover:shadow-[0_12px_28px_rgba(3,70,37,0.12)] transition-all flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05582D]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E7F3EB]">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full transition-transform duration-300 group-hover:scale-105 ${
                    item.imageClass || 'object-cover object-center'
                  }`}
                />
                <div className="absolute inset-0 bg-[#034625]/0 group-hover:bg-[#034625]/35 transition-colors flex items-center justify-center">
                  <span className="w-10 h-10 rounded-full bg-white/95 text-[#05582D] flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all shadow-md">
                    <Maximize2 className="w-4.5 h-4.5" />
                  </span>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11.5px] font-semibold text-[#0C7A3D]">
                    {item.category}
                  </div>
                  <h3 className="font-display font-bold text-[#0F1D14] text-[15.5px] leading-snug mt-0.5 group-hover:text-[#05582D] transition-colors">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[12.5px] text-[#506256] leading-snug mt-1.5 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom CTA Strip matching Trainers page */}
        <div className="mt-10 bg-[#E4F4E9] border border-[#CFE7D7] rounded-2xl px-6 sm:px-9 py-6 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
            <div className="w-14 h-14 rounded-2xl bg-white text-[#0C7A3D] flex items-center justify-center shrink-0 shadow-sm">
              <GraduationCap className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-[#0F1D14] text-[21px] sm:text-[23px] leading-tight">
                Visit Our Campus in D-Ground
              </h3>
              <p className="text-[#3C4D42] text-[14px] mt-0.5">
                Experience our labs and meet our trainers in person before enrolling.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenApply}
            className="inline-flex items-center gap-2 bg-[#05582D] hover:bg-[#034625] text-white font-display font-semibold text-[14px] px-6 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Apply Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#04140B]/88 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close image preview"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#05582D] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredItems.length) %
                      filteredItems.length
                  );
                }}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#05582D] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
                }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#05582D] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0F1D14] aspect-[16/10] w-full flex items-center justify-center overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-[12px] font-semibold text-[#0C7A3D]">
                  {activeItem.category}
                </div>
                <h3 className="font-display font-extrabold text-[#0F1D14] text-[18px]">
                  {activeItem.title}
                </h3>
                <p className="text-[13.5px] text-[#4B5E52] mt-0.5">
                  {activeItem.caption}
                </p>
              </div>
              <div className="text-[12.5px] font-semibold text-[#5C6E62] tabular-nums shrink-0">
                {lightboxIndex + 1} / {filteredItems.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
