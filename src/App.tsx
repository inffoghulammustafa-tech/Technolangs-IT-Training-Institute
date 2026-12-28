import React, { useEffect, useMemo, useState } from 'react';
import {
  COURSES,
  INITIAL_REVIEWS,
  PageId,
  RATING_BREAKDOWN_BASE,
  ReviewItem,
  TrainerItem,
} from './data/instituteData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CoursesPage } from './pages/CoursesPage';
import { AboutPage } from './pages/AboutPage';
import { TrainersPage } from './pages/TrainersPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import {
  ApplyModal,
  CourseModal,
  ReviewModal,
  TrainerModal,
} from './components/Modals';

const STORAGE_REVIEWS_KEY = 'technolangs_user_reviews_v1';
const STORAGE_APPLICATIONS_KEY = 'technolangs_applications_v1';
const STORAGE_INQUIRIES_KEY = 'technolangs_inquiries_v1';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'courses',
  'trainers',
  'reviews',
  'gallery',
  'contact',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '').trim().toLowerCase();
  if (VALID_PAGES.includes(hash as PageId)) {
    return hash as PageId;
  }
  return 'home';
}

function loadUserReviews(): ReviewItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_REVIEWS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [userReviews, setUserReviews] = useState<ReviewItem[]>(loadUserReviews);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedTrainer, setSelectedTrainer] = useState<TrainerItem | null>(null);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applyDefaultCourse, setApplyDefaultCourse] = useState<string | undefined>(
    undefined
  );
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', page === 'home' ? '#home' : `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Combine user-submitted reviews (newest first) with original screenshot reviews
  const allReviews = useMemo(
    () => [...userReviews, ...INITIAL_REVIEWS],
    [userReviews]
  );

  // Dynamically compute rating breakdown & average from exact base (143 reviews, 4.7 avg) + new user reviews
  const { totalReviews, avgRating, breakdown } = useMemo(() => {
    const counts = RATING_BREAKDOWN_BASE.map((item) => ({ ...item }));
    userReviews.forEach((rev) => {
      const target = counts.find((c) => c.stars === rev.rating);
      if (target) target.count += 1;
    });
    const total = counts.reduce((sum, c) => sum + c.count, 0);
    const weighted = counts.reduce((sum, c) => sum + c.stars * c.count, 0);
    const avg = total > 0 ? Math.round((weighted / total) * 10) / 10 : 4.7;
    return { totalReviews: total, avgRating: avg, breakdown: counts };
  }, [userReviews]);

  const selectedCourse = useMemo(
    () => COURSES.find((c) => c.id === selectedCourseId) || null,
    [selectedCourseId]
  );

  const handleOpenApply = (courseId?: string) => {
    setSelectedCourseId(null);
    setSelectedTrainer(null);
    setApplyDefaultCourse(courseId);
    setApplyModalOpen(true);
  };

  const handleSaveApplication = (app: {
    name: string;
    phone: string;
    email: string;
    courseId: string;
    timing: string;
  }) => {
    try {
      const existing = JSON.parse(
        window.localStorage.getItem(STORAGE_APPLICATIONS_KEY) || '[]'
      );
      existing.unshift({ ...app, submittedAt: new Date().toISOString() });
      window.localStorage.setItem(
        STORAGE_APPLICATIONS_KEY,
        JSON.stringify(existing)
      );
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSaveInquiry = (inquiry: {
    name: string;
    email: string;
    message: string;
  }) => {
    try {
      const existing = JSON.parse(
        window.localStorage.getItem(STORAGE_INQUIRIES_KEY) || '[]'
      );
      existing.unshift({ ...inquiry, submittedAt: new Date().toISOString() });
      window.localStorage.setItem(
        STORAGE_INQUIRIES_KEY,
        JSON.stringify(existing)
      );
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleAddReview = (data: {
    name: string;
    rating: number;
    course: string;
    text: string;
  }) => {
    const initials = data.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');

    const newReview: ReviewItem = {
      id: `user-${Date.now()}`,
      name: data.name,
      rating: data.rating,
      reviewCountLabel: '1 review',
      text: data.text,
      initials: initials || 'ST',
      date: 'Just now',
      course: data.course,
    };

    const next = [newReview, ...userReviews];
    setUserReviews(next);
    try {
      window.localStorage.setItem(STORAGE_REVIEWS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F1D14]">
      <Header
        currentPage={currentPage}
        totalReviews={totalReviews}
        avgRating={avgRating}
        onNavigate={navigate}
        onSelectCourse={(courseId) => setSelectedCourseId(courseId)}
        onOpenApply={handleOpenApply}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            reviews={allReviews}
            onNavigate={navigate}
            onSelectCourse={(courseId) => setSelectedCourseId(courseId)}
          />
        )}

        {currentPage === 'courses' && (
          <CoursesPage
            onNavigate={navigate}
            onSelectCourse={(courseId) => setSelectedCourseId(courseId)}
            onOpenApply={handleOpenApply}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            totalReviews={totalReviews}
            avgRating={avgRating}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'trainers' && (
          <TrainersPage
            onNavigate={navigate}
            onSelectTrainer={(trainer) => setSelectedTrainer(trainer)}
            onOpenApply={handleOpenApply}
          />
        )}

        {currentPage === 'reviews' && (
          <ReviewsPage
            reviews={allReviews}
            totalReviews={totalReviews}
            avgRating={avgRating}
            breakdown={breakdown}
            onNavigate={navigate}
            onOpenReviewModal={() => setReviewModalOpen(true)}
          />
        )}

        {currentPage === 'gallery' && (
          <GalleryPage
            onNavigate={navigate}
            onOpenApply={() => handleOpenApply()}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={navigate}
            onSaveInquiry={handleSaveInquiry}
          />
        )}
      </main>

      <Footer currentPage={currentPage} onNavigate={navigate} />

      {/* Interactive Modals */}
      <CourseModal
        course={selectedCourse}
        onClose={() => setSelectedCourseId(null)}
        onApply={(courseId) => handleOpenApply(courseId)}
      />

      <TrainerModal
        trainer={selectedTrainer}
        onClose={() => setSelectedTrainer(null)}
        onApplyCourse={(courseId) => handleOpenApply(courseId)}
      />

      <ApplyModal
        open={applyModalOpen}
        defaultCourseId={applyDefaultCourse}
        onClose={() => setApplyModalOpen(false)}
        onSubmitApplication={handleSaveApplication}
      />

      <ReviewModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        onSubmitReview={handleAddReview}
      />
    </div>
  );
}
