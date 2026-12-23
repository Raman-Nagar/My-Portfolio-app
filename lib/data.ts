import type {
  ExperienceItem,
  ProcessStep,
  ProjectItem,
  ServiceItem,
  SkillGroup,
} from "./types";

export const SITE = {
  name: "Raman Nagar",
  brandTitle: "Raman Nagar — Frontend Engineer & Independent Web Developer",
  tagline: "Building Digital Experiences That Move Businesses Forward.",
  supportingStatement:
    "I design and develop premium websites, scalable web applications, and intuitive digital products that combine thoughtful design with reliable engineering.",
  positioning:
    "Frontend Engineer & Independent Web Developer specializing in React, Next.js, TypeScript, enterprise SaaS interfaces, and premium business websites.",
  url: "https://www.ramannagar.in",
  email: "ramannagar08082000@gmail.com",
  phone: "+91 8770283974",
  phoneHref: "tel:+918770283974",
  location: "Indore, India · Available Worldwide",
  github: "https://github.com/Raman-Nagar",
  linkedin: "https://www.linkedin.com/in/raman-nagar-733b78158",
  resumePdf: "/Raman-Resume.pdf",
  experienceYearsLabel: "4+ years",
} as const;

export const links = [
  { name: "Home", hash: "#home" },
  { name: "Work", hash: "#work" },
  { name: "Services", hash: "#services" },
  { name: "About", hash: "#about" },
  { name: "Experience", hash: "#experience" },
  { name: "Contact", hash: "#contact" },
] as const;

export const credibilityItems = [
  {
    label: "Experience",
    value: "4+ Years",
    detail: "Professional frontend & full-stack engineering since June 2022",
  },
  {
    label: "Core Stack",
    value: "React & Next.js",
    detail: "TypeScript-first web apps, App Router & modern UI systems",
  },
  {
    label: "Domain Depth",
    value: "Enterprise SaaS",
    detail: "Admin dashboards, RBAC, visual workflow & query builders",
  },
  {
    label: "Delivery",
    value: "APIs & Localization",
    detail: "REST integrations, e-invoicing workflows & multilingual apps",
  },
] as const;

/**
 * Curated independent portfolio selection (8 projects).
 * Every status label accurately reflects ownership & preview status.
 */
