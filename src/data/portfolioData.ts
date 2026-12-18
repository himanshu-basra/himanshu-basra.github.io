import headshotImg from '../assets/headshot.jpg';
import type { PortfolioData } from '../types/portfolio';

export const PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: 'Himanshu Basra',
    initials: 'HB',
    avatarSrc: headshotImg,
    avatarAlt: 'Himanshu Basra headshot',
    headline: {
      lead: 'I build full-stack web apps that stay in ',
      highlight: 'real-time sync',
      tail: ', from the database to the browser.',
    },
    bio: 'B.Sc. Computer Science student in the University of Calgary Science Co-op Program. Experienced in designing full-stack web applications, low-latency WebSocket architectures, relational data models, and collaborative team workflows.',
    location: 'Calgary, AB',
    phone: '(403) 371-4980',
    phoneHref: 'tel:+14033714980',
    email: 'himanshu.basra@ucalgary.ca',
    linkedinLabel: 'ca.linkedin.com/in/himanshu-basra',
    linkedinUrl: 'https://ca.linkedin.com/in/himanshu-basra',
    resumeUrl: '/resume.pdf',
    availability: 'Science Co-op Program · Returning to full-time studies after 2027 work term',
  },
  navbar: {
    links: [
      { label: 'Overview', href: '#overview' },
      { label: 'Projects', href: '#projects' },
      { label: 'Skills', href: '#skills' },
      { label: 'Experience', href: '#experience' },
      { label: 'Education', href: '#education' },
      { label: 'Beyond Code', href: '#beyond-code' },
      { label: 'Contact', href: '#contact' },
    ],
    resumeLabel: 'Resume',
    ctaLabel: 'Get in touch',
  },
  splashHero: {
    eyebrowName: 'HIMANSHU BASRA',
    greeting: "Hey, 👋 I'm a Full-Stack Developer",
    displayName: 'HIMANSHU BASRA',
    summary:
      'University of Calgary Computer Science student building full-stack web apps, low-latency WebSocket architectures, and clean cloud-ready software from end to end.',
    scrollLabel: 'SCROLL',
    scrollTargetId: 'overview',
    menuButtonLabel: 'Menu',
    menuLinks: [
      { label: 'Overview', href: '#overview' },
      { label: 'Projects', href: '#projects' },
      { label: 'Skills', href: '#skills' },
      { label: 'Experience', href: '#experience' },
      { label: 'Education', href: '#education' },
      { label: 'Beyond Code', href: '#beyond-code' },
      { label: 'Contact', href: '#contact' },
    ],
    links: [
      {
        label: 'LinkedIn',
        href: 'https://ca.linkedin.com/in/himanshu-basra',
        external: true,
      },
      {
        label: 'Resume',
        href: '/resume.pdf',
        external: true,
      },
    ],
  },
  hero: {
    statusPill: 'University of Calgary · B.Sc. Computer Science',
    primaryCtaLabel: 'View Projects',
    primaryCtaHref: '#projects',
    copySuccessLabel: 'Email copied',
    linkedinButtonLabel: 'LinkedIn',
    summary: {
      panelLabel: 'profile.summary',
      timeframe: '2023 – Present',
      roleSubtitle: 'Full-Stack Developer & CS Student',
      programBadge: 'Science Co-op · UCalgary',
      programValue: 'B.Sc. Computer Science',
      primaryStack: 'React · TypeScript · Python · FastAPI · Spring Boot · PostgreSQL',
      focusKey: 'focus',
      focusText: 'Full-Stack APIs, Real-Time Sync, Cloud & Data Systems',
    },
  },
  projects: {
    header: {
      eyebrow: '01 / Projects',
      title: 'Selected Engineering Work',
      subtitle:
        'Full-stack systems, low-latency synchronization, and team software built across coursework and independent projects.',
    },
    filterTabs: ['All', 'React', 'TypeScript', 'Python', 'Spring Boot', 'Django', 'Java', 'PostgreSQL', 'Redis'],
    items: [
      {
        id: 'ets-reliability-tracker',
        title: 'Edmonton Transit Reliability Tracker',
        subtitle: 'Historical On-Time Performance from Live Transit Data',
        highlightBadge: '143M updates → 1.08M rows',
        summary:
          'Is this Edmonton bus route always late, or just late today? Archives Edmonton Transit’s realtime feed every minute and publishes how each route has actually performed over time.',
        bullets: [
          'Built a 24/7 Python collector that polls Edmonton Transit’s GTFS-Realtime feed every 60 seconds, de-duplicates in memory and flushes to Neon PostgreSQL every 15 minutes, recovering unattended from feed outages.',
          'Stored one row per trip-stop instead of per snapshot, upserting on service date, trip and stop sequence: 143 million stop updates collapsed into 1.08 million stored rows (132×).',
          'Replaced an API server with precomputed data: GitHub Actions runs a weekly schedule import and a nightly rollup that exports static JSON with JSON Schemas, served beside the React and TypeScript frontend on GitHub Pages at $0/month.',
          'Handled GTFS service days that run past midnight (up to 28:00) and counted cancelled and missing trips separately so a route that cancels its worst runs can’t look more punctual.',
        ],
        stack: ['Python', 'PostgreSQL', 'Neon', 'GitHub Actions', 'React', 'TypeScript', 'Docker', 'GTFS-Realtime'],
        architectureNote:
          'Realtime collector → Neon PostgreSQL → nightly GitHub Actions rollup → static JSON API on GitHub Pages',
        links: [
          { label: 'Live site', href: 'https://hbasra1428.github.io/ct-reliability-tracker/' },
          { label: 'GitHub', href: 'https://github.com/HBasra1428/ct-reliability-tracker' },
        ],
      },
      {
        id: 'collab-workspace',
        title: 'Collab Workspace',
        subtitle: 'Real-Time Task & Code Collaboration Hub',
        highlightBadge: 'WebSocket + Redis Sync',
        summary:
          'A multi-user collaborative workspace enabling synchronized board management and simultaneous co-editing sessions.',
        bullets: [
          'Built a full-stack real-time task and code collaboration hub using Spring Boot 3, React, and Tailwind CSS, enabling multiple users to manage boards and co-edit sessions simultaneously.',
          'Engineered low-latency bi-directional state synchronization with Spring WebSocket (STOMP over SockJS) and Redis, broadcasting live task updates and workspace events across active sessions.',
          'Secured HTTP endpoints and WebSocket handshakes via stateless Spring Security and JWT, enforcing role-based permissions across multi-member workspaces.',
          'Designed relational persistence in PostgreSQL (Spring Data JPA) paired with Redis caching to maintain transactional consistency while reducing read latency on frequent workspace queries.',
        ],
        stack: [
          'Spring Boot',
          'React',
          'Tailwind CSS',
          'WebSocket (STOMP)',
          'Redis',
          'PostgreSQL',
          'Spring Security',
          'JWT',
          'Java',
        ],
        architectureNote: 'Stateless JWT handshake + Redis-backed pub/sub & cache + PostgreSQL JPA',
      },
      {
        id: 'job-application-tracker',
        title: 'Job Application Tracker',
        subtitle: 'Application Pipeline with Email Ingestion',
        highlightBadge: 'Confidence-Gated Email Updates',
        summary:
          'Tracks job applications from saved to offer, keeps a full history of every status change, and turns confirmation, interview and rejection emails into updates without changing anything silently when the parser isn’t sure.',
        bullets: [
          'Built a full-stack tracker with FastAPI, SQLAlchemy 2.0 and PostgreSQL behind a React 19 and TypeScript frontend, moving each application through a Saved → Applied → Interview → Offer pipeline with an append-only status history.',
          'Engineered a rules-based email pipeline that classifies confirmation, interview and rejection emails, fuzzy-matches them to applications with rapidfuzz, and applies updates only at 0.85+ confidence, sending the rest to a review queue.',
          'Secured accounts with argon2 password hashing and JWT in httpOnly cookies, scoping every query by user and proving cross-user isolation with tests.',
          'Covered the API, parser and status rules with 101 pytest tests and 6 Playwright end-to-end flows in CI, and deployed the app as a single Docker service on Render with Neon PostgreSQL.',
        ],
        stack: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'React', 'TypeScript', 'JWT', 'Docker', 'Playwright'],
        architectureNote:
          'React + TanStack Query → FastAPI → PostgreSQL, with a classify → match → score email pipeline and review queue',
        links: [
          { label: 'Live demo', href: 'https://job-application-tracker-c5fe.onrender.com' },
          { label: 'GitHub', href: 'https://github.com/HBasra1428/job-application-tracker' },
        ],
      },
      {
        id: 'yufest',
        title: 'YuFest',
        subtitle: 'Mobile-First Festival & Convention Navigation App',
        highlightBadge: 'Interactive Map + Conflict Detection',
        summary:
          'A mobile-friendly festival and convention companion web app featuring live schedules, interactive venue maps, exhibitor directories, and a conflict-aware personal planner.',
        bullets: [
          'Built a mobile-first festival and convention navigation web application using React, Vite, JavaScript/JSX, and CSS Modules for streamlined on-site attendee wayfinding.',
          'Engineered an interactive venue map, exhibitor booth directory, and amenity locator to help attendees discover stages, booths, and facilities quickly.',
          'Implemented a personal schedule planner with real-time time-conflict detection, alerting users when saved sessions or performances overlap.',
          'Designed responsive, high-contrast touch interfaces grounded in Human-Computer Interaction (HCI) usability principles for one-handed mobile use.',
        ],
        stack: ['React', 'Vite', 'JavaScript', 'CSS Modules', 'HCI / UX'],
        architectureNote:
          'Component-driven React/Vite SPA + client-side schedule conflict detection + interactive venue map',
      },
      {
        id: 'habit-monitoring',
        title: 'Habit Monitoring & Management Application',
        subtitle: 'Full-Stack Habit Tracking Platform',
        highlightBadge: '40% fewer runtime & edge-case errors',
        summary:
          'A modular full-stack web application empowering users to create, update, and track daily habits reliably.',
        bullets: [
          'Developed a full-stack application enabling users to create, update, and monitor daily habits using Python, React, Django, and PostgreSQL.',
          'Unit-tested core application logic to validate user requirements, reducing runtime and edge-case errors by 40%.',
          'Applied sound engineering principles and modular code architecture to streamline feature scalability.',
        ],
        stack: ['Python', 'Django', 'React', 'PostgreSQL', 'Unit Testing', 'REST APIs'],
        architectureNote: 'Modular Django backend + React UI + PostgreSQL persistence + unit-tested core',
      },
      {
        id: 'multiplayer-gaming',
        title: 'Online Multiplayer Gaming Platform',
        subtitle: 'Multi-Game 2-Player Networked Platform',
        highlightBadge: 'Led 25-developer team',
        summary:
          'A multi-game online platform featuring head-to-head 2-player titles built through coordinated large-team collaboration.',
        bullets: [
          'Led a team of 25 developers in developing an online gaming platform with multiple 2-player games using Java and JavaFX.',
          'Leveraged Git-based workflow for smooth integration with other developers.',
        ],
        stack: ['Java', 'JavaFX', 'Git', 'GitHub', 'OOP'],
        architectureNote: 'Object-oriented game modules + Git branch integration across 25 contributors',
      },
    ],
  },
  skills: {
    header: {
      eyebrow: '02 / Skills',
      title: 'Technical Toolkit',
      subtitle:
        'Languages, cloud and data platforms, frameworks, and software engineering practices. Select a skill to filter matching projects.',
    },
    legend: 'Used in a project · click to filter',
    groups: [
      {
        id: 'languages',
        category: 'Languages & Core Tech',
        items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'SQL'],
      },
      {
        id: 'cloud-data',
        category: 'AI, Data & Cloud Platforms',
        items: ['AWS', 'Databricks', 'PostgreSQL', 'Neon', 'Redis', 'Generative LLMs'],
      },
      {
        id: 'frameworks',
        category: 'Frameworks & Tools',
        items: [
          'React',
          'FastAPI',
          'Django',
          'Spring Boot',
          'SQLAlchemy',
          'Git',
          'GitHub',
          'GitHub Actions',
          'Docker',
          'Kubernetes',
          'Playwright',
        ],
      },
      {
        id: 'concepts',
        category: 'Engineering Practices',
        items: ['REST APIs', 'WebSocket', 'JWT', 'Caching', 'Unit Testing', 'CI/CD', 'OOP', 'HCI / UX'],
      },
    ],
    matchAliases: {
      SQL: ['PostgreSQL'],
    },
  },
  experience: {
    header: {
      eyebrow: '03 / Experience',
      title: 'Work Experience',
    },
    items: [
      {
        role: 'Associate Manager',
        company: 'Petro-Canada',
        period: 'September 2023 – August 2026',
        location: 'Calgary, AB',
        bullets: [
          'Handled monthly inventory logs and day-to-day paperwork and operations.',
          'Supported daily sales targets by resolving customer issues and maintaining efficient checkout operations.',
        ],
      },
    ],
  },
  education: {
    header: {
      eyebrow: '04 / Education',
      title: 'Academic Background',
    },
    item: {
      degree: 'Bachelor of Science, Computer Science',
      institution: 'University of Calgary',
      location: 'Calgary, Alberta',
      period: 'September 2023 – Present',
      programNote:
        'Enrolled in the Science Co-op Program (returning to full-time studies after 2027 work term)',
      courseworkLabel: 'Relevant Coursework',
      coursework: [
        'Operating Systems',
        'Computer Networks',
        'Data Structures & Algorithms',
        'Database Management',
      ],
    },
  },
  beyondCode: {
    header: {
      eyebrow: '05 / Beyond Code',
      title: 'Beyond Code',
      subtitle: 'A quick snapshot of what keeps me energized—and the things I try to avoid.',
    },
    likesMeta: {
      title: 'Likes',
      subtitle: 'Things I gravitate toward',
    },
    dislikesMeta: {
      title: 'Dislikes',
      subtitle: 'Things I try to avoid',
    },
    likes: [
      {
        title: 'FC Barcelona & Football',
        tag: 'Sports',
        note: 'Big Barça fan—love following the club and watching top-flight football.',
      },
      {
        title: 'Football Tactics & Match Analysis',
        tag: 'Analysis',
        note: 'Breaking down team shapes, pressing triggers, and how a side controls a match.',
      },
      {
        title: 'Competitive Trivia',
        tag: 'Trivia',
        note: 'A huge sucker for trivia games and obscure facts—always playing to win.',
      },
      {
        title: 'Chess (Always Learning)',
        tag: 'Strategy',
        note: 'Not the greatest at it yet, but I love spotting new tactics and improving every game.',
      },
      {
        title: 'Coffee & Caffeine',
        tag: 'Fuel',
        note: 'Go-to fuel for coding sessions, matchdays, and getting through busy days.',
      },
      {
        title: 'Music',
        tag: 'Audio',
        note: 'Pretty much always have a playlist or track queued up while working or unwinding.',
      },
      {
        title: 'Occasional Doomscrolling',
        tag: 'Downtime',
        note: 'Some days call for shutting the brain off and falling down a rabbit hole.',
      },
    ],
    dislikes: [
      {
        title: 'Writing unit tests',
        tag: 'Dev',
        note: 'Necessary for reliable code, still my least favorite part of the build.',
      },
      {
        title: 'Posting on Instagram',
        tag: 'Social',
        note: 'Prefer keeping things low-key over curating a feed.',
      },
      {
        title: 'Being one-dimensional',
        tag: 'Mindset',
        note: 'Life is better with range across tech, sports, trivia, and curiosity.',
      },
      {
        title: 'Full-sugar drinks',
        tag: 'Drinks',
        note: 'Give me coffee or zero-sugar options over syrupy sodas.',
      },
      {
        title: 'Messing up 8 hours of sleep',
        tag: 'Health',
        note: 'Nothing throws off focus faster than cutting sleep short.',
      },
      {
        title: 'The Apple ecosystem',
        tag: 'Tech',
        note: 'Not a fan of walled gardens and hardware lock-in.',
      },
      {
        title: 'Dice-based games',
        tag: 'Games',
        note: 'Give me skill and strategy over pure luck any day.',
      },
    ],
  },
  contact: {
    header: {
      eyebrow: '06 / Contact',
      title: "Let's connect",
    },
    description:
      'Open to software engineering co-op opportunities, technical collaborations, and full-stack product builds. Reach out directly via email or LinkedIn.',
    emailCtaLabel: 'Send an Email',
    copyCtaLabel: 'Copy Email',
    copiedCtaLabel: 'Copied address',
  },
  footer: {
    builtWithText: 'Built with React, TypeScript & Tailwind CSS.',
    backToTopLabel: 'Back to top ↑',
  },
};
