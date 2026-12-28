import React from 'react';
import {
  ArrowRight,
  Briefcase,
  CalendarClock,
  GraduationCap,
  MonitorCheck,
  Star,
  Trophy,
  Users,
} from 'lucide-react';
import {
  ABOUT_FEATURES,
  COURSES,
  HOME_STATS,
  IMAGES,
  PageId,
  ReviewItem,
} from '../data/instituteData';
import { BrandMark } from '../components/Logo';
import { CourseIcon } from '../components/CourseIcon';
import { GoogleGLogo, StarRow } from '../components/GoogleBadge';

interface HomePageProps {
  reviews: ReviewItem[];
  onNavigate: (page: PageId) => void;
  onSelectCourse: (courseId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  reviews,
  onNavigate,
  onSelectCourse,
}) => {
  const popularCourses = COURSES.filter((c) => c.featuredOnHome).slice(0, 5);
  const homeTestimonials = reviews.slice(0, 3);

  const renderStatIcon = (icon: 'cap' | 'star' | 'trophy') => {
    switch (icon) {
      case 'cap':
        return <GraduationCap className="w-8 h-8 text-[#0C7A3D]" />;
      case 'star':
        return <Star className="w-8 h-8 fill-[#18A84B] text-[#18A84B]" />;
      case 'trophy':
        return <Trophy className="w-8 h-8 text-[#0C7A3D]" />;
    }
  };

  const renderFeatureIcon = (icon: 'users' | 'practice' | 'calendar' | 'career') => {
    switch (icon) {
      case 'users':
        return <Users className="w-5 h-5 text-white" />;
      case 'practice':
        return <MonitorCheck className="w-5 h-5 text-white" />;
      case 'calendar':
        return <CalendarClock className="w-5 h-5 text-white" />;
      case 'career':
        return <Briefcase className="w-5 h-5 text-white" />;
    }
  };

  return (
    <div className="w-full bg-white">
      {/* 1. HERO SECTION — 100% Real Interactive HTML/React UI */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#F7FAF8] via-white to-[#F2F7F4] border-b border-[#E5EFE9]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[430px] lg:min-h-[465px]">
          {/* Left Content Panel */}
          <div className="relative lg:col-span-6 flex items-center z-10 bg-transparent">
            {/* Subtle top-left dot pattern matching reference */}
            <div
              className="hidden sm:block absolute left-0 top-0 w-36 h-44 hero-dot-grid opacity-75 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative w-full max-w-[610px] ml-auto px-5 sm:px-8 lg:pl-14 lg:pr-12 py-10 lg:py-11">
              <div className="inline-flex items-center bg-[#CBEAD5] text-[#05582D] font-display font-bold text-[13px] px-4 py-1 rounded-full mb-4">
                Learn • Practice • Grow
              </div>

              <h1 className="font-display font-extrabold tracking-tight leading-[1.06] text-[36px] sm:text-[46px] xl:text-[52px]">
                <span className="block text-[#05582D]">Technolangs</span>
                <span className="block text-[#0F1D14]">IT Training Institute</span>
              </h1>

              <p className="font-display font-extrabold text-[#0F1D14] text-[18px] sm:text-[21px] mt-3 tracking-tight">
                Build Your Skills • Boost Your Career
              </p>

              <p className="text-[#3C4D42] text-[15px] sm:text-[15.5px] leading-[1.6] mt-2.5 max-w-[490px]">
                Get professional training in Web Development, Graphic Designing,
                Digital Marketing and more, with expert trainers and hands-on
                practice.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('courses')}
                  className="inline-flex items-center gap-2 bg-[#05582D] hover:bg-[#034625] text-white font-display font-semibold text-[14.5px] px-6 py-3 rounded-full transition-colors cursor-pointer shadow-[0_6px_18px_rgba(5,88,45,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#05582D]"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center justify-center bg-white hover:bg-[#EFF7F2] text-[#0F1D14] border border-[#1E3B28]/50 font-display font-bold text-[14.5px] px-7 py-3 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#05582D]"
                >
                  About Us
                </button>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-5 mt-8 pt-1 max-w-[515px]">
                {HOME_STATS.map((stat, idx) => (
                  <div
                    key={stat.id}
                    className={`flex items-center gap-2.5 ${
                      idx > 0 ? 'border-l border-[#C9DBD0] pl-2.5 sm:pl-4' : ''
                    }`}
                  >
                    <div className="shrink-0">{renderStatIcon(stat.icon)}</div>
                    <div className="min-w-0">
                      <div className="font-display font-extrabold text-[#0F1D14] text-[18px] sm:text-[22px] leading-none tabular-nums">
                        {stat.value}
                      </div>
                      <div className="text-[11px] sm:text-[12px] text-[#3F5145] font-medium mt-1 leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Lab Photo with Double-Layer Curved Emerald Ribbon */}
          <div className="relative lg:col-span-6 min-h-[300px] sm:min-h-[360px] lg:min-h-full overflow-hidden bg-[#EAF2EC]">
            <img
              src={IMAGES.heroLab}
              alt="Technolangs IT Training Institute student giving thumbs up in modern computer lab"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[76%_16%]"
            />

            {/* Wall-mounted Technolangs logo blended softly on empty white wall area */}
            <div
              className="hidden sm:flex flex-col items-center pointer-events-none select-none absolute top-[10%] left-[22%] lg:left-[23%] opacity-85 mix-blend-multiply"
              aria-hidden="true"
            >
              <BrandMark variant="light" className="w-12 h-11 lg:w-14 lg:h-12 opacity-90" />
              <div className="font-display font-extrabold text-[#05582D] text-[20px] lg:text-[24px] leading-none tracking-tight mt-0.5">
                Technolangs
              </div>
              <div className="font-sans font-bold text-[#1B3A28] text-[10px] lg:text-[11.5px] tracking-wide mt-0.5">
                IT Training Institute
              </div>
            </div>

            {/* Layered green curved ribbon matching reference screenshot */}
            <svg
              viewBox="0 0 210 520"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="hidden lg:block absolute left-[-2px] top-0 h-full w-[150px] pointer-events-none z-10"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ribbonBright" x1="20" y1="0" x2="170" y2="520" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#1CB84A" />
                  <stop offset="0.52" stopColor="#0E913D" />
                  <stop offset="1" stopColor="#35D04E" />
                </linearGradient>
                <linearGradient id="ribbonDark" x1="90" y1="0" x2="195" y2="520" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#034B24" />
                  <stop offset="0.55" stopColor="#066B33" />
                  <stop offset="1" stopColor="#055128" />
                </linearGradient>
              </defs>
              {/* Soft outer white sweep matching left column */}
              <path
                d="M0 0H108C28 135 34 360 156 520H0V0Z"
                fill="#F7FAF8"
              />
              {/* Bright green swoosh layer */}
              <path
                d="M46 0H116C42 135 50 360 162 520H98C12 365 6 135 46 0Z"
                fill="url(#ribbonBright)"
              />
              {/* Deep forest green inner curve */}
              <path
                d="M92 0H156C72 132 76 355 180 520H140C48 358 44 135 92 0Z"
                fill="url(#ribbonDark)"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* 2. POPULAR IT COURSES */}
      <section className="max-w-[1220px] mx-auto px-5 lg:px-8 py-12 lg:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <div className="inline-block bg-[#CBEAD5] text-[#05582D] font-display font-bold text-[12.5px] px-3.5 py-1 rounded-full mb-2">
              Our Courses
            </div>
            <h2 className="font-display font-extrabold text-[#0F1D14] text-[28px] sm:text-[32px] tracking-tight leading-tight">
              Popular IT Courses
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('courses')}
            className="inline-flex items-center gap-2 self-start sm:self-auto bg-[#DFF1E5] hover:bg-[#CBEAD5] text-[#05582D] font-display font-bold text-[13.5px] px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View All Courses</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {popularCourses.map((course) => (
            <button
              key={course.id}
              type="button"
              onClick={() => onSelectCourse(course.id)}
              className="group text-left bg-white border border-[#DCEAE1] hover:border-[#0C7A3D] rounded-2xl p-5 shadow-[0_2px_10px_rgba(3,70,37,0.04)] hover:shadow-[0_10px_24px_rgba(3,70,37,0.1)] transition-all flex flex-col justify-between min-h-[178px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05582D]"
            >
              <div>
                <div className="mb-4 inline-flex items-center justify-center">
                  <CourseIcon
                    iconKey={course.iconKey}
                    homeStyle
                    className="w-11 h-11 text-[#0C7A3D] group-hover:text-[#05582D] transition-colors"
                  />
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-extrabold text-[#0F1D14] text-[16.5px] leading-snug group-hover:text-[#05582D] transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-[12.5px] text-[#506256] mt-1 leading-snug">
                      {course.homeDesc}
                    </p>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-[#05582D] text-white flex items-center justify-center shrink-0 mt-1 group-hover:bg-[#0C7A3D] group-hover:translate-x-0.5 transition-all">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. ABOUT TECHNOLANGS */}
      <section className="max-w-[1220px] mx-auto px-5 lg:px-8 pb-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Building exterior photo */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl overflow-hidden shadow-[0_10px_28px_rgba(3,70,37,0.12)] border border-[#DCEAE1] aspect-[4/3] bg-[#E8F3EC]">
              <img
                src={IMAGES.buildingExterior}
                alt="Technolangs IT Training Institute building exterior in D-Ground, Faisalabad"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Copy column */}
          <div className="lg:col-span-5">
            <div className="inline-block bg-[#CBEAD5] text-[#05582D] font-display font-bold text-[12.5px] px-3.5 py-1 rounded-full mb-3">
              About Technolangs
            </div>
            <h2 className="font-display font-extrabold text-[#0F1D14] text-[27px] sm:text-[31px] leading-[1.15] tracking-tight">
              Empowering Students Through Quality Education
            </h2>
            <p className="text-[#3C4D42] text-[14.5px] leading-[1.65] mt-3.5">
              <strong className="text-[#0F1D14] font-semibold">
                Technolangs IT Training Institute
              </strong>
              , located in D-Ground, Faisalabad, is dedicated to providing
              industry-relevant IT skills with expert trainers, modern labs, and
              a supportive learning environment.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="mt-5 inline-flex items-center gap-2 bg-[#05582D] hover:bg-[#034625] text-white font-display font-semibold text-[14px] px-6 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              <span>Know More</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 4 Features column */}
          <div className="lg:col-span-3 flex flex-col gap-4 lg:pl-2">
            {ABOUT_FEATURES.map((feat) => (
              <div key={feat.title} className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#0C7A3D] text-white flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(12,122,61,0.22)]">
                  {renderFeatureIcon(feat.icon)}
                </div>
                <div>
                  <div className="font-display font-bold text-[#0F1D14] text-[14.5px] leading-tight">
                    {feat.title}
                  </div>
                  <div className="text-[12px] text-[#506256] mt-0.5 leading-snug">
                    {feat.subtitle}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. STUDENT TESTIMONIALS */}
      <section className="w-full bg-[#E4F4E9] py-11 lg:py-12 border-t border-[#D3E9DA]">
        <div className="max-w-[1220px] mx-auto px-5 lg:px-8">
          <div className="relative flex flex-col items-center text-center mb-8">
            <div className="inline-block bg-[#CBEAD5] text-[#05582D] font-display font-bold text-[12.5px] px-3.5 py-1 rounded-full mb-2">
              What Our Students Say
            </div>
            <h2 className="font-display font-extrabold text-[#0F1D14] text-[28px] sm:text-[32px] tracking-tight">
              Student Testimonials
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('reviews')}
              className="mt-4 sm:mt-0 sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2 inline-flex items-center gap-2 bg-[#CBEAD5] hover:bg-[#B4E0C2] text-[#05582D] font-display font-bold text-[13px] px-4.5 py-2 rounded-full transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>View All Reviews</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {homeTestimonials.map((rev) => (
              <div
                key={rev.id}
                className="bg-white rounded-2xl p-5 border border-[#DCEAE1] shadow-[0_4px_14px_rgba(3,70,37,0.05)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-[#DFF1E5] border border-[#CBEAD5] shrink-0 flex items-center justify-center">
                        {rev.avatar ? (
                          <img
                            src={rev.avatar}
                            alt={rev.name}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full ${rev.avatarClass || 'object-cover object-top'}`}
                          />
                        ) : (
                          <span className="font-display font-bold text-[#05582D] text-[15px]">
                            {rev.initials}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-[#0F1D14] text-[14.5px] leading-tight truncate">
                          {rev.name}
                        </div>
                        <div className="text-[11.5px] text-[#5C6E62] mt-0.5">
                          {rev.reviewCountLabel}
                        </div>
                        <div className="mt-1">
                          <StarRow rating={rev.rating} size="sm" />
                        </div>
                      </div>
                    </div>
                    <GoogleGLogo className="w-5 h-5 shrink-0 mt-0.5" />
                  </div>
                  <p className="text-[13.5px] text-[#2F4136] leading-[1.55] mt-3.5">
                    {rev.homeText || rev.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
