import React from 'react';
import { ArrowRight, Headphones, MapPin, Phone } from 'lucide-react';
import { INSTITUTE_INFO, PageId } from '../data/instituteData';

interface FooterProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentPage, onNavigate }) => {
  if (currentPage !== 'home') {
    return null;
  }

  return (
    <footer className="w-full mt-auto">
      {/* Green Help Strip — shown on Home matching reference image */}
      <div className="bg-[#05582D] text-white">
        <div className="max-w-[1220px] mx-auto px-5 lg:px-8 py-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-4 flex items-center gap-3.5 md:border-r md:border-white/20 md:pr-5">
              <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Headphones className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-[17px] leading-tight">
                  Need Help? Get in Touch
                </div>
                <div className="text-[12.5px] text-emerald-100/90 mt-0.5">
                  Our team is always here to help you!
                </div>
              </div>
            </div>

            <div className="md:col-span-3 flex items-center gap-3 md:border-r md:border-white/20 md:pr-5">
              <Phone className="w-5 h-5 text-white shrink-0" />
              <a
                href={INSTITUTE_INFO.phoneHref}
                className="font-display font-semibold text-[15px] hover:text-emerald-200 transition-colors tabular-nums whitespace-nowrap"
              >
                {INSTITUTE_INFO.phone}
              </a>
            </div>

            <div className="md:col-span-3 flex items-center gap-3 md:border-r md:border-white/20 md:pr-5">
              <MapPin className="w-5 h-5 text-white shrink-0" />
              <a
                href={INSTITUTE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] font-medium leading-snug hover:text-emerald-200 transition-colors"
              >
                4th Floor, Tower, Saleemi St,
                <br />
                D-Ground, Faisalabad
              </a>
            </div>

            <div className="md:col-span-2 flex md:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 bg-white text-[#05582D] hover:bg-emerald-50 text-[13.5px] font-bold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
