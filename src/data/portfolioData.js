export const PROFILE = {
  name: 'Prashant Vishwakarma',
  shortName: 'Prashant',
  initials: 'PV',
  role: 'Full-Stack & AI/ML Developer',
  statusBadge: 'Software & AI/ML Intern · MPOnline Limited (May – Jul 2026)',
  heroHeadline: 'Engineering reliable full-stack apps & applied ML systems.',
  heroBio:
    "I'm Prashant Vishwakarma, a final-year B.Tech Computer Science (E-Commerce) student at VIT Bhopal (CGPA 7.77/10). I build end-to-end web applications with React, Node.js, Express.js, and Python/Flask, backed by clean REST architectures and applied machine learning.",
  summary:
    'Final-year B.Tech CSE student at VIT Bhopal (CGPA 7.77) and aspiring Software Developer who builds full-stack web applications with React, Node.js, Express.js, and RESTful APIs. Completed a 3-month software engineering and AI/ML internship at MPOnline Limited and independently delivered two end-to-end projects covering frontend, backend, MySQL/MongoDB databases, and an ML prediction service. Strong foundation in Data Structures & Algorithms, Java, SQL, and Git/GitHub, with solid debugging, problem-solving, and teamwork skills.',
  photo: '/images/prashant.jpg',
  location: 'Bhopal, India',
  email: 'prashant99gaurav@gmail.com',
  phone: '+918966907794',
  phoneFormatted: '+91 89669 07794',
  links: {
    github: 'https://github.com/prashant99vishwakarma',
    linkedin: 'https://www.linkedin.com/in/prashant-vishwakarma-507023366/',
    leetcode: 'https://leetcode.com/u/prashant_vishwakarma2004/',
    resumeDrive:
      'https://drive.google.com/file/d/1loIpwe-SztSJgBs6uSHaiRpJ0Szb2QdD/view?usp=sharing',
  },
  cardHighlights: [
    {
      label: 'Recent Experience',
      value: 'SWE & AI/ML Intern, MPOnline Limited',
    },
    {
      label: 'Education',
      value: 'B.Tech CSE, VIT Bhopal · CGPA 7.77 / 10',
    },
    {
      label: 'Location',
      value: 'Bhopal, India · Open to Full-Time / Internships',
    },
  ],
  metrics: [
    { label: 'B.Tech CGPA', value: '7.77 / 10', sub: 'VIT Bhopal (2023–2027)' },
    { label: 'Internship', value: '3 Months', sub: 'MPOnline Limited (SWE & AI/ML)' },
    { label: 'End-to-End Builds', value: '2 Core Apps', sub: 'Full-Stack & ML Architecture' },
    { label: 'Certifications', value: '3 Verified', sub: 'NPTEL, Google IT, IIoT' },
  ],
};

export const EXPERIENCES = [
  {
    id: 'mponline-swe',
    role: 'Software Engineering & Development Intern',
    type: 'Internship',
    company: 'MPOnline Limited',
    period: 'May 2026 – Jul 2026',
    location: 'India',
    category: 'Software Engineering',
    summary:
      'Completed structured software engineering training and delivered a deadline-driven full-stack web application in a collaborative Git workflow.',
    highlights: [
      'Completed structured training in software engineering practices, including version control, debugging, and collaborative development.',
      'Developed and delivered a full-stack project using React, Node.js, and Tailwind CSS, applying core software engineering concepts and meeting a fixed deadline.',
      'Collaborated with a team using Git for version control, debugging and resolving issues to complete practical assignments on time.',
    ],
    tech: ['React', 'Node.js', 'Tailwind CSS', 'Git', 'SDLC', 'Debugging'],
  },
  {
    id: 'mponline-aiml',
    role: 'AI/ML Intern',
    type: 'Internship',
    company: 'MPOnline Limited',
    period: 'May 2026 – Jul 2026',
    location: 'India',
    category: 'AI / Machine Learning',
    summary:
      'Trained and evaluated an end-to-end machine learning model while integrating ML workflows with full-stack web technologies.',
    highlights: [
      'Completed structured AI/ML training, applying machine learning concepts through hands-on technical assignments.',
      'Built a project-based ML implementation, training and evaluating a model end to end.',
      'Integrated backend APIs and data persistence across a full-stack environment.',
    ],
    tech: ['Python', 'Machine Learning', 'Node.js', 'Express.js', 'MongoDB', 'React', 'Tailwind CSS'],
  },
];

