import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { COURSES, IMAGES, PageId, WHY_CHOOSE_US } from '../data/instituteData';
import { PageBanner } from '../components/PageBanner';
import { CourseIcon } from '../components/CourseIcon';

interface CoursesPageProps {
  onNavigate: (page: PageId) => void;
  onSelectCourse: (courseId: string) => void;
  onOpenApply: (courseId?: string) => void;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({
  onNavigate,
  onSelectCourse,
  onOpenApply,
}) => {
  return (
    <div className="w-full bg-white">
      <PageBanner
        title="Our Courses"
        subtitle="Learn In-Demand Skills For a Better Future"
        breadcrumb="Courses"
        image={IMAGES.coursesLaptopBanner}
        imageAlt="Modern laptop displaying glowing green graduation cap icon"
        imageClassName="object-cover object-right"
        onNavigateHome={onNavigate}
      />

      <section className="max-w-[1220px] mx-auto px-5 lg:px-8 py-12 lg:py-14">
        <div className="text-center mb-9">
          <div className="inline-block bg-[#CBEAD5] text-[#05582D] font-display font-bold text-[12.5px] px-4 py-1 rounded-full mb-2">
            Popular Courses
          </div>
          <h2 className="font-display font-extrabold text-[#0F1D14] text-[30px] sm:text-[34px] tracking-tight">
            Explore Our IT Courses
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3x2 Course Cards Grid */}
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {COURSES.map((course) => (
              <div
                key={course.id}
                onClick={() => onSelectCourse(course.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCourse(course.id);
                  }
                }}
                className="group bg-[#F7FBF8] hover:bg-white border border-[#DFECE4] hover:border-[#0C7A3D] rounded-2xl p-6 text-center shadow-[0_3px_14px_rgba(3,70,37,0.04)] hover:shadow-[0_12px_28px_rgba(3,70,37,0.1)] transition-all flex flex-col items-center justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05582D]"
              >
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#E4F4E9] group-hover:bg-[#05582D] flex items-center justify-center mb-4 transition-colors">
                    <CourseIcon
                      iconKey={course.iconKey}
                      className="w-8 h-8 text-[#0C7A3D] group-hover:text-white transition-colors"
                    />
                  </div>
                  <h3 className="font-display font-extrabold text-[#0F1D14] text-[18px] leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-[13px] text-[#4E6154] leading-relaxed mt-1.5 min-h-[40px]">
                    {course.cardDesc}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-display font-bold text-[#05582D] group-hover:text-[#0C7A3D]">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            ))}
          </div>

          {/* Why Choose Us Sidebar Card */}
          <aside className="lg:col-span-3 bg-[#E4F4E9] border border-[#CFE7D7] rounded-2xl pt-6 px-6 flex flex-col justify-between overflow-hidden">
            <div>
              <h3 className="font-display font-extrabold text-[#0F1D14] text-[20px] mb-4">
                Why Choose Us?
              </h3>

              <ul className="space-y-3">
                {WHY_CHOOSE_US.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#0C7A3D] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                    </span>
                    <span className="font-display font-semibold text-[#13251A] text-[14px]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onOpenApply()}
                className="mt-6 inline-flex items-center justify-center gap-2 bg-[#05582D] hover:bg-[#034625] text-white font-display font-semibold text-[14px] px-6 py-2.5 rounded-full transition-colors cursor-pointer shadow-[0_6px_14px_rgba(5,88,45,0.18)]"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 -mx-6 h-[175px] overflow-hidden relative">
              <img
                src={IMAGES.heroLab}
                alt="Happy Technolangs student in green hoodie"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[78%_18%]"
              />
              <div
                className="absolute inset-x-0 top-0 h-10 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(228,244,233,1) 0%, rgba(228,244,233,0) 100%)',
                }}
              />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
