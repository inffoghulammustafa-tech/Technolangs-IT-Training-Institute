import React from 'react';
import { ArrowRight, Binoculars, Check, Target } from 'lucide-react';
import { IMAGES, PageId } from '../data/instituteData';
import { PageBanner } from '../components/PageBanner';

interface AboutPageProps {
  totalReviews: number;
  avgRating: number;
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  totalReviews,
  avgRating,
  onNavigate,
}) => {
  const highlights = [
    '10K+ Students Trained',
    '10+ Professional Courses',
    `${avgRating.toFixed(1)}/5 Google Rating (${totalReviews} Reviews)`,
  ];

  return (
    <div className="w-full bg-white">
      <PageBanner
        title="About Technolangs"
        subtitle="Empowering Students Through Quality Education"
        breadcrumb="About Us"
        image={IMAGES.buildingExterior}
        imageAlt="Technolangs IT Training Institute building facade"
        imageClassName="object-cover object-[70%_48%]"
        onNavigateHome={onNavigate}
      />

      {/* Our Story */}
      <section className="max-w-[1220px] mx-auto px-5 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="inline-block bg-[#CBEAD5] text-[#05582D] font-display font-bold text-[12.5px] px-3.5 py-1 rounded-full mb-3">
              Our Story
            </div>
            <h2 className="font-display font-extrabold text-[#0F1D14] text-[30px] sm:text-[36px] leading-[1.14] tracking-tight">
              A Leading IT Training Institute in Faisalabad
            </h2>
            <p className="text-[#3C4D42] text-[15px] leading-[1.68] mt-4">
              Technolangs IT Training Institute, located at D-Ground,
              Faisalabad, is committed to providing industry-relevant skills in
              a professional environment. Our mission is to equip students with
              the latest technologies and help them build successful careers in
              the IT field.
            </p>

            <ul className="mt-5 space-y-2.5">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#0C7A3D] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                  </span>
                  <span className="font-display font-bold text-[#0F1D14] text-[14.5px] tabular-nums">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="mt-7 inline-flex items-center gap-2 bg-[#05582D] hover:bg-[#034625] text-white font-display font-semibold text-[14.5px] px-6 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(3,70,37,0.12)] border border-[#DCEAE1] aspect-[4/3] bg-[#E8F3EC]">
              <img
                src={IMAGES.classroomSeminar}
                alt="Trainer delivering a seminar inside Technolangs classroom"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Vision */}
      <section className="w-full bg-[#E4F4E9] py-12 lg:py-14 border-t border-[#D3E9DA]">
        <div className="max-w-[1040px] mx-auto px-5 lg:px-8">
          <h2 className="font-display font-extrabold text-[#0F1D14] text-[28px] sm:text-[32px] text-center mb-8 tracking-tight">
            Our Mission & Vision
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-7 border border-[#DCEAE1] shadow-[0_4px_16px_rgba(3,70,37,0.05)] flex items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-[#E4F4E9] text-[#05582D] flex items-center justify-center shrink-0">
                <Target className="w-8 h-8" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-[#0F1D14] text-[20px]">
                  Our Mission
                </h3>
                <p className="text-[#3C4D42] text-[14.5px] leading-relaxed mt-1.5">
                  To provide high-quality IT training and promote digital skills
                  in Pakistan.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-[#DCEAE1] shadow-[0_4px_16px_rgba(3,70,37,0.05)] flex items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-[#E4F4E9] text-[#05582D] flex items-center justify-center shrink-0">
                <Binoculars className="w-8 h-8" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-[#0F1D14] text-[20px]">
                  Our Vision
                </h3>
                <p className="text-[#3C4D42] text-[14.5px] leading-relaxed mt-1.5">
                  To become the most trusted IT training institute in Pakistan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
