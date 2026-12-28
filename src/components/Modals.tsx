import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  GraduationCap,
  Star,
  UserCheck,
  X,
} from 'lucide-react';
import { COURSES, CourseItem, TrainerItem } from '../data/instituteData';
import { CourseIcon } from './CourseIcon';

const ModalShell: React.FC<{
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
}> = ({ title, onClose, children, maxWidthClass = 'max-w-lg' }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#061A0E]/55 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className={`relative w-full ${maxWidthClass} bg-white rounded-2xl border border-[#DCEAE1] shadow-[0_24px_64px_rgba(3,50,24,0.28)] max-h-[90vh] overflow-y-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[#E7EFEA] px-6 py-4 flex items-center justify-between gap-4">
          <h3 className="font-display font-extrabold text-[#0F1D14] text-[19px] leading-tight">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full bg-[#EFF7F2] hover:bg-[#05582D] text-[#0F1D14] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

/* ---------------- 1. COURSE DETAILS MODAL ---------------- */
export const CourseModal: React.FC<{
  course: CourseItem | null;
  onClose: () => void;
  onApply: (courseId: string) => void;
}> = ({ course, onClose, onApply }) => {
  if (!course) return null;

  return (
    <ModalShell title={course.title} onClose={onClose} maxWidthClass="max-w-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 border-b border-[#E7EFEA]">
        <div className="w-16 h-16 rounded-2xl bg-[#E4F4E9] text-[#05582D] flex items-center justify-center shrink-0">
          <CourseIcon iconKey={course.iconKey} className="w-8 h-8 text-[#0C7A3D]" />
        </div>
        <div className="flex-1">
          <p className="text-[14.5px] text-[#35473C] leading-relaxed">
            {course.overview}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
        <div className="bg-[#F4FAF6] border border-[#DCEAE1] rounded-xl p-3.5 flex items-center gap-3">
          <Clock className="w-5 h-5 text-[#0C7A3D] shrink-0" />
          <div>
            <div className="text-[11px] text-[#5B6E62] font-medium">Duration</div>
            <div className="font-display font-bold text-[#0F1D14] text-[13.5px]">
              {course.duration}
            </div>
          </div>
        </div>
        <div className="bg-[#F4FAF6] border border-[#DCEAE1] rounded-xl p-3.5 flex items-center gap-3">
          <CalendarClock className="w-5 h-5 text-[#0C7A3D] shrink-0" />
          <div>
            <div className="text-[11px] text-[#5B6E62] font-medium">Schedule</div>
            <div className="font-display font-bold text-[#0F1D14] text-[13.5px]">
              {course.schedule}
            </div>
          </div>
        </div>
        <div className="bg-[#F4FAF6] border border-[#DCEAE1] rounded-xl p-3.5 flex items-center gap-3">
          <UserCheck className="w-5 h-5 text-[#0C7A3D] shrink-0" />
          <div>
            <div className="text-[11px] text-[#5B6E62] font-medium">Lead Trainer</div>
            <div className="font-display font-bold text-[#0F1D14] text-[13.5px]">
              {course.trainer}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h4 className="font-display font-bold text-[#0F1D14] text-[15px] mb-3">
          What You Will Learn
        </h4>
        <ul className="space-y-2.5">
          {course.modules.map((mod) => (
            <li key={mod} className="flex items-start gap-2.5 text-[14px] text-[#2D4034]">
              <span className="w-5 h-5 rounded-full bg-[#0C7A3D] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3 h-3 stroke-[3]" />
              </span>
              <span>{mod}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E7EFEA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-[12.5px] text-[#4E6154]">
          <span className="font-semibold text-[#0F1D14]">Tools & Stack: </span>
          {course.tools.join(' · ')}
        </div>
        <button
          type="button"
          onClick={() => onApply(course.id)}
          className="inline-flex items-center justify-center gap-2 bg-[#05582D] hover:bg-[#034625] text-white font-display font-semibold text-[14px] px-6 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Apply for This Course</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </ModalShell>
  );
};

/* ---------------- 2. TRAINER PROFILE MODAL ---------------- */
export const TrainerModal: React.FC<{
  trainer: TrainerItem | null;
  onClose: () => void;
  onApplyCourse: (courseId: string) => void;
}> = ({ trainer, onClose, onApplyCourse }) => {
  if (!trainer) return null;

  const taughtCourses = COURSES.filter((c) => trainer.courseIds.includes(c.id));

  return (
    <ModalShell title={trainer.name} onClose={onClose} maxWidthClass="max-w-lg">
      <div className="flex items-center gap-4">
        <div className="w-24 h-24 rounded-2xl overflow-hidden bg-[#E4F4E9] border border-[#DCEAE1] shrink-0">
          <img
            src={trainer.image}
            alt={trainer.name}
            referrerPolicy="no-referrer"
            className={`w-full h-full ${trainer.imageClass}`}
          />
        </div>
        <div>
          <div className="font-display font-extrabold text-[#0F1D14] text-[20px]">
            {trainer.name}
          </div>
          <div className="font-display font-semibold text-[#0C7A3D] text-[14px] mt-0.5">
            {trainer.role}
          </div>
          <div className="text-[12.5px] text-[#5B6D62] mt-1">{trainer.experience}</div>
        </div>
      </div>

      <p className="text-[14.5px] text-[#33463A] leading-relaxed mt-5">
        {trainer.bio}
      </p>

      <div className="mt-5 pt-4 border-t border-[#E7EFEA]">
        <div className="font-display font-bold text-[#0F1D14] text-[14px] mb-2.5">
          Courses Taught
        </div>
        <div className="space-y-2">
          {taughtCourses.map((course) => (
            <div
              key={course.id}
              className="flex items-center justify-between gap-3 bg-[#F4FAF6] border border-[#DCEAE1] rounded-xl px-4 py-3"
            >
              <div>
                <div className="font-display font-bold text-[#0F1D14] text-[14px]">
                  {course.title}
                </div>
                <div className="text-[12px] text-[#566A5D]">
                  {course.duration} · {course.schedule}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onApplyCourse(course.id)}
                className="inline-flex items-center gap-1.5 bg-[#05582D] hover:bg-[#034625] text-white text-[12.5px] font-semibold px-4 py-1.5 rounded-full transition-colors cursor-pointer shrink-0"
              >
                <span>Enroll</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </ModalShell>
  );
};

/* ---------------- 3. APPLY NOW ADMISSION MODAL ---------------- */
export const ApplyModal: React.FC<{
  open: boolean;
  defaultCourseId?: string;
  onClose: () => void;
  onSubmitApplication: (app: {
    name: string;
    phone: string;
    email: string;
    courseId: string;
    timing: string;
  }) => void;
}> = ({ open, defaultCourseId, onClose, onSubmitApplication }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [courseId, setCourseId] = useState(defaultCourseId || COURSES[0].id);
  const [timing, setTiming] = useState('Regular Weekday Classes');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setCourseId(defaultCourseId || COURSES[0].id);
      setSubmitted(false);
      setError('');
    }
  }, [open, defaultCourseId]);

  if (!open) return null;

  const selectedCourse = COURSES.find((c) => c.id === courseId) || COURSES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError('Please complete your name, phone number, and email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onSubmitApplication({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      courseId,
      timing,
    });
    setSubmitted(true);
    setName('');
    setPhone('');
    setEmail('');
  };

  return (
    <ModalShell title="Apply for Admission" onClose={onClose} maxWidthClass="max-w-lg">
      {submitted ? (
        <div className="text-center py-4">
          <div className="w-16 h-16 rounded-full bg-[#E4F4E9] text-[#0C7A3D] flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h4 className="font-display font-extrabold text-[#0F1D14] text-[22px]">
            Application Submitted!
          </h4>
          <p className="text-[#45574B] text-[14.5px] leading-relaxed mt-2 max-w-sm mx-auto">
            Thank you for applying to{' '}
            <strong className="text-[#0F1D14]">{selectedCourse.title}</strong> at
            Technolangs IT Training Institute. Our admissions advisor will call
            you soon.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 inline-flex items-center justify-center bg-[#05582D] hover:bg-[#034625] text-white font-display font-semibold text-[14px] px-7 py-2.5 rounded-full transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="flex items-center gap-3 bg-[#EFF7F2] border border-[#DCEAE1] rounded-xl p-3.5 text-[13px] text-[#284031]">
            <GraduationCap className="w-6 h-6 text-[#0C7A3D] shrink-0" />
            <span>
              Reserve your seat for upcoming batches at our D-Ground, Faisalabad
              campus.
            </span>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[13px] font-medium">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="apply-name" className="block text-[13px] font-semibold text-[#0F1D14] mb-1">
              Full Name *
            </label>
            <input
              id="apply-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Muhammad Usman"
              className="w-full px-4 py-2.5 rounded-lg border border-[#D4E2D9] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#05582D]/30 focus:border-[#05582D]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="apply-phone" className="block text-[13px] font-semibold text-[#0F1D14] mb-1">
                Phone / WhatsApp *
              </label>
              <input
                id="apply-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+92 3XX XXXXXXX"
                className="w-full px-4 py-2.5 rounded-lg border border-[#D4E2D9] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#05582D]/30 focus:border-[#05582D]"
              />
            </div>
            <div>
              <label htmlFor="apply-email" className="block text-[13px] font-semibold text-[#0F1D14] mb-1">
                Email Address *
              </label>
              <input
                id="apply-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-lg border border-[#D4E2D9] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#05582D]/30 focus:border-[#05582D]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="apply-course" className="block text-[13px] font-semibold text-[#0F1D14] mb-1">
              Select Course *
            </label>
            <select
              id="apply-course"
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-[#D4E2D9] bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-[#05582D]/30 focus:border-[#05582D]"
            >
              {COURSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title} ({c.duration})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="apply-timing" className="block text-[13px] font-semibold text-[#0F1D14] mb-1">
              Preferred Timing
            </label>
            <select
              id="apply-timing"
              value={timing}
              onChange={(e) => setTiming(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-[#D4E2D9] bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-[#05582D]/30 focus:border-[#05582D]"
            >
              <option>Regular Weekday Classes</option>
              <option>Weekend Classes</option>
              <option>Morning Batch</option>
              <option>Evening Batch</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#05582D] hover:bg-[#034625] text-white font-display font-semibold text-[14.5px] px-6 py-3 rounded-full transition-colors cursor-pointer"
          >
            <span>Submit Application</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      )}
    </ModalShell>
  );
};

/* ---------------- 4. WRITE A REVIEW MODAL ---------------- */
export const ReviewModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onSubmitReview: (data: {
    name: string;
    rating: number;
    course: string;
    text: string;
  }) => void;
}> = ({ open, onClose, onSubmitReview }) => {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [course, setCourse] = useState(COURSES[0].title);
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) {
      setError('Please enter your name and review feedback.');
      return;
    }
    setError('');
    onSubmitReview({
      name: name.trim(),
      rating,
      course,
      text: text.trim(),
    });
    setName('');
    setRating(5);
    setText('');
    onClose();
  };

  return (
    <ModalShell title="Write a Review" onClose={onClose} maxWidthClass="max-w-lg">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[13px] font-medium">
            {error}
          </div>
        )}

        <div>
          <span className="block text-[13px] font-semibold text-[#0F1D14] mb-1.5">
            Your Rating
          </span>
          <div className="inline-flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                className="p-1 cursor-pointer transition-transform hover:scale-110"
              >
                <Star
                  className={`w-7 h-7 ${
                    star <= rating
                      ? 'fill-[#FBBF24] text-[#FBBF24]'
                      : 'fill-slate-200 text-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="review-name" className="block text-[13px] font-semibold text-[#0F1D14] mb-1">
            Your Name *
          </label>
          <input
            id="review-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ayesha Siddiqui"
            className="w-full px-4 py-2.5 rounded-lg border border-[#D4E2D9] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#05582D]/30 focus:border-[#05582D]"
          />
        </div>

        <div>
          <label htmlFor="review-course" className="block text-[13px] font-semibold text-[#0F1D14] mb-1">
            Course Completed
          </label>
          <select
            id="review-course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-[#D4E2D9] bg-white text-[14px] focus:outline-none focus:ring-2 focus:ring-[#05582D]/30 focus:border-[#05582D]"
          >
            {COURSES.map((c) => (
              <option key={c.id} value={c.title}>
                {c.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="review-text" className="block text-[13px] font-semibold text-[#0F1D14] mb-1">
            Your Review *
          </label>
          <textarea
            id="review-text"
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Share your learning experience at Technolangs..."
            className="w-full px-4 py-2.5 rounded-lg border border-[#D4E2D9] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#05582D]/30 focus:border-[#05582D] resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 bg-[#05582D] hover:bg-[#034625] text-white font-display font-semibold text-[14.5px] px-6 py-3 rounded-full transition-colors cursor-pointer"
        >
          <span>Post Review</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </ModalShell>
  );
};
