import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Menu,
  Phone,
  Star,
  X,
} from 'lucide-react';
import { COURSES, INSTITUTE_INFO, PageId } from '../data/instituteData';
import { Logo } from './Logo';
import { SocialIcons } from './GoogleBadge';

interface HeaderProps {
  currentPage: PageId;
  totalReviews: number;
  avgRating: number;
  onNavigate: (page: PageId) => void;
  onSelectCourse: (courseId: string) => void;
  onOpenApply: (courseId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  totalReviews,
  avgRating,
  onNavigate,
  onSelectCourse,
  onOpenApply,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems: { id: PageId; label: string; hasDropdown?: boolean }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'courses', label: 'Courses', hasDropdown: true },
    { id: 'trainers', label: 'Our Trainers' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (page: PageId) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_12px_rgba(3,70,37,0.06)]">
      {/* Top deep green utility bar — matches Home screenshot */}
      {currentPage === 'home' && (
        <div className="hidden md:block bg-[#034625] text-white">
          <div className="max-w-[1220px] mx-auto px-5 lg:px-8 h-9 flex items-center justify-between text-[12.5px] font-medium">
            <div className="flex items-center gap-6 min-w-0">
              <a
                href={INSTITUTE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-emerald-200 transition-colors whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span>{INSTITUTE_INFO.address}</span>
              </a>
              <a
                href={INSTITUTE_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-emerald-200 transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span>{INSTITUTE_INFO.phone}</span>
              </a>
              <button
                type="button"
                onClick={() => handleLinkClick('reviews')}
                className="inline-flex items-center gap-1.5 hover:text-emerald-200 transition-colors whitespace-nowrap tabular-nums cursor-pointer"
              >
                <Star className="w-3.5 h-3.5 fill-white text-white shrink-0" />
                <span>
                  {avgRating.toFixed(1)} ({totalReviews} Reviews)
                </span>
              </button>
            </div>
            <SocialIcons size="sm" tone="white" />
          </div>
        </div>
      )}

      {/* Main navigation bar */}
      <div className="bg-white border-b border-[#E7EFEA]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-5 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05582D] rounded-lg cursor-pointer shrink-0"
            aria-label="Technolangs IT Training Institute Home"
          >
            <Logo variant="light" compact={currentPage !== 'home'} />
          </button>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1.5 xl:gap-2.5"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const isActive = currentPage === item.id;

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.id}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => handleLinkClick('courses')}
                      aria-expanded={dropdownOpen}
                      className={`inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05582D] ${
                        isActive
                          ? 'bg-[#05582D] text-white'
                          : 'text-[#13251A] hover:text-[#05582D] hover:bg-[#EFF7F2]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          dropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {dropdownOpen && (
                      <div className="absolute left-0 top-full pt-2 w-64 z-50">
                        <div className="bg-white rounded-xl border border-[#DCEAE1] shadow-[0_14px_34px_rgba(3,70,37,0.12)] py-2 overflow-hidden">
                          {COURSES.map((course) => (
                            <button
                              key={course.id}
                              type="button"
                              onClick={() => {
                                setDropdownOpen(false);
                                onSelectCourse(course.id);
                              }}
                              className="w-full text-left px-4 py-2.5 hover:bg-[#EFF7F2] transition-colors flex items-center justify-between gap-2 cursor-pointer group"
                            >
                              <div>
                                <div className="text-[13.5px] font-semibold text-[#102016] group-hover:text-[#05582D]">
                                  {course.title}
                                </div>
                                <div className="text-[11.5px] text-[#566A5D]">
                                  {course.duration} · {course.trainer}
                                </div>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-[#05582D] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                            </button>
                          ))}
                          <div className="mt-1 pt-1 border-t border-[#EBF2EE] px-4 py-1.5">
                            <button
                              type="button"
                              onClick={() => handleLinkClick('courses')}
                              className="text-[12.5px] font-semibold text-[#05582D] hover:text-[#034625] inline-flex items-center gap-1 cursor-pointer"
                            >
                              View All Courses
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`px-4 py-1.5 rounded-full text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05582D] ${
                    isActive
                      ? 'bg-[#05582D] text-white'
                      : 'text-[#13251A] hover:text-[#05582D] hover:bg-[#EFF7F2]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenApply()}
              className="hidden sm:inline-flex items-center gap-2 bg-[#05582D] hover:bg-[#034625] text-white text-[14px] font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#05582D]"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-10 h-10 rounded-lg border border-[#DCEAE1] flex items-center justify-center text-[#0F1D14] hover:bg-[#EFF7F2] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#DCEAE1] shadow-lg">
          <div className="max-w-[1220px] mx-auto px-4 py-4 flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-[15px] font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#05582D] text-white'
                      : 'text-[#13251A] hover:bg-[#EFF7F2]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenApply();
              }}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-[#05582D] hover:bg-[#034625] text-white text-[15px] font-semibold px-5 py-3 rounded-full transition-colors cursor-pointer"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
