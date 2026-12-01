export const RESUME_DATA = {
  personal: {
    name: "Viren Ujjainiya",
    role: "Front-End Engineer (SDE 2) · Full-Stack",
    subtitle: "React.js · Next.js · TypeScript · C# .NET Web API · Node.js",
    experienceYears: "5 Years",
    email: "ujjainiyaviren2019@gmail.com",
    phone: "9512720460",
    location: "Rajkot, India (Open to Global Remote)",
    availability: "Open to Global Remote",
    linkedin: "linkedin.com/in/ujjainiya-viren",
    github: "github.com/virenujjainiya",
    summary:
      "Senior Frontend & Full-Stack Engineer with 5 years of production experience (4.2 years on Syncware) owning 100+ screens end to end across Syncware's 3 SaaS apps, Angolaid, and Everywatch CMS. Deep hands-on ownership of large-component refactoring, React rendering performance, dynamic form engines, REST/GraphQL/SOAP integrations, C#/.NET Web APIs, and AI-assisted delivery."
  },
  skills: {
    frontend: [
      "React.js (v18/v19)",
      "Next.js (App Router, SSR)",
      "TypeScript",
      "JavaScript (ES6+)",
      "Vite",
      "Tailwind CSS",
      "KendoReact",
      "Ant Design",
      "Bootstrap",
      "HTML5 / CSS3"
    ],
    stateAndUi: [
      "Redux Toolkit",
      "Zustand",
      "TanStack Query (React Query)",
      "TanStack Table",
      "Custom Hooks & Concurrency",
      "Higher-Order Components (HOCs)",
      "Dynamic Schema Form Engines",
      "Rich-Text Editors",
      "Recharts",
      "URL Query-State Sync"
    ],
    performanceAndArch: [
      "Virtualization & Pagination",
      "Memoization & Code Splitting",
      "Bundle Optimization",
      "Large-Component Refactoring",
      "React 13 → 17 Upgrade",
      "Client-Side Caching",
      "LLD / HLD Ticket Grooming",
      "Code Reviews"
    ],
    backendAndData: [
      "C# / .NET Web API",
      "ASP.NET",
      "Node.js (Fastify)",
      "Python",
      "SQL Server",
      "PostgreSQL",
      "Supabase (RLS)",
      "GraphQL",
      "REST & SOAP APIs",
      "Background Workers / node-cron",
      "Zod & SheetJS"
    ],
    integrationsAndAuth: [
      "Shopify GraphQL & REST",
      "WooCommerce",
      "App-Wide RBAC",
      "Google OAuth 2.0",
      "Firebase Auth (Client & Admin)",
      "Stripe Payment Forms",
      "Segment CDP / Userlist",
      "UserMaven & ProductFruit",
      "Kotlin / Swift / OpenCV / ML Kit"
    ],
    deliveryAndAi: [
      "Git / GitHub",
      "Jenkins (CI/CD)",
      "Vercel",
      "Jira",
      "Figma-to-UI",
      "Postman",
      "Cursor IDE",
      "Google Antigravity"
    ]
  },
  experience: [
    {
      id: "weybee-fullstack",
      role: "Software Engineer",
      company: "WeyBee Solutions Pvt Ltd",
      location: "Rajkot, India",
      period: "Jun 2022 – Oct 2026",
      durationLabel: "4.3 Years",
      projectsOwned: [
        {
          id: "syncware",
          name: "Syncware Platform (Syncware App, Admin App, Retailer App)",
          badge: "4.2 yrs · 100+ Screens · syncware.com"
        },
        {
          id: "angolaid",
          name: "Angolaid (Developer Portal | iOS | Android)",
          badge: "2 Months · Next.js + Python/Mobile"
        }
      ],
      highlights: [
        "Sole frontend engineer owning 100+ screens across 3 modular React apps (syncware.com): built the Admin App (~20 screens, React, Vite, Redux Toolkit) and Retailer App (~30–40 screens) from scratch, and migrated 50–60 ASP.NET Web Forms screens into Syncware App.",
        "Upgraded the main React codebase from React 13 to React 17 with KendoReact and Bootstrap in ~2 days, and refactored a ~6,000-line data grid page down to ~2,000 lines by separating filters, search, grid, and export modules.",
        "Translated complex Figma designs into responsive layouts (KendoReact, Ant Design, custom SVGs); built inline-editable fields, multi-image galleries, infinite scroll feeds, activity timelines, persistent column filters, and API-driven dynamic forms.",
        "Engineered Redux Toolkit & Zustand state flows, URL query-state sync, client caching, reusable HOCs, virtualization/memoization, and a custom concurrency hook for multi-row Play/Pause background sync without race conditions.",
        "Completed Shopify's mandatory REST-to-GraphQL migration with standardized query caching, maintained WooCommerce/REST/SOAP integrations, and built/extended C#/.NET Web API endpoints, SQL Server queries, and export scheduler background workers tied to frontend status alerts.",
        "Implemented app-wide RBAC, user onboarding, Google OAuth 2.0, cookie/localStorage sessions, email verification, embedded Stripe payment forms, and Segment/Userlist/UserMaven/ProductFruit tracking.",
        "Groomed Jira tickets in depth (LLD/HLD: affected modules, API contracts, edge cases, do's & don'ts), led code reviews to cut redundant API calls and extra re-renders, and shipped features in 2–3 days with Cursor.",
        "Angolaid (2 Months): Built a Next.js Developer Portal with API documentation UI from scratch, refactored ~6,000-line and ~2,000-line components down to ~600 and ~400 lines, added TypeScript + Zod validation, and contributed to Python ML/face recognition backend and Kotlin/Swift mobile scanning (OpenCV, ML Kit, VisionCamera)."
      ]
    },
    {
      id: "weybee-cms",
      role: "Junior Software Engineer",
      company: "WeyBee Solutions Pvt Ltd",
      location: "Rajkot, India",
      period: "Oct 2021 – Jun 2022",
      durationLabel: "9 Months",
      projectsOwned: [
        {
          id: "everywatch",
          name: "Everywatch CMS",
          badge: "Sole Frontend Owner · 6 Months 0→1"
        }
      ],
      highlights: [
        "Sole frontend developer: architected, built, and shipped the production Everywatch CMS web application end-to-end in 6 months using React, Redux, Ant Design, and Bootstrap across 15+ backend .NET Web APIs.",
        "Engineered a JSON schema-driven dynamic form engine with live validation and seamless inline text-to-input editing.",
        "Built an embedded rich-text article editor and interactive photo gallery for content publishing workflows.",
        "Resolved high-frequency grid re-render bottlenecks via component memoization and centralized Redux state, and implemented registration, session auth, and role permissions."
      ]
    }
  ],
  projects: [
    {
      id: "syncware",
      category: "enterprise",
      name: "Syncware SaaS Platform",
      tagline: "Multi-Channel Commerce Automation Across 3 React Applications",
      company: "WeyBee Solutions Pvt Ltd",
      role: "Sole Frontend Engineer & Full-Stack Contributor",
      period: "Jun 2022 – Oct 2026 (4.2 yrs)",
      link: "https://syncware.com",
      linkLabel: "syncware.com",
      statusLabel: "Enterprise SaaS",
      metrics: [
        { label: "Screens Owned", value: "100+ Screens" },
        { label: "Modular Apps", value: "3 Modular Apps" },
        { label: "Grid Refactor", value: "6k → 2k LOC" },
        { label: "React Upgrade", value: "React 13 → 17 (~2d)" }
      ],
      tech: [
        "React.js",
        "TypeScript",
        "Vite",
        "Redux Toolkit",
        "Zustand",
        "KendoReact",
        "Ant Design",
        "Bootstrap",
        "Shopify GraphQL",
        "WooCommerce / SOAP",
        "C# .NET Web API",
        "SQL Server",
        "Stripe",
        "Google OAuth 2.0",
        "RBAC",
        "Segment / UserMaven"
      ],
      description:
        "Enterprise multi-tenant e-commerce integration platform (syncware.com) connecting marketplaces, storefronts, and ERPs across three modular React applications: Syncware App, Admin App, and Retailer App.",
      highlights: [
        "Sole frontend engineer owning 100+ screens across 3 React apps: built Admin App (~20 screens, React, Vite, Redux Toolkit) & Retailer App (~30–40 screens) from scratch, and migrated 50–60 ASP.NET Web Forms screens into Syncware App.",
        "Upgraded main codebase from React 13 to React 17 with KendoReact & Bootstrap in ~2 days; refactored a ~6,000-line grid page down to ~2,000 lines by modularizing filters, search, grid, and export.",
        "Built custom concurrency hook for multi-row Play/Pause background sync without race conditions, reusable HOCs, virtualization, pagination, memoization, URL query-state sync, and client caching.",
        "Translated Figma flows into custom interactive UI: inline-editable fields, multi-image galleries, infinite scroll feeds, activity timelines, persistent column filters, and API-driven dynamic forms.",
        "Completed Shopify REST-to-GraphQL migration, maintained WooCommerce/REST/SOAP integrations, and extended C#/.NET Web API endpoints, SQL Server queries, and background export schedulers tied to UI alerts.",
        "Implemented app-wide RBAC, Google OAuth 2.0, cookie/localStorage sessions, Stripe payment forms, Segment/Userlist/UserMaven/ProductFruit tracking, LLD/HLD Jira ticket grooming, and code reviews."
      ],
      workBreakdown: [
        {
          title: "0→1 Apps & Legacy Migration",
          items: [
            "Built Admin App (~20 screens with React, Vite, Redux Toolkit) and Retailer App (~30–40 screens) from scratch.",
            "Migrated 50–60 legacy ASP.NET Web Forms screens into the modern React Syncware App.",
            "Upgraded the main React codebase from React 13 to React 17 with KendoReact & Bootstrap in ~2 days."
          ]
        },
        {
          title: "Performance, Hooks & Custom UI",
          items: [
            "Refactored a ~6,000-line grid page down to ~2,000 lines (filters, search, grid, export modules) with virtualization, pagination, and memoization.",
            "Built a custom concurrency hook for multi-row Play/Pause sync without race conditions, reusable HOCs, URL query-state sync, and client caching.",
            "Translated Figma designs into inline-editable fields, multi-image galleries, infinite scroll feeds, activity timelines, and API-driven dynamic forms."
          ]
        },
        {
          title: "Backend (.NET), APIs, Auth & Telemetry",
          items: [
            "Completed Shopify's mandatory REST-to-GraphQL migration with query caching; maintained WooCommerce, REST, and SOAP integrations.",
            "Built/extended C#/.NET Web API endpoints, SQL Server integrations, and export scheduler background workers tied to frontend status notifications.",
            "Implemented app-wide RBAC, Google OAuth 2.0, cookie/localStorage sessions, email verification, embedded Stripe payment forms, and Segment/Userlist/UserMaven/ProductFruit tracking."
          ]
        },
        {
          title: "Architecture, LLD/HLD & Code Reviews",
          items: [
            "Groomed Jira tickets in depth (mapping affected modules, API contracts, edge cases, and implementation do's and don'ts).",
            "Conducted code reviews to eliminate redundant API calls and extra re-renders while shipping screens in 2–3 days with Cursor."
          ]
        }
      ]
    },
    {
      id: "angolaid",
      category: "enterprise",
      name: "Angolaid Platform",
      tagline: "Next.js Developer Portal, TypeScript/Zod Safety & Biometric Mobile Suite",
      company: "WeyBee Solutions Pvt Ltd",
      role: "Frontend Lead & Cross-Stack Contributor",
      period: "2 Months",
      statusLabel: "Portal + iOS/Android",
      metrics: [
        { label: "Portal Built", value: "Next.js 0→1" },
        { label: "Main Refactor", value: "6k → 600 LOC" },
        { label: "Sub Refactor", value: "2k → 400 LOC" },
        { label: "Platforms", value: "Web · iOS · Android" }
      ],
      tech: [
        "Next.js",
        "TypeScript",
        "Zod",
        "React.js",
        "Python",
        "Kotlin",
        "Swift",
        "OpenCV",
        "ML Kit",
        "VisionCamera"
      ],
      description:
        "Digital identity and biometric verification platform spanning a Next.js Developer Portal with interactive API documentation, Python ML/face recognition backend services, and Kotlin/Swift mobile scanning apps.",
      highlights: [
        "Designed and built the Next.js Developer Portal and interactive API documentation UI from scratch.",
        "Refactored bloated ~6,000-line and ~2,000-line frontend components down to clean ~600 and ~400-line modular architectures.",
        "Introduced strict TypeScript + Zod runtime schema validation across portal workflows and API payloads.",
        "Contributed to Python ML/face recognition backend services and Kotlin/Swift mobile scanning features (OpenCV, ML Kit, VisionCamera)."
      ],
      workBreakdown: [
        {
          title: "Developer Portal & API Docs UI",
          items: [
            "Designed and built the Next.js Developer Portal from scratch, including structured API documentation UI for developer onboarding.",
            "Introduced TypeScript and Zod schema validation to enforce end-to-end contract reliability."
          ]
        },
        {
          title: "10x Component Modularization",
          items: [
            "Refactored a ~6,000-line monolithic frontend component down to ~600 lines and a ~2,000-line component down to ~400 lines.",
            "Extracted reusable hooks, domain components, and clean validation boundaries."
          ]
        },
        {
          title: "Python ML & Mobile Scanning",
          items: [
            "Contributed to Python backend and ML/face recognition verification services.",
            "Worked on Kotlin (Android) and Swift (iOS) mobile scanning workflows powered by OpenCV, ML Kit, and VisionCamera."
          ]
        }
      ]
    },
    {
      id: "everywatch",
      category: "enterprise",
      name: "Everywatch CMS",
      tagline: "Enterprise Content Management, Schema Form Engine & Publishing Suite",
      company: "WeyBee Solutions Pvt Ltd",
      role: "Sole Frontend Developer",
      period: "Oct 2021 – Jun 2022 (6 Months)",
      statusLabel: "Enterprise CMS",
      metrics: [
        { label: "0→1 Launch", value: "6 Months 0→1" },
        { label: "Backend APIs", value: "15+ .NET APIs" },
        { label: "Form Engine", value: "JSON Schema Engine" },
        { label: "Ownership", value: "Sole Frontend" }
      ],
      tech: [
        "React.js",
        "Redux",
        "JavaScript (ES6+)",
        "Ant Design",
        "Bootstrap",
        "C# .NET Web APIs",
        "Rich-Text Editor"
      ],
      description:
        "Production content management and publishing web application architected, built, and shipped end-to-end in 6 months as the sole frontend developer across 15+ backend .NET Web APIs.",
      highlights: [
        "Architected, built, and shipped the production CMS web application end to end in 6 months using React, Redux, Ant Design, and Bootstrap across 15+ backend .NET Web APIs.",
        "Built a JSON schema-driven dynamic form engine with live validation and seamless inline text-to-input editing.",
        "Created an embedded rich-text article editor and interactive photo gallery for content publishing teams.",
        "Resolved high-frequency grid re-render bottlenecks via component memoization and centralized Redux state; implemented registration, session auth, and role permissions."
      ],
      workBreakdown: [
        {
          title: "0→1 Production CMS Delivery",
          items: [
            "Served as sole frontend developer, shipping the entire CMS platform from scratch in 6 months across 15+ backend .NET Web APIs.",
            "Implemented user registration, session authentication, and role-based permission workflows."
          ]
        },
        {
          title: "Dynamic Form Engine & Authoring Tools",
          items: [
            "Engineered a JSON schema-driven dynamic form engine with live validation and inline text-to-input editing.",
            "Built an embedded rich-text article editor and interactive photo gallery component."
          ]
        },
        {
          title: "Grid Performance Optimization",
          items: [
            "Diagnosed and eliminated high-frequency data grid re-render bottlenecks using component memoization and centralized Redux state."
          ]
        }
      ]
    },
    {
      id: "ecomfinance",
      category: "product",
      name: "EcomFinance Analytics",
      tagline: "Multi-Vendor Seller Settlement & Profit/Loss Analytics Platform",
      company: "Personal Flagship Project",
      role: "Creator & Full-Stack Engineer",
      period: "Live App",
      statusLabel: "Next.js 14 SaaS",
      metrics: [
        { label: "Framework", value: "Next.js 14" },
        { label: "Excel Parser", value: "1,000+ Rows" },
        { label: "Marketplaces", value: "3 Vendors" },
        { label: "Security", value: "Supabase RLS" }
      ],
      tech: [
        "Next.js 14 (App Router)",
        "TypeScript",
        "Tailwind CSS",
        "TanStack Table",
        "Recharts",
        "SheetJS",
        "Zod",
        "Supabase (PostgreSQL RLS)"
      ],
      description:
        "Full-stack marketplace profitability application converting 1,000+ row Excel settlement reports (Meesho, Amazon, Flipkart) into interactive seller profit and loss dashboards backed by Supabase PostgreSQL.",
      highlights: [
        "Built a Next.js 14 App Router analytics app (TypeScript, Tailwind CSS, TanStack Table, Recharts) for real Meesho, Amazon, and Flipkart seller P&L tracking.",
        "Engineered a SheetJS + Zod parser converting 1,000+ row Excel settlement spreadsheets into validated product-level financial breakdowns.",
        "Backed by Supabase (PostgreSQL with Row Level Security) for secure multi-tenant seller data isolation and interactive cash-flow dashboards."
      ],
      workBreakdown: [
        {
          title: "Next.js 14 App Router & Supabase RLS",
          items: [
            "Architected full-stack multi-vendor seller analytics using Next.js 14 App Router, TypeScript, and Supabase PostgreSQL with Row Level Security (RLS)."
          ]
        },
        {
          title: "1,000+ Row Excel Ingestion (SheetJS + Zod)",
          items: [
            "Built a resilient SheetJS + Zod parser to ingest and validate 1,000+ row marketplace settlement reports from Meesho, Amazon, and Flipkart."
          ]
        },
        {
          title: "Interactive P&L Visualization",
          items: [
            "Designed data-dense P&L tables and financial trend dashboards using TanStack Table and Recharts."
          ]
        }
      ]
    },
    {
      id: "solartube",
      category: "product",
      name: "SolarTube",
      tagline: "Distraction-Free YouTube Learning PWA with Timestamped Notes",
      company: "Personal Flagship Project",
      role: "Creator & Full-Stack Engineer",
      period: "Live App",
      statusLabel: "React PWA",
      metrics: [
        { label: "Client", value: "React PWA" },
        { label: "Backend", value: "Fastify + TS" },
        { label: "Auth", value: "Firebase SDK" },
        { label: "Sync", value: "node-cron v3" }
      ],
      tech: [
        "React.js",
        "TypeScript",
        "Vite",
        "Zustand",
        "TanStack Query",
        "Tailwind CSS",
        "Node.js (Fastify)",
        "Supabase (PostgreSQL)",
        "Firebase Auth",
        "node-cron",
        "YouTube Data API v3"
      ],
      description:
        "Distraction-free YouTube learning PWA featuring a custom YouTube IFrame player for timestamped notes and watch history, powered by Fastify, Supabase PostgreSQL, Firebase Auth, and automated node-cron sync.",
      highlights: [
        "Built a distraction-free learning PWA with React, TypeScript, Vite, Zustand, TanStack Query (React Query), and Tailwind CSS.",
        "Engineered a custom YouTube IFrame player supporting timestamp-linked notes and persistent watch history tracking.",
        "Powered by a Node.js (Fastify) backend, Supabase (PostgreSQL), Firebase Client/Admin Auth, and node-cron syncing curated playlists via YouTube Data API v3."
      ],
      workBreakdown: [
        {
          title: "PWA Frontend & Custom Video Player",
          items: [
            "Built an installable, offline-friendly PWA with React, TypeScript, Vite, Zustand, React Query, and Tailwind CSS.",
            "Developed a custom YouTube IFrame player integrated with timestamped study notes and exact watch-history persistence."
          ]
        },
        {
          title: "Fastify API, Firebase Auth & Automated Sync",
          items: [
            "Built a typed Node.js (Fastify) backend backed by Supabase PostgreSQL and Firebase Client/Admin SDK authentication.",
            "Scheduled automated curated-video synchronization via node-cron and the YouTube Data API v3."
          ]
        }
      ]
    }
  ],
  education: [
    {
      degree: "B.E. in Computer Engineering",
      institution: "Government Engineering College, Rajkot",
      location: "Rajkot, India",
      period: "Apr 2018 – Apr 2022"
    }
  ]
};
