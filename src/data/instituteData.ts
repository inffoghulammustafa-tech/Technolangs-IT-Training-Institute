export type PageId = 'home' | 'about' | 'courses' | 'trainers' | 'reviews' | 'gallery' | 'contact';

export const INSTITUTE_INFO = {
  name: 'Technolangs',
  subtitle: 'IT Training Institute',
  tagline: 'Learn Today, Lead Tomorrow',
  address: '4th Floor, Tower, Saleemi St, D-Ground, Faisalabad',
  phone: '+92 345 7708919',
  phoneHref: 'tel:+923457708919',
  email: 'info@technolangs.com',
  emailHref: 'mailto:info@technolangs.com',
  website: 'www.technolangs.com',
  websiteHref: 'https://www.technolangs.com',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Technolangs+IT+Training+Institute+Saleemi+St+D-Ground+Faisalabad',
  ratingBase: 4.7,
  reviewCountBase: 143,
  copyright: '© 2026 Technolangs. All Rights Reserved.',
  social: {
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
  },
};

export const IMAGES = {
  heroLab: '/src/assets/images/hero_student_lab_1798450893839.jpg',
  buildingExterior: '/src/assets/images/building_exterior_1798450894621.jpg',
  classroomSeminar: '/src/assets/images/classroom_seminar_1798450895166.jpg',
  coursesLaptopBanner: '/src/assets/images/courses_laptop_banner_1798450895786.jpg',
  trainerFemaleBanner: '/src/assets/images/trainer_female_banner_1798450896410.jpg',
  trainerMalePortrait: '/src/assets/images/trainer_male_portrait_1798450896534.jpg',
  galleryWebLab: '/src/assets/images/gallery_web_lab_1798452519897.jpg',
  galleryDesignStudio: '/src/assets/images/gallery_design_studio_1798452519656.jpg',
  galleryTeamMentoring: '/src/assets/images/gallery_team_mentoring_1798452520936.jpg',
};

export interface CourseItem {
  id: string;
  title: string;
  homeDesc: string;
  cardDesc: string;
  iconKey: 'globe' | 'code' | 'palette' | 'megaphone' | 'laptop' | 'briefcase' | 'trending' | 'search' | 'video';
  duration: string;
  schedule: string;
  level: string;
  trainer: string;
  featuredOnHome: boolean;
  overview: string;
  modules: string[];
  tools: string[];
}