export const PROJECTS = [
  {
    id: 'diabetes-prediction',
    title: 'Diabetes Prediction App',
    subtitle: 'Service-Oriented Full-Stack ML Healthcare Dashboard',
    date: 'Oct 2026',
    role: 'Full-Stack Developer',
    categories: ['Full-Stack', 'AI / ML'],
    githubUrl: 'https://github.com/prashant99vishwakarma',
    liveUrl: null,
    summary:
      'A full-stack web application built around a trained ML model that predicts diabetes risk from clinical user inputs, featuring isolated microservices and an interactive analytics dashboard.',
    highlights: [
      'Developed a full-stack web application around a trained ML model that returns a diabetes risk prediction from user inputs.',
      'Designed a modular, service-oriented architecture with a React frontend, a Node/Express REST API, and a separate Flask ML service, keeping the model isolated from the web layer.',
      'Built a responsive dashboard with prediction statistics, pie chart visualizations (Recharts), and prediction history stored in localStorage, styled with Tailwind CSS.',
    ],
    architecture: [
      { layer: 'Client UI', stack: 'React + Vite + Tailwind CSS + Recharts' },
      { layer: 'API Gateway', stack: 'Node.js + Express.js REST API' },
      { layer: 'ML Inference', stack: 'Python + Flask + Scikit-learn Model' },
      { layer: 'Persistence', stack: 'Browser localStorage Prediction History' },
    ],
    tech: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Python',
      'Flask',
      'Machine Learning',
      'Recharts',
      'Git',
    ],
    previewType: 'diabetes',
    // Drop project screenshots in public/images/projects/ and reference them here
    photos: [],
  },
  {
    id: 'moviefinder',
    title: 'MovieFinder — Discovery & Recommendation System',
    subtitle: 'Content-Based Recommendation Engine & TMDB Explorer',
    date: '2026',
    role: 'Sole Developer',
    categories: ['Frontend', 'Full-Stack'],
    githubUrl: 'https://github.com/prashant99vishwakarma',
    liveUrl: null,
    summary:
      'A responsive movie discovery platform powered by the TMDB REST API with real-time search, genre & rating filters, a content-based recommendation engine, and an auth-free persistent watchlist.',
    highlights: [
      'Developed a movie discovery platform integrating the TMDB REST API, with search, trending/popular titles, genre filtering, and rating/year sorting.',
      'Implemented a content-based recommendation engine that ranks movies by genre and rating similarity to generate personalized suggestions.',
      'Built a persistent, authentication-free watchlist (localStorage) so users can save and manage titles across sessions with no sign-up.',
      'Owned end-to-end development as sole developer, from architecture and implementation through deployment.',
    ],
    architecture: [
      { layer: 'Frontend SPA', stack: 'React + Vite + Tailwind CSS' },
      { layer: 'External API', stack: 'TMDB REST API (Search, Trending, Genres)' },
      { layer: 'Ranking Engine', stack: 'Content-Based Genre & Rating Similarity' },
      { layer: 'Watchlist Store', stack: 'Persistent Zero-Auth localStorage' },
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'RESTful APIs', 'JavaScript', 'Vercel'],
    previewType: 'moviefinder',
    // Drop project screenshots in public/images/projects/ and reference them here
    photos: [],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    name: 'Programming Languages',
    skills: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    id: 'frameworks',
    name: 'Frameworks & Libraries',
    skills: ['React', 'Node.js', 'Express.js', 'Tailwind CSS', 'Flask', 'Vite', 'Recharts'],
  },
  {
    id: 'databases',
    name: 'Databases',
    skills: ['MySQL', 'MongoDB'],
  },
  {
    id: 'core',
    name: 'Core CS & Practices',
    skills: [
      'Data Structures & Algorithms',
      'RESTful APIs',
      'Object-Oriented Programming',
      'SDLC',
      'Debugging',
    ],
  },
  {
    id: 'aiml',
    name: 'AI / Machine Learning',
    skills: ['Machine Learning', 'Scikit-learn', 'Pandas', 'Data Visualization'],
  },
  {
    id: 'tools',
    name: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'AWS', 'Postman', 'Vercel'],
  },
  {
    id: 'spoken',
    name: 'Languages',
    skills: ['English', 'Hindi'],
  },
];

export const EDUCATION = {
  institution: 'VIT University, Bhopal',
  degree: 'B.Tech, Computer Science & Engineering (E-Commerce)',
  period: '2023 – 2027',
  cgpa: '7.77 / 10',
  highlights: [
    'Focused coursework in Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, and Software Engineering.',
    'Applied classroom theory to production-style full-stack and machine learning systems.',
  ],
};

export const CERTIFICATIONS = [
  {
    id: 'nptel-dl',
    title: 'Deep Learning',
    issuer: 'NPTEL',
    description:
      'Core neural network architectures and backpropagation, applied to practical model-building exercises.',
    tag: 'AI & Neural Networks',
  },
  {
    id: 'google-it',
    title: 'Google IT Support Professional Certificate',
    issuer: 'Google',
    description:
      'IT support, troubleshooting, networking, and system administration fundamentals.',
    tag: 'Systems & Networking',
  },
  {
    id: 'iiot',
    title: 'Industrial IoT Markets and Security',
    issuer: 'Specialization / Course',
    description:
      'IoT system fundamentals and key security/protection methods for connected environments.',
    tag: 'Security & IoT',
  },
];

// Ready-to-use portfolio photo gallery slots (add uploaded screenshots here anytime)
export const GALLERY_PHOTOS = [
  {
    id: 'portrait',
    title: 'Prashant Vishwakarma — Portrait',
    caption: 'B.Tech CSE Final-Year Student · Software & AI/ML Developer',
    src: '/images/prashant.jpg',
    category: 'Profile',
  },
];