export const projectsData: ProjectItem[] = [
  {
    slug: "beautiful-ai-prompt",
    title: "Beautiful AI Prompt",
    subtitle: "Prompt discovery & customization web product",
    category: "SaaS & Web Applications",
    status: "Independent Product",
    statusNote: "Live independent product with a public repository.",
    role: "Creator & Frontend Engineer",
    summary:
      "A statically generated Next.js and TypeScript prompt discovery platform structured around category routes, customizable prompt templates, collections, and practical guides.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Static Generation"],
    liveUrl: "https://beautifulaiprompt.com/",
    gitUrl: "https://github.com/Raman-Nagar/beautiful_ai_prompt",
    featured: true,
    image: "/projects/beautiful-ai-prompt.webp",
    imageAlt: "Beautiful AI Prompt homepage with search, category shortcuts and prompt discovery calls to action",
    coverLabel: "INDEPENDENT PRODUCT",
    coverMeta: "Prompt Discovery · Customization · Guides",
    coverStyle: "charcoal",
    overview:
      "Beautiful AI Prompt is an independent web product built to make structured AI prompt discovery simpler and more repeatable. Instead of burying prompts inside long blog posts, the interface organizes templates into browsable categories, curated collections, and practical usage guides.",
    objective:
      "Create a fast, readable, SEO-friendly discovery experience where visitors can locate a relevant prompt, customize key parameters, and move from browsing to real-world use without clutter.",
    approach:
      "Structured the application with Next.js App Router and TypeScript around clean category routes and reusable UI templates. Prioritized scannable typography, clear information hierarchy, and predictable navigation across desktop and mobile viewports.",
    contributions: [
      "Designed and implemented the frontend architecture using Next.js and TypeScript.",
      "Built category-based routing for organized prompt discovery.",
      "Created prompt customization controls, collections views, and guide layouts.",
      "Maintained responsive design and clean editorial readability across screen sizes.",
    ],
    implementation:
      "Implemented using modular Next.js App Router pages and typed data structures so new categories, collections, and guides can be added consistently without duplicating layout logic.",
    features: [
      "Category-based prompt browsing routes",
      "Interactive prompt customization experience",
      "Curated prompt collections",
      "Structured usage guides",
      "Responsive layout for desktop and mobile discovery",
    ],
    verificationNote:
      "Public product URL and repository are linked directly. Feature descriptions match the documented README; prompt counts are intentionally not shown.",
  },
  {
    slug: "rbac-user-management",
    title: "RBAC User Management",
    subtitle: "Authentication & role-based administration app",
    category: "SaaS & Web Applications",
    status: "Independent Application",
    statusNote: "Independent full-stack project: React frontend plus a separate Express and MySQL backend.",
    role: "Full-Stack / Frontend Engineer",
    summary:
      "An authentication and user management application featuring user profiles, role-based UI views, email verification, and password recovery using React, TypeScript, and TanStack Query.",
    tags: ["React (Vite)", "TypeScript", "TanStack Query", "ShadCN UI", "Express", "MySQL"],
    liveUrl: "https://user-management-frontend-swart.vercel.app/",
    gitUrl: "https://github.com/Raman-Nagar/user-management-frontend",
    secondaryGitUrl: "https://github.com/Raman-Nagar/user-management-backend",
    secondaryGitLabel: "Backend Repository",
    image: "/User-mgmt.png",
    imageFit: "contain",
    imageAlt: "RBAC User Management application landing interface screenshot",
    featured: true,
    coverLabel: "WEB APPLICATION",
    coverMeta: "Auth · Role-Based Access · Profiles",
    coverStyle: "slate",
    overview:
      "RBAC User Management demonstrates a practical role-based access control workflow split cleanly between a React + TypeScript frontend and a dedicated backend repository. It covers the core lifecycle users expect in a SaaS product: onboarding, verification, sign-in, profile management, and password recovery.",
    objective:
      "Build a structured, maintainable authentication and permissions interface that mirrors real enterprise dashboard patterns using modern React state and validation tooling.",
    approach:
      "Separated server-state caching and mutation logic with TanStack Query while enforcing explicit form validation rules and guarded UI rendering based on the active user role.",
    contributions: [
      "Developed authentication screens covering sign-in, email verification, and password recovery flows.",
      "Built role-based UI rendering patterns and user profile management views.",
      "Integrated TanStack Query for predictable API data fetching, loading states, and cache invalidation.",
      "Built accessible, responsive interface primitives styled with ShadCN UI.",
    ],
    implementation:
      "Structured as separate frontend and backend repositories so the React client communicates with REST endpoints cleanly, isolating UI state from server-side authentication and persistence.",
    features: [
      "Authentication and session-aware navigation",
      "Role-based UI views and permissions handling",
      "User profile management",
      "Email verification flow",
      "Password recovery workflow",
    ],
    verificationNote:
      "Frontend and backend repositories are publicly linked. Anonymous end-to-end backend availability should be verified during live walkthroughs.",
  },
  {
    slug: "social-media-content-calendar",
    title: "Social Media Content Calendar",
    subtitle: "Interactive scheduling & reporting web app",
    category: "SaaS & Web Applications",
    status: "Independent Application",
    statusNote: "Independent frontend web application.",
    role: "Frontend Engineer",
    summary:
      "An interactive publishing calendar built for multi-date content scheduling, category filtering, engagement metric tracking, and one-click Excel report exports.",
    tags: ["Next.js", "React", "Tailwind CSS", "Radix UI", "Excel Export"],
    liveUrl: "https://social-media-content-calendar-seven.vercel.app/",
    gitUrl: "https://github.com/Raman-Nagar/Social-media-content-calendar",
    image: "/SC-Calendar.png",
    imageFit: "contain",
    imageAlt: "Social Media Content Calendar interface showing date selection, category filters, and Excel export button",
    featured: true,
    coverLabel: "WEB APPLICATION",
    coverMeta: "Scheduling · Filters · Excel Export",
    coverStyle: "sage",
    overview:
      "Social Media Content Calendar is a lightweight planning interface created for organizing scheduled content across dates and page categories while keeping key planning controls visible in one workspace.",
    objective:
      "Replace error-prone manual spreadsheets during initial campaign planning with a visual calendar that still exports cleanly to Excel when needed.",
    approach:
      "Combined a clear left-hand filter rail (date selection, categories, range filters, and quick stats) with a spacious monthly calendar grid and immediate export controls.",
    contributions: [
      "Designed and built the responsive calendar interface and filter sidebar.",
      "Implemented multi-date selection and category-based filtering.",
      "Added engagement metric tracking indicators and quick summary views.",
      "Integrated client-side Excel export for sharing schedules offline.",
    ],
    implementation:
      "Built with React, Next.js, Tailwind CSS, and accessible Radix UI primitives to keep dialogs, filters, and controls responsive and keyboard-friendly.",
    features: [
      "Multi-date scheduling inside a monthly calendar grid",
      "Category-based page filtering",
      "Engagement metric tracking overview",
      "Exportable Excel schedule output",
    ],
  },
  {
    slug: "resume-builder",
    title: "Resume Builder",
    subtitle: "Browser-based resume editor with PDF export",
    category: "SaaS & Web Applications",
    status: "Independent Product",
    statusNote: "Independent product utilizing browser-side storage.",
    role: "Creator & Frontend Engineer",
    summary:
      "A focused browser-side resume builder with three ATS-friendly templates (Classic, Modern, Minimal), live preview, PDF download, JSON or PDF import, and local browser persistence.",
    tags: ["Next.js", "React", "TypeScript", "PDF Export", "Vitest"],
    liveUrl: "https://resumebuilder.ramannagar.in",
    gitUrl: "https://github.com/Raman-Nagar/resume_builder",
    image: "/projects/resume-builder.webp",
    imageAlt: "Resume Builder landing page with a live resume preview and Create My Resume button",
    coverLabel: "INDEPENDENT PRODUCT",
    coverMeta: "Templates · Live Preview · PDF Export",
    coverStyle: "stone",
    overview:
      "Resume Builder helps job seekers draft and refine clean, structured resumes directly in the browser without requiring an account or storing personal data on an external server.",
    objective:
      "Deliver an approachable editing workflow where users can update sections, see formatting immediately in a live preview, and export a clean PDF when ready.",
    approach:
      "Kept data persistence browser-side for privacy and speed, pairing structured form sections with a live document preview and repeatable import/export workflows.",
    contributions: [
      "Created the multi-section resume editing experience and live preview layout.",
      "Implemented switching between three templates for consistent typography and spacing.",
      "Added browser-side data storage so drafts persist across sessions.",
      "Integrated import and PDF generation workflows.",
    ],
    implementation:
      "Structured around typed resume data models driving both the editor controls and the printable preview canvas, reducing drift between what users type and what exports.",
    features: [
      "Structured resume templates",
      "Real-time live preview while editing",
      "PDF generation and download",
      "Import from JSON or PDF",
      "Browser-side local storage persistence",
    ],
    verificationNote:
      "Linked as an independent product; users should review exported PDF formatting across browsers for final submissions.",
  },
  {
    slug: "salary-slip-generator",
    title: "Salary Slip Generator",
    subtitle: "Private, browser-based payslip generator",
    category: "SaaS & Web Applications",
    status: "Independent Product",
    statusNote:
      "Independent product on my own domain. The source repository is private, so no code link is shown.",
    role: "Creator & Frontend Engineer",
    summary:
      "A client-side salary slip generator with country-specific defaults, company details and logo upload, and locally saved drafts that can be restored or cleared.",
    tags: ["Client-side App", "Multi-country Defaults", "Form Workflows", "Local Draft Saving"],
    liveUrl: "https://payslipgenerator.ramannagar.in",
    image: "/projects/salary-slip-generator.webp",
    imageAlt:
      "Salary Slip Generator interface showing country selection and company information form",
    featured: true,
    coverLabel: "INDEPENDENT PRODUCT",
    coverMeta: "Payslips · Country Defaults · Local Drafts",
    coverStyle: "slate",
    overview:
      "Salary Slip Generator is a focused form-driven tool for preparing payslips in the browser. The interface states that it runs client-side, with no data leaving the browser.",
    objective:
      "Make payslip preparation quick and region-aware, while keeping sensitive payroll details on the user's own device.",
    approach:
      "A guided, sectioned form starts with country selection, which sets sensible defaults for the chosen region, followed by collapsible company and payroll sections. Drafts are saved locally so a session can be restored.",
    contributions: [
      "Designed and built the sectioned, collapsible form interface.",
      "Added country selection (India, United States, United Kingdom, Australia, Canada, UAE, Singapore, Other) that sets regional defaults.",
      "Implemented company logo upload with file type and size guidance.",
      "Added local draft saving with a restore notice and a clear saved data option.",
    ],
    implementation:
      "Runs entirely in the browser: form state is persisted locally and restored on return, with an explicit control to clear it.",
    features: [
      "Country-specific defaults for eight regions",
      "Company information section with optional logo upload",
      "Local draft restore with one-click clear",
      "Client-side processing with no server upload",
    ],
    verificationNote:
      "Descriptions are based on the live interface. The source repository is private and is intentionally not linked.",
  },
  {
    slug: "brewed-by-kaffa",
    title: "Brewed By Kaffa",
    subtitle: "Specialty café website concept",
    category: "Business Websites & Digital Experiences",
    status: "Website Concept / Preview",
    statusNote:
      "Independent website preview — not an officially commissioned client site.",
    role: "Designer & Frontend Developer",
    summary:
      "A refined café website preview combining editorial menu navigation, photo gallery layouts, location directions, and mobile-first contact and WhatsApp CTAs.",
    tags: ["Next.js", "Tailwind CSS", "Responsive Design", "WhatsApp CTA"],
    liveUrl: "https://brewed-by-kaffa.vercel.app/",
    gitUrl: "https://github.com/Raman-Nagar/brewed-by-kaffa",
    featured: true,
    image: "/projects/brewed-by-kaffa.webp",
    imageAlt: "Brewed By Kaffa café website hero with interior photography, menu and directions calls to action",
    coverLabel: "WEBSITE CONCEPT / PREVIEW",
    coverMeta: "Café · Menu Navigation · Gallery",
    coverStyle: "warm",
    overview:
      "Brewed By Kaffa is an independent hospitality website preview exploring how a specialty café can present its atmosphere, menu categories, and location details cleanly on both mobile and desktop.",
    objective:
      "Craft a warm, scannable digital front door where prospective guests can quickly check the menu, browse the gallery, get directions, or reach out via WhatsApp.",
    approach:
      "Prioritized strong editorial hierarchy, calm spacing, and mobile-first touch targets so menu browsing and location actions feel effortless on phones.",
    contributions: [
      "Designed the visual direction, section rhythm, and responsive layout.",
      "Built structured menu and category navigation views.",
      "Implemented gallery presentation and location/directions sections.",
      "Added direct contact and WhatsApp call-to-action paths.",
    ],
    implementation:
      "Developed with responsive utility-first styling and modular section components that allow easy updates to menu items, hours, or venue imagery.",
    features: [
      "Editorial hero and café positioning",
      "Menu and category navigation",
      "Responsive gallery layout",
      "Location and directions section",
      "Mobile-first contact and WhatsApp CTAs",
    ],
    verificationNote:
      "Explicitly labeled as an independent website preview. Not presented as a commissioned or officially launched client website.",
  },
  {
    slug: "aarti-yoga-studio",
    title: "Arti Yoga Studio",
    subtitle: "Yoga studio website with booking enquiries",
    category: "Business Websites & Digital Experiences",
    status: "Commissioned Client Project",
    statusNote:
      "Commissioned client project, delivered as a live website.",
    role: "Frontend Developer",
    summary:
      "A calm, conversion-focused website for a yoga studio with class information, a session recommender, testimonials, FAQ, a blog, and a Book a Session enquiry flow.",
    tags: ["Next.js", "TypeScript", "React Hook Form", "Zod", "Booking Enquiry"],
    liveUrl: "https://artiyog.ramannagar.in",
    gitUrl: "https://github.com/Raman-Nagar/aarti_yoga_studio",
    image: "/projects/aarti-yoga-studio.webp",
    imageAlt:
      "Arti Yoga Studio homepage with headline, Book a Session button and an instructor photo",
    featured: true,
    coverLabel: "CLIENT PROJECT",
    coverMeta: "Yoga Studio · Booking Enquiries · Blog",
    coverStyle: "sage",
    overview:
      "Arti Yoga Studio is a small-business website that presents group classes and home visits, builds trust through testimonials and FAQs, and guides visitors to book a session.",
    objective:
      "Give a local wellness business a clear, mobile-friendly web presence where visitors can understand the offer and request a session without friction.",
    approach:
      "A single, well-paced landing page with section anchors (About, Classes, Testimonials, FAQ, Contact), supported by a blog and a validated booking enquiry form.",
    contributions: [
      "Built the responsive page sections: hero, services, benefits, how it works, testimonials, gallery, videos and FAQ.",
      "Implemented a validated booking enquiry form backed by an API route.",
      "Added a session recommender and a mobile action bar for quick contact.",
      "Set up blog pages, sitemap, robots and social preview metadata.",
    ],
    implementation:
      "Built with Next.js App Router and TypeScript. Forms use React Hook Form with Zod validation, and the booking enquiry posts to a server API route.",
    features: [
      "Hero with clear Book a Session and Explore Classes actions",
      "Session recommender",
      "Testimonials, FAQ and gallery sections",
      "Blog with per-article pages",
      "Booking enquiry form with validation",
      "Mobile action bar and responsive layout",
    ],
    verificationNote:
      "Features are taken from the public repository and live site. Business details and results are the client's and are not claimed here.",
  },
  {
    slug: "hiraben-khakhrawala",
    title: "Hiraben Khakhrawala",
    subtitle: "Food product catalog & enquiry preview",
    category: "Business Websites & Digital Experiences",
    status: "E-commerce Concept / Preview",
    statusNote:
      "Independent e-commerce website concept; product details and imagery are provisional.",
    role: "Designer & Frontend Developer",
    summary:
      "A food brand storefront preview featuring searchable product catalogs, category filters, product detail views, and a direct WhatsApp enquiry flow.",
    tags: ["Next.js", "TypeScript", "Product Catalog", "WhatsApp Enquiry"],
    liveUrl: "https://hiraben-khakhrawala.vercel.app/",
    gitUrl: "https://github.com/Raman-Nagar/hiraben-khakhrawala",
    image: "/projects/hiraben-khakhrawala.webp",
    imageAlt: "Hiraben Khakhrawala website preview hero with catalogue and WhatsApp enquiry actions",
    coverLabel: "E-COMMERCE CONCEPT / PREVIEW",
    coverMeta: "Catalog · Search & Filters · Enquiry",
    coverStyle: "sand",
    overview:
      "Hiraben Khakhrawala is a client-style e-commerce preview exploring a straightforward catalog experience tailored for traditional food brands that handle orders or wholesale inquiries directly via WhatsApp.",
    objective:
      "Demonstrate how a regional food business can present products clearly online with search, filtering, and frictionless inquiry actions without bloated checkout flows.",
    approach:
      "Focused on clean product cards, quick category filtering, clear product detail pages, and a direct WhatsApp enquiry action designed for mobile shoppers.",
    contributions: [
      "Designed and built the responsive catalog and product detail templates.",
      "Implemented search and category filtering across provisional catalog items.",
      "Created a streamlined WhatsApp enquiry call-to-action flow.",
    ],
    implementation:
      "Built using typed catalog records powering listing cards, filter logic, and dynamic product detail routes.",
    features: [
      "Food product catalog layout",
      "Search and category filtering",
      "Dedicated product detail pages",
      "WhatsApp enquiry flow",
      "Responsive browsing across devices",
    ],
    verificationNote:
      "Preview concept only. Product inventory, pricing, imagery, and client acceptance are provisional and illustrative.",
  },
  {
    slug: "paras-enterprises",
    title: "Paras Enterprises",
    subtitle: "Building materials corporate site preview",
    category: "Business Websites & Digital Experiences",
    status: "Corporate Concept / Preview",
    statusNote:
      "Independent client-preview website; business contact and catalog details require owner confirmation.",
    role: "Designer & Frontend Developer",
    summary:
      "A corporate website preview for a building materials supplier featuring category discovery, a multi-category quote builder, and a structured business inquiry flow.",
    tags: ["Next.js", "TypeScript", "React Hook Form", "Zod", "Quote Builder"],
    liveUrl: "https://paras-enterprises-one.vercel.app/",
    gitUrl: "https://github.com/Raman-Nagar/paras-enterprises",
    image: "/projects/paras-enterprises.webp",
    imageAlt: "Paras Enterprises website preview hero with explore materials and request a quote actions",
    coverLabel: "CORPORATE CONCEPT / PREVIEW",
    coverMeta: "B2B Catalog · Quote Builder · Inquiries",
    coverStyle: "stone",
    overview:
      "Paras Enterprises is a B2B corporate website preview built to show how a building materials distributor can organize product categories and simplify quotation requests online.",
    objective:
      "Turn an offline brochure-style business into a clear web experience where contractors and buyers can discover materials and compile a multi-category quote request in one pass.",
    approach:
      "Paired a disciplined corporate layout with structured product discovery and an interactive quote builder leading directly into a business inquiry form.",
    contributions: [
      "Architected the corporate site structure and responsive layout.",
      "Built building-material category browsing and product discovery views.",
      "Implemented a multi-category quote builder interface.",
      "Added a structured business inquiry form.",
    ],
    implementation:
      "Built with modular React/Next.js components designed so verified product lines and official contact details can be swapped in cleanly upon client sign-off.",
    features: [
      "Building material category overview",
      "Product discovery interface",
      "Multi-category quote builder",
      "Business inquiry form",
      "Responsive corporate layout",
    ],
    verificationNote:
      "Client-preview website. Business contact details and catalog data remain unverified until confirmed by the business owner.",
  },
  {
    slug: "chanchal-baug",
    title: "Chanchal Baug",
    subtitle: "Venue homepage concept",
    category: "Business Websites & Digital Experiences",
    status: "Website Concept / Preview",
    statusNote:
      "Independent client-acquisition homepage concept — not the venue's official website. Owner review is pending.",
    role: "Designer & Frontend Developer",
    summary:
      "An independent homepage concept exploring editorial presentation, clear visual hierarchy, and mobile responsiveness for a hospitality and event venue.",
    tags: ["Next.js", "Tailwind CSS", "Responsive UI", "Landing Page"],
    liveUrl: "https://chanchal-baug.vercel.app/",
    gitUrl: "https://github.com/Raman-Nagar/CHANCHAL-BAUG",
    image: "/projects/chanchal-baug.webp",
    imageAlt: "Chanchal Baug website concept hero with venue imagery and enquiry actions",
    coverLabel: "WEBSITE CONCEPT / PREVIEW",
    coverMeta: "Event Venue · Homepage Concept",
    coverStyle: "charcoal",
    overview:
      "Chanchal Baug is an independent client-acquisition homepage concept created to explore how an event venue can communicate atmosphere, key offerings, and inquiry paths with clarity.",
    objective:
      "Present a calm, premium first impression on desktop and mobile that encourages prospective event hosts to reach out with clarity.",
    approach:
      "Used restrained typography, balanced whitespace, and clear section pacing to avoid crowded template aesthetics.",
    contributions: [
      "Conceived the editorial layout and responsive homepage structure.",
      "Implemented section navigation and clear inquiry calls to action.",
    ],
    implementation:
      "Delivered as a lightweight Next.js landing page optimized for fast loading and responsive viewing.",
    features: [
      "Editorial hero presentation",
      "Responsive section-based homepage layout",
      "Clear inquiry CTA placement",
    ],
    verificationNote:
      "Independent concept only. This is not the venue's official website, and no venue information is claimed as confirmed fact.",
  },
];