export const COURSES: CourseItem[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    homeDesc: 'Learn Modern Web Technologies',
    cardDesc: 'Learn modern web technologies (React, Next.js, PHP, etc.)',
    iconKey: 'code',
    duration: '3 Months',
    schedule: 'Regular & Weekend Classes',
    level: 'Beginner to Advanced',
    trainer: 'Sir Ahsan Raza',
    featuredOnHome: true,
    overview:
      'Build responsive, production-ready websites and full-stack web applications using modern frontend and backend technologies with live lab projects.',
    modules: [
      'HTML5, CSS3, Tailwind CSS & Responsive Layouts',
      'JavaScript (ES6+), DOM Manipulation & APIs',
      'React.js & Next.js Component Architecture',
      'PHP, MySQL Database Design & REST Integration',
      'Git, Deployment & Portfolio Capstone Project',
    ],
    tools: ['VS Code', 'React', 'Next.js', 'Tailwind CSS', 'PHP & MySQL'],
  },
  {
    id: 'graphic-designing',
    title: 'Graphic Designing',
    homeDesc: 'Create Stunning Designs',
    cardDesc: 'Master Adobe tools & design creativity.',
    iconKey: 'palette',
    duration: '2 Months',
    schedule: 'Regular & Weekend Classes',
    level: 'Beginner Friendly',
    trainer: 'Sir Hamza Khan',
    featuredOnHome: true,
    overview:
      'Develop a strong visual eye and learn brand identity, social media creatives, print media, and digital illustration with industry-standard Adobe Creative Cloud tools.',
    modules: [
      'Color Theory, Typography & Layout Fundamentals',
      'Adobe Photoshop Photo Manipulation & Social Posts',
      'Adobe Illustrator Logo Design & Vector Branding',
      'Print Design, Packaging & Brand Guidelines',
      'Client Briefs & Behance Portfolio Building',
    ],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva Pro', 'Figma Basics'],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    homeDesc: 'Grow Your Business Online',
    cardDesc: 'Grow your business online.',
    iconKey: 'megaphone',
    duration: '2 Months',
    schedule: 'Regular & Weekend Classes',
    level: 'Beginner to Intermediate',
    trainer: 'Miss Ayesha Malik',
    featuredOnHome: true,
    overview:
      'Plan, launch, and optimize high-converting campaigns across Meta, Google Ads, Instagram, and email funnels to drive real business growth.',
    modules: [
      'Digital Marketing Strategy & Funnel Architecture',
      'Meta (Facebook & Instagram) Ads Manager',
      'Google Search & Display Advertising',
      'Content Planning, Copywriting & Analytics',
      'Live Campaign Auditing & Reporting',
    ],
    tools: ['Meta Ads Manager', 'Google Ads', 'GA4', 'Search Console'],
  },
  {
    id: 'freelancing',
    title: 'Freelancing',
    homeDesc: 'Start Your Freelance Career',
    cardDesc: 'Start your freelancing career.',
    iconKey: 'briefcase',
    duration: '1.5 Months',
    schedule: 'Regular & Weekend Classes',
    level: 'All Skill Levels',
    trainer: 'Sir Usman Tariq',
    featuredOnHome: true,
    overview:
      'Turn your technical or creative skill into sustainable online income by mastering profile optimization, client proposals, pricing, and international payments.',
    modules: [
      'Niche Selection & Service Packaging',
      'Fiverr & Upwork Profile Optimization',
      'Winning Proposal Writing & Client Discovery',
      'Pricing Strategy, Negotiation & Retention',
      'Project Delivery & Payment Setup',
    ],
    tools: ['Upwork', 'Fiverr', 'LinkedIn', 'Payoneer', 'Trello'],
  },
  {
    id: 'seo',
    title: 'SEO',
    homeDesc: 'Rank Higher on Google',
    cardDesc: 'Rank higher on Google.',
    iconKey: 'search',
    duration: '2 Months',
    schedule: 'Regular & Weekend Classes',
    level: 'Beginner to Advanced',
    trainer: 'Sir Usman Tariq',
    featuredOnHome: true,
    overview:
      'Learn modern search engine optimization from keyword research and technical audits to link building and local SEO for ranking businesses on Google.',
    modules: [
      'Keyword Research & Search Intent Mapping',
      'On-Page & Content Optimization',
      'Technical SEO, Core Web Vitals & Schema',
      'Local SEO & Google Business Profile Ranking',
      'Backlink Outreach & Monthly Reporting',
    ],
    tools: ['Ahrefs', 'Semrush', 'Google Search Console', 'Screaming Frog'],
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    homeDesc: 'Create Professional Videos',
    cardDesc: 'Create professional videos.',
    iconKey: 'video',
    duration: '2 Months',
    schedule: 'Regular & Weekend Classes',
    level: 'Beginner Friendly',
    trainer: 'Sir Hamza Khan',
    featuredOnHome: false,
    overview:
      'Produce crisp, engaging videos for YouTube, reels, ads, and corporate brands using industry-leading editing workflows, color grading, and motion titles.',
    modules: [
      'Storytelling, Pacing & Timeline Organization',
      'Adobe Premiere Pro Editing & Audio Cleanup',
      'Motion Graphics & Animated Titles in After Effects',
      'Color Correction, LUTs & Sound Design',
      'Short-Form Reels & YouTube Export Workflows',
    ],
    tools: ['Premiere Pro', 'After Effects', 'CapCut Pro', 'Audition'],
  },
];

export interface TrainerItem {
  id: string;
  name: string;
  role: string;
  courseIds: string[];
  experience: string;
  bio: string;
  image: string;
  imageClass: string;
  linkedin: string;
  email: string;
  portfolio: string;
}

