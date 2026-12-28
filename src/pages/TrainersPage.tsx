import React from 'react';
import { ArrowRight, Globe, GraduationCap, Linkedin, Mail } from 'lucide-react';
import { IMAGES, PageId, TRAINERS, TrainerItem } from '../data/instituteData';
import { PageBanner } from '../components/PageBanner';

interface TrainersPageProps {
  onNavigate: (page: PageId) => void;
  onSelectTrainer: (trainer: TrainerItem) => void;
  onOpenApply: (courseId?: string) => void;
}

export const TrainersPage: React.FC<TrainersPageProps> = ({
  onNavigate,
  onSelectTrainer,
  onOpenApply,
}) => {
  return (
    <div className="w-full bg-white">
      <PageBanner
        title="Our Expert Trainers"
        subtitle="Learn from Industry Professionals"
        breadcrumb="Trainers"
        image={IMAGES.trainerFemaleBanner}
        imageAlt="Smiling Technolangs female IT trainer in modern computer lab"
        imageClassName="object-cover object-[75%_16%]"
        onNavigateHome={onNavigate}
      />

      <section className="max-w-[1220px] mx-auto px-5 lg:px-8 py-12 lg:py-14">
        <div className="text-center max-w-2xl mx-auto mb-9">
          <div className="inline-block bg-[#CBEAD5] text-[#05582D] font-display font-bold text-[12.5px] px-4 py-1 rounded-full mb-2">
            Our Team
          </div>
          <h2 className="font-display font-extrabold text-[#0F1D14] text-[30px] sm:text-[34px] tracking-tight">
            Meet Our Trainers
          </h2>
          <p className="text-[#46594D] text-[14.5px] sm:text-[15px] mt-2 leading-relaxed">
            Our trainers are experienced professionals, dedicated to helping you
            learn and grow in the IT industry.
          </p>
        </div>

        {/* 4 Trainers Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRAINERS.map((trainer) => (
            <div
              key={trainer.id}
              onClick={() => onSelectTrainer(trainer)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectTrainer(trainer);
                }
              }}
              className="group bg-white border border-[#DCEAE1] hover:border-[#0C7A3D] rounded-2xl overflow-hidden shadow-[0_3px_14px_rgba(3,70,37,0.05)] hover:shadow-[0_12px_28px_rgba(3,70,37,0.12)] transition-all cursor-pointer flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05582D]"
            >
              <div className="aspect-[4/4.2] w-full overflow-hidden bg-[#E7F3EB]">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full transition-transform duration-300 ${trainer.imageClass}`}
                />
              </div>

              <div className="p-5 text-center flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-extrabold text-[#0F1D14] text-[18px] leading-snug group-hover:text-[#05582D] transition-colors">
                    {trainer.name}
                  </h3>
                  <p className="text-[13.5px] font-medium text-[#4D6053] mt-0.5">
                    {trainer.role}
                  </p>
                </div>

                <div
                  className="mt-4 inline-flex items-center justify-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <a
                    href={trainer.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${trainer.name} LinkedIn`}
                    className="w-7 h-7 rounded-md bg-[#DFF1E5] text-[#05582D] hover:bg-[#05582D] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={trainer.email}
                    aria-label={`Email ${trainer.name}`}
                    className="w-7 h-7 rounded-md bg-[#DFF1E5] text-[#05582D] hover:bg-[#05582D] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={trainer.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${trainer.name} Website`}
                    className="w-7 h-7 rounded-md bg-[#DFF1E5] text-[#05582D] hover:bg-[#05582D] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Join Technolangs Today CTA Banner */}
        <div className="mt-10 bg-[#E4F4E9] border border-[#CFE7D7] rounded-2xl px-6 sm:px-9 py-6 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
            <div className="w-14 h-14 rounded-2xl bg-white text-[#0C7A3D] flex items-center justify-center shrink-0 shadow-sm">
              <GraduationCap className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-[#0F1D14] text-[21px] sm:text-[23px] leading-tight">
                Join Technolangs Today
              </h3>
              <p className="text-[#3C4D42] text-[14px] mt-0.5">
                Learn from the best and take your career to the next level.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenApply()}
            className="inline-flex items-center gap-2 bg-[#05582D] hover:bg-[#034625] text-white font-display font-semibold text-[14px] px-6 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Apply Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