/**
 * Employer Experience-Based Case Studies.
 * Strictly follows confidentiality rules:
 * - No private source code links
 * - No internal dev/staging URLs
 * - No confidential dashboards or customer data
 * - Accurate attribution of team-based engineering contributions
 */
export const enterpriseCaseStudies: ProjectItem[] = [
  {
    slug: "wemindgo",
    title: "wemindGo",
    subtitle: "Multilingual invoicing & e-invoicing synchronization SaaS",
    category: "SaaS & Web Applications",
    status: "Experience-Based Case Study",
    statusNote:
      "Professional employment contribution at Whitelotus Corporation. Publicly displayed screenshot approved by portfolio owner.",
    organization: "Whitelotus Corporation",
    timeline: "September 2025 – Present",
    role: "Frontend Engineer (Team Product)",
    summary:
      "Frontend development for an invoicing SaaS built with Next.js, TypeScript, and TanStack Query, featuring manual invoicing, eFaktura-to-SEF sync interfaces, and Serbian/Russian/English localization.",
    image: "/wemindgo.png",
    imageAlt: "wemindGo multilingual SaaS sign-in screen",
    tags: [
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "next-intl",
      "Docker",
      "AWS EC2 / S3 / ECR",
    ],
    coverLabel: "EXPERIENCE-BASED CASE STUDY",
    coverMeta: "Whitelotus Corporation · Multilingual SaaS",
    coverStyle: "charcoal",
    overview:
      "As a Frontend Engineer at Whitelotus Corporation, I contribute to the wemindGo web platform — a multilingual invoicing product built collaboratively within a product engineering team.",
    objective:
      "Build reliable, maintainable frontend workflows for manual invoicing and eFaktura-to-SEF synchronization across three languages (Serbian, Russian, and English).",
    approach:
      "Standardized server-state management using TanStack Query to handle caching, invalidation, loading states, and error boundaries consistently across API integrations. Integrated next-intl for clean locale routing and translations.",
    contributions: [
      "Frontend development using Next.js and TypeScript within a cross-functional team.",
      "Implemented TanStack Query patterns for caching, invalidation, and resilient loading/error handling.",
      "Engineered multilingual localization across Serbian, Russian, and English using next-intl.",
      "Built user interfaces for manual invoicing and eFaktura-to-SEF synchronization workflows.",
      "Worked with Docker containerization and AWS EC2, S3, and ECR deployment workflows.",
    ],
    implementation:
      "Clean separation between localized App Router routes, typed API service layers, and TanStack Query hooks ensures predictable behavior across complex invoice states and regional formats.",
    features: [
      "Manual invoicing workflows",
      "eFaktura-to-SEF synchronization interfaces",
      "Serbian, Russian, and English localization (next-intl)",
      "Standardized server-state caching & error handling",
      "Containerized Docker & AWS deployment workflow",
    ],
    architecture: [
      {
        label: "Presentation & i18n Layer",
        detail: "Next.js App Router + TypeScript + next-intl (SR / RU / EN)",
      },
      {
        label: "Server-State Layer",
        detail: "TanStack Query caching, invalidation, loading & error boundaries",
      },
      {
        label: "API Integration",
        detail: "REST contracts for manual invoicing & eFaktura-to-SEF sync",
      },
      {
        label: "Delivery Workflow",
        detail: "Docker containers deployed via AWS ECR, EC2, and S3 assets",
      },
    ],
    verificationNote:
      "Sanitized experience-based summary. No confidential customer data, private endpoints, or internal dashboards are exposed.",
  },
  {
    slug: "the-credit-pros",
    title: "The Credit Pros — Admin Dashboard",
    subtitle: "Enterprise admin portal with RBAC & visual workflow builder",
    category: "SaaS & Web Applications",
    status: "Experience-Based Case Study",
    statusNote:
      "Professional employment contribution at Dream Cyber Infoway. Screenshot approved by portfolio owner.",
    organization: "Dream Cyber Infoway",
    timeline: "July 2023 – June 2025",
    role: "Frontend Developer (Team Product)",
    summary:
      "Enterprise admin dashboard built with React, Next.js, TypeScript, Redux Toolkit, and Material UI, featuring role-based access control, a React Flow workflow builder, and React Query Builder.",
    image: "/tcp.png",
    imageAlt: "The Credit Pros enterprise admin dashboard interface",
    tags: [
      "React",
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "RTK Query",
      "Material UI",
      "React Flow",
      "Zod",
    ],
    coverLabel: "EXPERIENCE-BASED CASE STUDY",
    coverMeta: "Dream Cyber Infoway · Enterprise Admin Portal",
    coverStyle: "slate",
    overview:
      "At Dream Cyber Infoway, I contributed as a Frontend Developer to The Credit Pros enterprise admin dashboard — a complex internal web application developed in a team environment.",
    objective:
      "Deliver structured, role-aware administrative interfaces alongside visual rule configuration tools that allow internal users to define workflows and filter records safely.",
    approach:
      "Combined Redux Toolkit and RTK Query for predictable state and API synchronization, Material UI for enterprise interface consistency, React Flow for visual workflow authoring, and React Hook Form with Zod for strict schema-driven validation.",
    contributions: [
      "Engineered admin dashboard modules using React, Next.js, TypeScript, Redux Toolkit, and Material UI.",
      "Implemented role-based access control (RBAC) UI gating.",
      "Built an interactive visual workflow builder using React Flow.",
      "Integrated React Query Builder for dynamic rule and filter composition.",
      "Implemented schema-driven form validation with React Hook Form and Zod, plus RTK Query API sync.",
      "Authored unit tests with Jest to protect critical component logic.",
    ],
    implementation:
      "Typed Zod schemas shared across form layers reduced invalid submissions, while modular React Flow node components kept complex workflow editing approachable and maintainable.",
    features: [
      "Role-based access control (RBAC) interfaces",
      "Visual workflow builder (React Flow)",
      "Dynamic query filtering (React Query Builder)",
      "Schema-validated forms (React Hook Form + Zod)",
      "API state synchronization (RTK Query)",
      "Unit testing coverage (Jest)",
    ],
    architecture: [
      {
        label: "Access & Shell",
        detail: "Next.js + Material UI with RBAC route & action gating",
      },
      {
        label: "Visual Rule Engine",
        detail: "React Flow workflow canvas + React Query Builder filters",
      },
      {
        label: "Forms & Validation",
        detail: "React Hook Form paired with strict Zod schemas",
      },
      {
        label: "Data & Testing",
        detail: "Redux Toolkit + RTK Query caching with Jest unit tests",
      },
    ],
    verificationNote:
      "Confidentiality notice: internal portal URLs, screenshots, and sample client tables have been intentionally excluded from this public portfolio.",
  },
  {
    slug: "codeez-lms",
    title: "Codeez LMS — Admin Dashboard",
    subtitle: "Learning management system administration portal",
    category: "SaaS & Web Applications",
    status: "Experience-Based Case Study",
    statusNote:
      "Professional employment contribution at Dream Cyber Infoway. Screenshot approved by portfolio owner.",
    organization: "Dream Cyber Infoway",
    timeline: "July 2023 – June 2025",
    role: "Frontend / Full-Stack Contributor",
    summary:
      "Admin dashboard for Codeez LMS covering course management, lead workflows, trainer allocations, and review moderation with Next.js, Redux Toolkit, Tailwind CSS, Node.js, Prisma, and MongoDB.",
    image: "/codeez.png",
    imageAlt: "Codeez LMS courses interface",
    tags: [
      "Next.js",
      "Redux Toolkit",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Prisma",
      "MongoDB",
    ],
    coverLabel: "EXPERIENCE-BASED CASE STUDY",
    coverMeta: "Dream Cyber Infoway · LMS Platform",
    coverStyle: "stone",
    overview:
      "Codeez LMS is an internal learning management administration portal built at Dream Cyber Infoway to manage day-to-day courses, trainers, prospective leads, and student feedback.",
    objective:
      "Provide a single, organized administrative workspace for managing core LMS entities without fragmented spreadsheets or manual tools.",
    approach:
      "Structured the frontend with Next.js, Redux Toolkit, and Tailwind CSS for rapid, clean UI development backed by Node.js, Express, Prisma, and MongoDB endpoints.",
    contributions: [
      "Built administrative dashboard interfaces for courses, leads, trainers, and reviews.",
      "Implemented client-side state patterns with Redux Toolkit and responsive styling with Tailwind CSS.",
      "Contributed across API integration with Node.js, Express, Prisma, and MongoDB.",
    ],
    implementation:
      "Used reusable table, form, and modal patterns so each administrative domain follows consistent navigation, validation, and feedback behavior.",
    features: [
      "Course management views",
      "Lead lifecycle administration",
      "Trainer allocation workflows",
      "Comments and reviews moderation",
    ],
    architecture: [
      {
        label: "Admin Interface",
        detail: "Next.js + Tailwind CSS + Redux Toolkit state management",
      },
      {
        label: "API Layer",
        detail: "Node.js + Express REST endpoints",
      },
      {
        label: "Data Layer",
        detail: "Prisma ORM connected to MongoDB",
      },
    ],
    verificationNote:
      "Sanitized experience-based summary. Proprietary company screenshots and internal records are excluded.",
  },
];