export const TRAINERS: TrainerItem[] = [
  {
    id: 'ahsan-raza',
    name: 'Sir Ahsan Raza',
    role: 'Web Development',
    courseIds: ['web-development'],
    experience: '7+ Years Experience',
    bio: 'Senior full-stack developer specializing in React, Next.js, PHP, and scalable web architectures. Has mentored over 2,000 students into software engineering and freelance roles.',
    image: IMAGES.classroomSeminar,
    imageClass: 'object-cover object-[83%_29%] scale-[2.65] origin-[83%_31%]',
    linkedin: 'https://linkedin.com',
    email: 'mailto:info@technolangs.com',
    portfolio: 'https://www.technolangs.com',
  },
  {
    id: 'hamza-khan',
    name: 'Sir Hamza Khan',
    role: 'Graphic Designing',
    courseIds: ['graphic-designing', 'video-editing'],
    experience: '6+ Years Experience',
    bio: 'Creative director and visual designer focused on brand identity, Adobe Creative Cloud workflows, commercial print, and motion video production.',
    image: IMAGES.trainerMalePortrait,
    imageClass: 'object-cover object-[50%_18%] scale-[1.12] origin-[50%_20%]',
    linkedin: 'https://linkedin.com',
    email: 'mailto:info@technolangs.com',
    portfolio: 'https://www.technolangs.com',
  },
  {
    id: 'ayesha-malik',
    name: 'Miss Ayesha Malik',
    role: 'Digital Marketing',
    courseIds: ['digital-marketing'],
    experience: '5+ Years Experience',
    bio: 'Performance marketing specialist helping e-commerce brands and local businesses scale profitably through Meta Ads, Google Search campaigns, and conversion analytics.',
    image: IMAGES.trainerFemaleBanner,
    imageClass: 'object-cover object-[81%_23%] scale-[2.05] origin-[81%_23%]',
    linkedin: 'https://linkedin.com',
    email: 'mailto:info@technolangs.com',
    portfolio: 'https://www.technolangs.com',
  },
  {
    id: 'usman-tariq',
    name: 'Sir Usman Tariq',
    role: 'SEO & Freelancing',
    courseIds: ['seo', 'freelancing'],
    experience: '6+ Years Experience',
    bio: 'Top-rated freelancer and organic growth strategist coaching students on technical SEO, Google rankings, high-converting Upwork proposals, and client management.',
    image: IMAGES.heroLab,
    imageClass: 'object-cover object-[76%_24%] scale-[2.0] origin-[76%_24%]',
    linkedin: 'https://linkedin.com',
    email: 'mailto:info@technolangs.com',
    portfolio: 'https://www.technolangs.com',
  },
];

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  reviewCountLabel: string;
  text: string;
  homeText?: string;
  avatar?: string;
  avatarClass?: string;
  initials: string;
  date: string;
  course?: string;
}

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'MR ALI BUTT',
    rating: 5,
    reviewCountLabel: '1 review',
    text: 'I highly recommend [Technolangs]! The teachers and staff are incredibly kind and supportive.',
    homeText: 'I highly recommend [Technolangs]! The teachers and staff are incredibly kind and supportive.',
    avatar: IMAGES.classroomSeminar,
    avatarClass: 'object-cover object-[83%_29%] scale-[2.9] origin-[83%_31%]',
    initials: 'AB',
    date: 'Google Review',
    course: 'Web Development',
  },
  {
    id: 'rev-2',
    name: 'Fatima Zahra',
    rating: 5,
    reviewCountLabel: '1 review',
    text: 'The institute is well maintained and providing a safe and nice environment.',
    homeText: 'The institute is well maintained and providing a safe and nice environment for students.',
    avatar: IMAGES.trainerFemaleBanner,
    avatarClass: 'object-cover object-[81%_22%] scale-[2.3] origin-[81%_22%]',
    initials: 'FZ',
    date: 'Google Review',
    course: 'Graphic Designing',
  },
  {
    id: 'rev-3',
    name: 'Rehan Kasana',
    rating: 5,
    reviewCountLabel: '1 review',
    text: 'They have very good teaching experience.',
    homeText: 'I have done digital marketing from Technolangs Institute. They have very good teaching experience.',
    avatar: IMAGES.heroLab,
    avatarClass: 'object-cover object-[76%_24%] scale-[2.3] origin-[76%_24%]',
    initials: 'RK',
    date: 'Google Review',
    course: 'Digital Marketing',
  },
];

