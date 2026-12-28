import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CourseItem } from '../data/instituteData';
import { CourseIcon } from './CourseIcon';

interface CourseCardProps {
  course: CourseItem;
  onSelect: (courseId: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onSelect }) => {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(course.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(course.id);
        }
      }}
      className={`group relative bg-white rounded-2xl border border-[#E2ECE6] ${course.borderHoverClass} shadow-[0_6px_22px_rgba(15,29,20,0.08)] hover:shadow-[0_14px_30px_rgba(15,29,20,0.14)] overflow-hidden transition-all duration-200 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05582D]`}
    >
      {/* Top Banner Image */}
      <div className="relative h-[126px] sm:h-[132px] w-full overflow-hidden bg-[#102028]">
        <img
          src={course.bannerImage}
          alt={course.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-8 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.22) 100%)',
          }}
        />
      </div>

      {/* Overlapping Circular Icon Badge */}
      <div className="relative px-4 pt-6 pb-5 flex-1 flex flex-col items-center text-center">
        <div
          className={`absolute -top-6 left-4 w-12 h-12 rounded-full ${course.badgeBgClass} border-[3px] border-white shadow-[0_6px_14px_rgba(0,0,0,0.18)] flex items-center justify-center`}
        >
          <CourseIcon iconKey={course.iconKey} className="w-5 h-5 text-white" />
        </div>

        <h3 className="font-display font-extrabold text-[#0F1D14] text-[17.5px] leading-tight tracking-tight mt-0.5">
          {course.title}
        </h3>

        <p className="text-[12.5px] text-[#3F4E44] leading-[1.45] mt-1.5 min-h-[38px] flex-1">
          {course.cardDesc}
        </p>

        <span
          className={`mt-4 inline-flex items-center justify-center gap-1.5 ${course.buttonBgClass} ${
            course.buttonTextClass || 'text-white'
          } font-display font-bold text-[13px] px-5 py-2 rounded-full transition-all whitespace-nowrap group-hover:translate-y-[-1px]`}
        >
          <span>Learn More</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </div>
  );
};