export const allCaseStudies: ProjectItem[] = [
  ...projectsData,
  ...enterpriseCaseStudies,
];

export function getCaseStudyBySlug(slug: string): ProjectItem | undefined {
  return allCaseStudies.find((item) => item.slug === slug);
}

export const servicesData: ServiceItem[] = [
  {
    index: "01",
    title: "Premium Business Websites",
    description:
      "Thoughtfully designed, fast, and responsive websites crafted to communicate credibility and turn visitors into inquiries.",
    deliverables: [
      "Corporate websites",
      "Business and service websites",
      "Restaurant and café websites",
      "Landing pages",
      "Responsive redesigns",
    ],
  },
  {
    index: "02",
    title: "E-commerce & Business Platforms",
    description:
      "Clear product discovery, catalog interfaces, and direct inquiry or quotation flows tailored to how your business actually sells.",
    deliverables: [
      "Product catalogs",
      "E-commerce interfaces",
      "Inquiry and quotation workflows",
      "Booking and lead-generation interfaces",
    ],
  },
  {
    index: "03",
    title: "SaaS & Web Applications",
    description:
      "Maintainable, data-dense web applications and internal dashboards engineered for real-world business workflows.",
    deliverables: [
      "Admin dashboards",
      "RBAC interfaces",
      "Workflow builders",
      "Data-heavy interfaces",
      "API integrations",
      "Custom application development",
    ],
  },
  {
    index: "04",
    title: "Frontend Engineering",
    description:
      "Reliable React, Next.js, and TypeScript engineering support for startups and teams shipping production web software.",
    deliverables: [
      "React and Next.js development",
      "TypeScript applications",
      "Figma-to-code implementation",
      "Performance and responsive improvements",
      "Existing application enhancements",
    ],
  },
];

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Discovery",
    description: "Understand business requirements and objectives.",
  },
  {
    index: "02",
    title: "Planning",
    description:
      "Define scope, user journeys, design direction and technical architecture.",
  },
  {
    index: "03",
    title: "Design & Development",
    description:
      "Build responsive, accessible and maintainable experiences.",
  },
  {
    index: "04",
    title: "Review & Refinement",
    description: "Test, collect feedback and refine.",
  },
  {
    index: "05",
    title: "Launch & Handover",
    description: "Deploy, document and hand over the finished solution.",
  },
];

