import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES, PageId, ReviewItem } from '../data/instituteData';
import { PageBanner } from '../components/PageBanner';
import { StarRow } from '../components/GoogleBadge';

interface ReviewsPageProps {
  reviews: ReviewItem[];
  totalReviews: number;
  avgRating: number;
  breakdown: { stars: number; count: number }[];
  onNavigate: (page: PageId) => void;
  onOpenReviewModal: () => void;
}

export const ReviewsPage: React.FC<ReviewsPageProps> = ({
  reviews,
  totalReviews,
  avgRating,
  breakdown,
  onNavigate,
  onOpenReviewModal,
}) => {
  return (
    <div className="w-full bg-white">
      <PageBanner
        title="Student Reviews"
        subtitle="What Our Students Say"
        breadcrumb="Reviews"
        image={IMAGES.heroLab}
        imageAlt="Happy Technolangs student smiling in computer lab"
        imageClassName="object-cover object-[76%_20%]"
        onNavigateHome={onNavigate}
      />

      <section className="max-w-[1220px] mx-auto px-5 lg:px-8 py-12 lg:py-14">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-9">
          <div className="inline-block bg-[#CBEAD5] text-[#05582D] font-display font-bold text-[12.5px] px-4 py-1 rounded-full mb-2">
            Our Reviews
          </div>
          <h2 className="font-display font-extrabold text-[#0F1D14] text-[30px] sm:text-[34px] tracking-tight">
            Real Feedback. Real Success.
          </h2>
          <p className="text-[#46594D] text-[14.5px] sm:text-[15px] mt-1.5">
            Here&apos;s what our students have to say about their experience at
            Technolangs.
          </p>
        </div>

        {/* Rating Summary Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pb-9 mb-8 border-b border-[#E5EFE9]">
          {/* Big Score */}
          <div className="md:col-span-3 flex flex-col items-center justify-center text-center">
            <div className="font-display font-extrabold text-[#0F1D14] text-[48px] leading-none tabular-nums">
              {avgRating.toFixed(1)}
            </div>
            <div className="mt-2">
              <StarRow rating={avgRating} size="md" />
            </div>
            <div className="text-[13px] font-medium text-[#4E6154] mt-1.5 tabular-nums">
              Based on {totalReviews} reviews
            </div>
          </div>

          {/* Horizontal Breakdown Bars */}
          <div className="md:col-span-6 space-y-2.5">
            {breakdown.map((row) => {
              const pct = totalReviews > 0 ? Math.max(2, (row.count / totalReviews) * 100) : 0;
              return (
                <div key={row.stars} className="flex items-center gap-3 text-[13px] font-semibold">
                  <span className="w-8 text-[#0F1D14] inline-flex items-center gap-1 tabular-nums shrink-0">
                    {row.stars}
                    <span className="text-[#0C7A3D]">★</span>
                  </span>
                  <div className="flex-1 h-2.5 bg-[#E6EFEA] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#189444] rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-9 text-right text-[#46594D] tabular-nums shrink-0">
                    {row.count}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Write a Review Button */}
          <div className="md:col-span-3 flex justify-center md:justify-end">
            <button
              type="button"
              onClick={onOpenReviewModal}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#05582D] text-[#05582D] hover:text-white border-2 border-[#05582D] font-display font-bold text-[14px] px-6 py-2.5 rounded-full transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Write a Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((rev) => (
            <article
              key={rev.id}
              className="bg-[#F8FCFA] rounded-2xl p-6 border border-[#E1EDE6] shadow-[0_3px_12px_rgba(3,70,37,0.04)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3.5">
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
                    <h3 className="font-display font-bold text-[#0F1D14] text-[15px] leading-tight truncate">
                      {rev.name}
                    </h3>
                    <div className="mt-1">
                      <StarRow rating={rev.rating} size="sm" />
                    </div>
                  </div>
                </div>
                <p className="text-[14px] text-[#2F4136] leading-[1.6] mt-4">
                  {rev.text}
                </p>
              </div>
              {rev.course && (
                <div className="mt-4 pt-3 border-t border-[#E5EFE9] flex items-center justify-between text-[12px] text-[#5B6D62]">
                  <span>{rev.course}</span>
                  <span>{rev.date}</span>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
