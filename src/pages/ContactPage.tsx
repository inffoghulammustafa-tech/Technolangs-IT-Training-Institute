import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { INSTITUTE_INFO, PageId } from '../data/instituteData';
import { PageBanner } from '../components/PageBanner';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
  onSaveInquiry: (inquiry: { name: string; email: string; message: string }) => void;
}

const ContactBannerVisual: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Soft architectural light office gradient */}
    <div
      className="w-full h-full"
      style={{
        background:
          'linear-gradient(180deg, #D9E6EE 0%, #EEF4F7 54%, #CBD8DE 54.5%, #BAC8CF 100%)',
      }}
    />
    {/* Blurred window pane stripes suggesting modern office */}
    <div className="hidden sm:flex absolute right-[12%] top-0 h-[55%] gap-10 opacity-45">
      <div className="w-28 h-full bg-white/60 blur-[1px]" />
      <div className="w-36 h-full bg-[#B5CBD8]/50 blur-[1px]" />
      <div className="w-24 h-full bg-white/50 blur-[1px]" />
    </div>
    {/* Glossy 3D Emerald Location Pin sitting on desk */}
    <div className="absolute right-[9%] sm:right-[15%] bottom-[16%] flex flex-col items-center">
      <svg
        viewBox="0 0 120 150"
        className="w-24 h-28 sm:w-28 sm:h-34 drop-shadow-[0_14px_18px_rgba(3,70,37,0.35)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pinBody" x1="20" y1="8" x2="96" y2="128" gradientUnits="userSpaceOnUse">
            <stop stopColor="#43D66F" />
            <stop offset="0.48" stopColor="#0E9141" />
            <stop offset="1" stopColor="#045228" />
          </linearGradient>
          <linearGradient id="pinHighlight" x1="35" y1="15" x2="62" y2="70" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M60 8C33.5 8 12 29.3 12 55.6C12 89.2 51.8 130.6 57.6 136.4C58.9 137.7 61.1 137.7 62.4 136.4C68.2 130.6 108 89.2 108 55.6C108 29.3 86.5 8 60 8Z"
          fill="url(#pinBody)"
        />
        <ellipse cx="44" cy="36" rx="16" ry="11" transform="rotate(-32 44 36)" fill="url(#pinHighlight)" />
        <circle cx="60" cy="54" r="19" fill="#044722" fillOpacity="0.32" />
        <circle cx="60" cy="54" r="15" fill="#EAF6EE" />
      </svg>
      <div className="w-16 h-2.5 rounded-full bg-black/22 blur-[3px] -mt-2" />
    </div>
  </div>
);

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  onSaveInquiry,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setError('Please fill in all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    onSaveInquiry({ name: trimmedName, email: trimmedEmail, message: trimmedMsg });
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="w-full bg-white">
      <PageBanner
        title="Contact Us"
        subtitle="Get in Touch With Us"
        breadcrumb="Contact"
        customVisual={<ContactBannerVisual />}
        onNavigateHome={onNavigate}
      />

      <section className="max-w-[1220px] mx-auto px-5 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left: Contact Info */}
          <div className="lg:col-span-4">
            <div className="inline-block bg-[#CBEAD5] text-[#05582D] font-display font-bold text-[12.5px] px-3.5 py-1 rounded-full mb-2.5">
              Get In Touch
            </div>
            <h2 className="font-display font-extrabold text-[#0F1D14] text-[26px] sm:text-[28px] leading-tight tracking-tight">
              We&apos;d Love to Hear From You!
            </h2>
            <p className="text-[#45574B] text-[14px] leading-relaxed mt-2">
              Have any questions? Feel free to contact us. Our team is always
              here to help you.
            </p>

            <div className="mt-5 bg-[#EEF3F0] border border-[#DCEAE1] rounded-2xl p-5 space-y-4">
              <a
                href={INSTITUTE_INFO.phoneHref}
                className="flex items-center gap-3.5 group"
              >
                <span className="w-10 h-10 rounded-full bg-[#05582D] text-white flex items-center justify-center shrink-0 group-hover:bg-[#0C7A3D] transition-colors">
                  <Phone className="w-4.5 h-4.5" />
                </span>
                <span className="font-display font-bold text-[#0F1D14] text-[15px] tabular-nums group-hover:text-[#05582D] transition-colors">
                  {INSTITUTE_INFO.phone}
                </span>
              </a>

              <a
                href={INSTITUTE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 group"
              >
                <span className="w-10 h-10 rounded-full bg-[#05582D] text-white flex items-center justify-center shrink-0 group-hover:bg-[#0C7A3D] transition-colors">
                  <MapPin className="w-4.5 h-4.5" />
                </span>
                <span className="font-display font-semibold text-[#13251A] text-[14px] leading-snug group-hover:text-[#05582D] transition-colors">
                  4th Floor, Tower, Saleemi St,
                  <br />
                  D-Ground, Faisalabad
                </span>
              </a>

              <a
                href={INSTITUTE_INFO.emailHref}
                className="flex items-center gap-3.5 group"
              >
                <span className="w-10 h-10 rounded-full bg-[#05582D] text-white flex items-center justify-center shrink-0 group-hover:bg-[#0C7A3D] transition-colors">
                  <Mail className="w-4.5 h-4.5" />
                </span>
                <span className="font-display font-semibold text-[#13251A] text-[14.5px] group-hover:text-[#05582D] transition-colors">
                  {INSTITUTE_INFO.email}
                </span>
              </a>

              <a
                href={INSTITUTE_INFO.websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 group"
              >
                <span className="w-10 h-10 rounded-full bg-[#05582D] text-white flex items-center justify-center shrink-0 group-hover:bg-[#0C7A3D] transition-colors">
                  <Globe className="w-4.5 h-4.5" />
                </span>
                <span className="font-display font-semibold text-[#13251A] text-[14.5px] group-hover:text-[#05582D] transition-colors">
                  {INSTITUTE_INFO.website}
                </span>
              </a>
            </div>
          </div>

          {/* Center: Send Us a Message Form */}
          <div className="lg:col-span-5 bg-[#F8FCFA] border border-[#DFECE4] rounded-2xl p-6 shadow-[0_3px_14px_rgba(3,70,37,0.04)]">
            <h3 className="font-display font-extrabold text-[#0F1D14] text-[22px] mb-4">
              Send Us a Message
            </h3>

            {submitted && (
              <div className="mb-4 p-3.5 rounded-xl bg-[#E4F4E9] border border-[#BBE0C6] flex items-start gap-2.5 text-[#05582D] text-[13.5px] font-medium">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#0C7A3D]" />
                <div>
                  Thank you! Your message has been received. Our team at
                  Technolangs will reach out shortly.
                </div>
              </div>
            )}

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[13px] font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              <div>
                <label htmlFor="contact-name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Your Name *"
                  className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#D4E2D9] text-[14px] text-[#0F1D14] placeholder:text-[#66786C] focus:outline-none focus:ring-2 focus:ring-[#05582D]/30 focus:border-[#05582D] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Your Email *"
                  className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#D4E2D9] text-[14px] text-[#0F1D14] placeholder:text-[#66786C] focus:outline-none focus:ring-2 focus:ring-[#05582D]/30 focus:border-[#05582D] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Your Message *"
                  className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#D4E2D9] text-[14px] text-[#0F1D14] placeholder:text-[#66786C] focus:outline-none focus:ring-2 focus:ring-[#05582D]/30 focus:border-[#05582D] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#05582D] hover:bg-[#034625] text-white font-display font-semibold text-[14px] px-6 py-2.5 rounded-full transition-colors cursor-pointer"
              >
                <span>Send Message</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right: Our Location Map Card */}
          <div className="lg:col-span-3 flex flex-col">
            <h3 className="font-display font-extrabold text-[#0F1D14] text-[22px] mb-4">
              Our Location
            </h3>

            <a
              href={INSTITUTE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Technolangs IT Training Institute location on Google Maps"
              className="group relative block rounded-2xl overflow-hidden border border-[#DCEAE1] shadow-[0_3px_14px_rgba(3,70,37,0.06)] aspect-[4/3.1] bg-[#EBF2EC]"
            >
              {/* Illustrated Street Map of D-Ground, Saleemi St, Faisalabad */}
              <svg
                viewBox="0 0 320 245"
                className="w-full h-full object-cover"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="320" height="245" fill="#EFF3EF" />
                {/* Park patches */}
                <rect x="14" y="14" width="68" height="46" rx="8" fill="#D5EBDA" />
                <rect x="226" y="160" width="80" height="68" rx="8" fill="#D5EBDA" />
                <circle cx="152" cy="196" r="24" fill="#CBE6D2" />
                {/* Secondary city blocks */}
                <rect x="96" y="18" width="54" height="38" rx="4" fill="#E3E9E5" />
                <rect x="172" y="16" width="66" height="40" rx="4" fill="#E3E9E5" />
                <rect x="252" y="16" width="54" height="46" rx="4" fill="#E3E9E5" />
                <rect x="18" y="88" width="52" height="58" rx="4" fill="#E3E9E5" />
                <rect x="96" y="88" width="60" height="48" rx="4" fill="#E3E9E5" />
                <rect x="176" y="84" width="62" height="52" rx="4" fill="#E3E9E5" />
                <rect x="254" y="84" width="52" height="58" rx="4" fill="#E3E9E5" />
                <rect x="18" y="168" width="90" height="58" rx="4" fill="#E3E9E5" />
                {/* Roads */}
                <path d="M0 72 L320 68" stroke="#FFFFFF" strokeWidth="11" />
                <path d="M0 72 L320 68" stroke="#F7D894" strokeWidth="3.5" strokeOpacity="0.65" />
                <path d="M0 152 L320 148" stroke="#FFFFFF" strokeWidth="9" />
                <path d="M84 0 L80 245" stroke="#FFFFFF" strokeWidth="10" />
                <path d="M164 0 L168 245" stroke="#FFFFFF" strokeWidth="8" />
                <path d="M246 0 L244 245" stroke="#FFFFFF" strokeWidth="10" />
                <path d="M0 218 L245 215" stroke="#FFFFFF" strokeWidth="6" />
                {/* Subtle street labels */}
                <text x="16" y="65" fill="#6D7E73" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
                  D-Ground Park Rd
                </text>
                <text x="102" y="145" fill="#6D7E73" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
                  Saleemi St
                </text>
                <text x="200" y="62" fill="#6D7E73" fontSize="8" fontFamily="sans-serif" fontWeight="600">
                  Susan Rd
                </text>
                {/* Red location marker */}
                <g transform="translate(114, 72)" className="transition-transform group-hover:-translate-y-1">
                  <ellipse cx="14" cy="40" rx="8" ry="2.5" fill="#0F1D14" fillOpacity="0.22" />
                  <path
                    d="M14 2C6.8 2 1 7.8 1 15C1 24.4 14 39 14 39C14 39 27 24.4 27 15C27 7.8 21.2 2 14 2Z"
                    fill="#E53935"
                  />
                  <circle cx="14" cy="14.5" r="5" fill="#FFFFFF" />
                </g>
                {/* Crisp Label */}
                <g transform="translate(144, 83)">
                  <rect x="0" y="0" width="132" height="32" rx="6" fill="#FFFFFF" fillOpacity="0.95" stroke="#DCEAE1" />
                  <text x="8" y="13.5" fill="#0F1D14" fontSize="10.5" fontFamily="sans-serif" fontWeight="800">
                    Technolangs
                  </text>
                  <text x="8" y="25" fill="#3D5245" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
                    IT Training Institute
                  </text>
                </g>
              </svg>
            </a>

            <a
              href={INSTITUTE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 bg-white hover:bg-[#EFF7F2] text-[#0F1D14] border border-[#C6D9CC] font-display font-bold text-[13.5px] px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
            >
              <span>View on Google Maps</span>
              <ArrowRight className="w-4 h-4 text-[#05582D]" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