export const experiencesData: ExperienceItem[] = [
  {
    title: "Frontend Engineer",
    company: "Whitelotus Corporation",
    location: "Ahmedabad, Gujarat",
    date: "September 2025 – Present",
    current: true,
    summary:
      "Contributing to the wemindGo web application as part of a product engineering team, focusing on Next.js, TypeScript, server-state consistency, and multilingual invoicing workflows.",
    highlights: [
      "wemindGo frontend development using Next.js and TypeScript.",
      "TanStack Query for server-state management, caching, invalidation, and error boundaries.",
      "Serbian, Russian, and English localization using next-intl.",
      "Manual invoicing and eFaktura-to-SEF synchronization interfaces.",
      "Docker and AWS EC2, S3, and ECR deployment workflows.",
      "Collaborative team-based product development.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "next-intl",
      "Docker",
      "AWS",
    ],
    caseStudySlugs: [{ label: "wemindGo Case Study", slug: "wemindgo" }],
  },
  {
    title: "Frontend Developer",
    company: "Dream Cyber Infoway",
    location: "Indore, MP",
    date: "July 2023 – June 2025",
    summary:
      "Built enterprise admin interfaces for The Credit Pros and Codeez LMS with a focus on type-safe forms, visual workflow tooling, RBAC gating, and maintainable React architecture.",
    highlights: [
      "The Credit Pros enterprise admin dashboard built with React, Next.js, TypeScript, Redux Toolkit, and Material UI.",
      "Role-based access control (RBAC) authentication and UI gating.",
      "Interactive visual workflow builder using React Flow and dynamic filtering via React Query Builder.",
      "Schema-driven validation using React Hook Form, Zod, and RTK Query.",
      "Codeez LMS admin dashboard covering courses, leads, trainers, and reviews.",
      "Unit testing with Jest.",
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "Material UI",
      "React Flow",
      "Zod",
      "Jest",
    ],
    caseStudySlugs: [
      { label: "The Credit Pros Case Study", slug: "the-credit-pros" },
      { label: "Codeez LMS Case Study", slug: "codeez-lms" },
    ],
  },
  {
    title: "Full-Stack Developer",
    company: "Leogic Technologies",
    location: "Indore, MP",
    date: "June 2022 – July 2023",
    summary:
      "Developed full-stack web applications and CMS-backed platforms end-to-end across frontend interfaces, REST APIs, and MongoDB databases.",
    highlights: [
      "Frontend development using React, Redux, and Tailwind CSS.",
      "Backend services built with Node.js, Express, and MongoDB.",
      "REST API development and integration.",
      "CMS-based web applications.",
    ],
    stack: ["React", "Redux", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    label: "State & Data",
    skills: ["Redux Toolkit", "RTK Query", "TanStack Query", "next-intl"],
  },
  {
    label: "Forms & Workflow",
    skills: [
      "React Hook Form",
      "Zod",
      "React Flow",
      "React Query Builder",
    ],
  },
  {
    label: "UI",
    skills: ["Tailwind CSS", "Material UI", "ShadCN UI", "Radix UI"],
  },
  {
    label: "CMS",
    skills: ["WordPress"],
  },
  {
    label: "Backend",
    skills: ["Node.js", "Express", "MongoDB", "Prisma", "REST APIs"],
  },
  {
    label: "Infrastructure",
    skills: ["Docker", "AWS EC2", "S3", "ECR", "GitHub Actions", "Jest"],
  },
  {
    label: "Automation",
    skills: ["n8n", "Webhooks", "API automation"],
  },
];