export const RATING_BREAKDOWN_BASE: { stars: number; count: number }[] = [
  { stars: 5, count: 115 },
  { stars: 4, count: 18 },
  { stars: 3, count: 6 },
  { stars: 2, count: 2 },
  { stars: 1, count: 2 },
];

export const HOME_STATS = [
  { id: 'students', value: '10K+', label: 'Students Trained', icon: 'cap' as const },
  { id: 'rating', value: '4.7/5', label: 'Google Rating', icon: 'star' as const },
  { id: 'courses', value: '10+', label: 'Courses Offered', icon: 'trophy' as const },
];

export const ABOUT_FEATURES = [
  {
    title: 'Expert Trainers',
    subtitle: 'Industry Professionals',
    icon: 'users' as const,
  },
  {
    title: 'Hands-On Practice',
    subtitle: 'Real Projects & Lab Work',
    icon: 'practice' as const,
  },
  {
    title: 'Flexible Learning',
    subtitle: 'Regular & Weekend Classes',
    icon: 'calendar' as const,
  },
  {
    title: 'Career Support',
    subtitle: 'Guidance for Better Opportunities',
    icon: 'career' as const,
  },
];

export const WHY_CHOOSE_US = [
  'Expert Trainers',
  'Hands-On Practice',
  'Modern Labs',
  'Career Support',
  'Certification',
];

export type GalleryCategory = 'All' | 'Computer Labs' | 'Classes & Seminars' | 'Campus' | 'Student Life';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Computer Labs',
  'Classes & Seminars',
  'Campus',
  'Student Life',
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  imageClass?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-campus',
    title: 'Technolangs Campus Building',
    category: 'Campus',
    caption: 'Our modern training campus located at 4th Floor, Tower, Saleemi St, D-Ground, Faisalabad.',
    image: IMAGES.buildingExterior,
    imageClass: 'object-cover object-center',
  },
  {
    id: 'gal-web-lab',
    title: 'Web Development Lab',
    category: 'Computer Labs',
    caption: 'Students building live React, Next.js, and PHP projects on dual-screen workstations.',
    image: IMAGES.galleryWebLab,
    imageClass: 'object-cover object-center',
  },
  {
    id: 'gal-design-studio',
    title: 'Graphic Design Practical Session',
    category: 'Classes & Seminars',
    caption: 'One-on-one brand identity and Adobe tool feedback during lab practice.',
    image: IMAGES.galleryDesignStudio,
    imageClass: 'object-cover object-center',
  },
  {
    id: 'gal-seminar',
    title: 'Classroom Seminar & Workshop',
    category: 'Classes & Seminars',
    caption: 'Interactive lectures led by experienced industry trainers.',
    image: IMAGES.classroomSeminar,
    imageClass: 'object-cover object-center',
  },
  {
    id: 'gal-mentoring',
    title: 'Freelancing Team Collaboration',
    category: 'Student Life',
    caption: 'Students planning client proposals and freelance portfolios together.',
    image: IMAGES.galleryTeamMentoring,
    imageClass: 'object-cover object-center',
  },
  {
    id: 'gal-lab-practice',
    title: 'Hands-On IT Lab Practice',
    category: 'Computer Labs',
    caption: 'Dedicated daily lab hours with mentor supervision and modern desktops.',
    image: IMAGES.heroLab,
    imageClass: 'object-cover object-[68%_22%]',
  },
  {
    id: 'gal-marketing-lab',
    title: 'Digital Marketing Lab',
    category: 'Student Life',
    caption: 'Campaign strategy and live analytics sessions guided by our marketing faculty.',
    image: IMAGES.trainerFemaleBanner,
    imageClass: 'object-cover object-[76%_20%]',
  },
  {
    id: 'gal-evening-study',
    title: 'Modern Coding Workspaces',
    category: 'Campus',
    caption: 'Focused study spaces built for regular weekday and weekend IT batches.',
    image: IMAGES.coursesLaptopBanner,
    imageClass: 'object-cover object-right',
  },
];
