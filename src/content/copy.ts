import { site } from "../config/site";
import { legal } from "./legal";
import type { Content } from "./types";

const n = site.name;
const { yearsExperience, projects } = site.facts;

/** All site copy (US English). */
export const t: Content = {
  meta: {
    home: {
      title: `${n} - Build, Connect & Modernize Business Systems`,
      description:
        "We build, connect and modernize the systems your operations run on: SAP, Salesforce, HubSpot and custom .NET platforms, integrated so your data stops living in five places.",
    },
    services: {
      title: `Services - Integrations, Platforms & APIs, Modernization | ${n}`,
      description:
        "ERP and CRM integrations (SAP, Infor, Salesforce, HubSpot), custom .NET platforms and APIs, legacy modernization and process improvement, plus fractional CTO advisory.",
    },
    insurance: {
      title: `Insurance - Policy Admin, CRM & Broker Portal Integration | ${n}`,
      description:
        "For MGAs, brokers and insurers: connect your policy admin system with Salesforce or HubSpot, give brokers a self-service portal and modernize legacy insurance software step by step.",
    },
    distribution: {
      title: `Distribution - SAP & Infor ERP Integration, B2B Ordering | ${n}`,
      description:
        "For wholesalers and distributors: ERP-connected B2B ordering, live pricing and stock, product data and search, order tracking and online invoicing.",
    },
    realestate: {
      title: `Real Estate - Unit Inventory, CRM & Buyer Portal Integration | ${n}`,
      description:
        "For developers, agencies and leasing teams: one source of truth for units and availability, leads synced to Salesforce or HubSpot, and buyer-facing portals and 3D showrooms connected to live data.",
    },
    pricing: {
      title: `Pricing - What Integration and Modernization Projects Cost | ${n}`,
      description:
        "Typical budgets for integrations, custom platforms and modernization projects, our engagement models and hourly rates, sample project budgets and what drives the price.",
    },
    expertise: {
      title: `Expertise - .NET Architecture, SQL & Enterprise Integrations | ${n}`,
      description:
        "Service-oriented architecture with a high-performance .NET backend, optimized SQL data layer, Redis caching, Docker and cloud-ready infrastructure. Our technology stack and integration portfolio.",
    },
    why: {
      title: `Why Us - A Senior Engineering Partner You Can Rely On | ${n}`,
      description:
        "Why companies choose us: deep backend and integration experience, insurance, distribution and real estate know-how, and direct access to the senior engineers who build your system.",
    },
    process: {
      title: `Our Approach - From Discovery to Long-Term Support | ${n}`,
      description:
        "Our project phases from kickoff and discovery to delivery and support - with business analysis, quality assurance and DevOps built into every project.",
    },
    about: {
      title: `About Us - Senior Engineers Who Do the Work | ${n}`,
      description:
        "A senior team specialized in backend, integrations and modernization for insurance, distribution and real estate companies. The people you talk to are the people who build your system.",
    },
    faq: {
      title: `FAQ - Frequently Asked Questions | ${n}`,
      description:
        "Answers about our services, technologies, integrations, AI approach, project process, pricing models, timelines and support.",
    },
    contact: {
      title: `Start a Conversation - Contact | ${n}`,
      description:
        "Tell us about your project. Share your goals and we will get back to you within one business day with next steps.",
    },
    terms: {
      title: `Terms of Service | ${n}`,
      description:
        `The terms that govern the use of the ${n} website.`,
    },
    privacy: {
      title: `Privacy Policy | ${n}`,
      description:
        `How ${n} collects, uses and protects personal data when you visit our website or contact us.`,
    },
    cookies: {
      title: `Cookie Policy | ${n}`,
      description:
        `Which cookies and similar technologies the ${n} website uses - and which it does not.`,
    },
  },
  nav: {
    home: "Home",
    services: "Services",
    insurance: "Insurance",
    distribution: "Distribution",
    realestate: "Real estate",
    pricing: "Pricing",
    expertise: "Expertise",
    why: "Why us",
    process: "Approach",
    about: "About",
    faq: "FAQ",
    contact: "Contact",
    terms: "Terms of Service",
    privacy: "Privacy Policy",
    cookies: "Cookie Policy",
    cta: "Contact us",
    industries: "Industries",
    allServices: "All services",
    menu: "Open menu",
    close: "Close menu",
    skipToContent: "Skip to content",
    breadcrumbHome: "Home",
    toggleTheme: "Switch between light and dark mode",
  },
  common: {
    startConversation: "Contact us",
    seeProcess: "See our approach",
    learnMore: "Learn more",
    phase: "Phase",
    outcome: "Outcome",
    activities: "Key activities",
    step: "Step",
    challenge: "The challenge",
    solution: "What we did",
    results: "The result",
  },
  home: {
    hero: {
      eyebrow: "Integrations & modernization",
      title: "We build, connect and modernize the systems your operations run on.",
      lead: "SAP, Salesforce, HubSpot and custom .NET platforms, integrated so your data stops living in five places - and your team stops re-typing it.",
      primary: "Contact us",
      secondary: "See what we do",
    },
    problems: {
      eyebrow: "Sound familiar?",
      title: "The problems we are usually called in to fix",
      items: [
        {
          title: "Manual work that shouldn't exist",
          text: "Your team copies orders, policies or invoices from one system into another. It is slow, it costs money and every copy is a chance for an error.",
        },
        {
          title: "Systems that don't talk to each other",
          text: "ERP, CRM, portals and spreadsheets each hold their own version of the truth - and nobody is quite sure which one is right.",
        },
        {
          title: "Old software nobody dares to touch",
          text: "The system the business depends on was built years ago, the people who knew it have moved on, and every change feels like a risk.",
        },
      ],
    },
    services: {
      eyebrow: "What we do",
      title: "Three things, done properly",
      lead: "We connect your systems, build what off-the-shelf software can't, and replace what is holding you back. Where AI or automation clearly saves time, we build it in - as part of the solution, not as a project of its own.",
    },
    process: {
      eyebrow: "How we work",
      title: "Four steps from problem to working system",
      lead: "No surprises: you know what we are doing, what it costs and what you get.",
      steps: [
        {
          title: "Understand",
          summary: "We look at your processes, systems and data before we propose anything.",
        },
        {
          title: "Agree",
          summary: "You get a clear scope, priorities and a realistic estimate. Nothing is built until you approve it.",
        },
        {
          title: "Build",
          summary: "Short iterations, regular demos and testing before every release - you see progress every few weeks.",
        },
        {
          title: "Run & improve",
          summary: "A careful go-live, then support and improvements based on how the system is actually used.",
        },
      ],
    },
  },
  integrationGroups: {
    erp: "ERP & commerce",
    crm: "CRM & customer service",
    search: "Search & content",
    comms: "Communication",
    payments: "Payments & security",
    cloud: "Cloud",
  },
  industries: {
    eyebrow: "Industries",
    title: "Core expertise",
    lead: "Three industries we know well - their processes, their systems and the problems that keep coming back.",
    navLabel: "Industries",
    items: [
      {
        id: "insurance",
        title: "Insurance",
        text: "For MGAs, brokers and insurers: policy admin, CRM and broker portals connected, instead of the same data typed in three times.",
        focus: [
          "Policy admin ↔ CRM integration",
          "Broker & customer portals",
          "Legacy system modernization",
        ],
      },
      {
        id: "distribution",
        title: "Distribution",
        text: "For wholesalers and distributors: B2B ordering, pricing, stock and product data connected directly to your ERP.",
        focus: [
          "ERP-connected B2B ordering",
          "Product data & search",
          "Order tracking & invoicing",
        ],
      },
      {
        id: "realestate",
        title: "Real estate",
        text: "For developers, agencies and leasing teams: units, availability and buyer leads connected across the website, brokers and your CRM.",
        focus: [
          "Unit inventory & live availability",
          "Lead capture ↔ CRM integration",
          "Buyer portals & 3D showrooms",
        ],
      },
    ],
  },
  industryPages: {
    insurance: {
      hero: {
        eyebrow: "Insurance",
        title: "Policy, claims and CRM data in one flow - not in five spreadsheets.",
        lead: "We help MGAs, brokers and insurers connect their policy admin system, CRM and portals, and modernize the legacy tools in between - so underwriters and service teams stop re-typing data.",
      },
      problems: {
        eyebrow: "What we see",
        title: "Where insurance operations lose time",
        items: [
          {
            title: "Policy data entered twice",
            text: "Submissions, quotes and policy changes go into the policy admin system - and then again into the CRM or a spreadsheet. The data drifts apart and nobody trusts the reports.",
          },
          {
            title: "Brokers waiting on email",
            text: "Brokers and agents ask for quote status, documents and commissions by email and phone, because there is no place where they can see it themselves.",
          },
          {
            title: "A core system nobody wants to touch",
            text: "The rating or policy system is old, poorly documented and wired into everything else. Every change takes weeks and feels risky.",
          },
        ],
      },
      solutions: {
        eyebrow: "How we solve it",
        title: "What we build for insurance teams",
        items: [
          {
            title: "Policy admin ↔ CRM integration",
            text: "A two-way sync between your policy system and Salesforce or HubSpot. New submissions, status changes and renewals appear in the CRM automatically - failed records are logged and retried, not lost.",
          },
          {
            title: "Broker and customer portals",
            text: "A secure portal where brokers submit business, track quotes and download documents themselves - with SSO, two-factor authentication and a full audit trail.",
          },
          {
            title: "Step-by-step modernization",
            text: "We put a clean API in front of the legacy system, move functionality over piece by piece and keep the old system running until the new one has proven itself.",
          },
        ],
      },
      systems: {
        eyebrow: "Systems we know",
        title: "The insurance stack we work with",
        lead: "Whether your core platform is off-the-shelf or built in-house, we connect to it - through its API, its database or file exchange.",
        groups: [
          {
            title: "Core insurance",
            items: ["Policy administration systems", "Rating & quoting engines", "Claims management"],
          },
          {
            title: "CRM & service",
            items: ["Salesforce", "HubSpot", "Zendesk"],
          },
          {
            title: "Communication & security",
            items: ["Twilio notifications", "Duo two-factor authentication", "SSO / OAuth"],
          },
          {
            title: "Platform",
            items: [".NET & SQL Server", "AWS & Azure", "Audit logging & encryption"],
          },
        ],
      },
      caseStudies: {
        eyebrow: "Example projects (anonymized)",
        items: [
          {
            title: "US MGA, ~50 employees: policy admin integrated with CRM",
            challenge:
              "Every submission and policy change was entered twice - once in the policy admin system and once in Salesforce. Renewal lists were put together by hand every month, and brokers emailed the team for status updates.",
            solution:
              "We built a .NET integration service that keeps submissions, policies and renewals in sync between both systems in near real time, with a dashboard for records that need attention. On top of the same API we then added a broker portal.",
            results: [
              "Manual data entry reduced by around 60%",
              "Renewal lists generated automatically instead of by hand",
              "Brokers check quote status themselves instead of emailing",
            ],
          },
          {
            title: "Specialty insurance broker: self-service broker portal",
            challenge:
              "A specialty broker network of around 30 agencies sent submissions, endorsement requests and document questions to the underwriting team by email. Underwriters re-typed each submission into the policy system and spent part of every day answering status questions.",
            solution:
              "We built a secure .NET broker portal on top of the existing policy system. Brokers submit new business through structured forms, follow each quote and policy through its stages, download documents and see their commission statements. Access is per agency, with SSO, two-factor authentication and a full audit log.",
            results: [
              "Around 70% of new submissions now come in through the portal",
              "Status emails to underwriting down by about half",
              "Submissions arrive complete, so fewer go back to the broker for missing data",
            ],
          },
        ],
      },
    },
    distribution: {
      hero: {
        eyebrow: "Distribution",
        title: "Your ERP, your online store and your customers - finally in sync.",
        lead: "We help wholesalers and distributors connect SAP or Infor ERP to B2B ordering, product data, search and invoicing - so customers order online and your team stops re-keying orders.",
      },
      problems: {
        eyebrow: "What we see",
        title: "Where distribution teams lose time",
        items: [
          {
            title: "Orders re-typed into the ERP",
            text: "Orders arrive by email, phone or a online store that isn't connected, and someone types them into SAP or Infor by hand.",
          },
          {
            title: "Prices and stock that don't match",
            text: "The online store shows one price or stock level, the ERP another. Customers call to check, and sales reps spend their day answering.",
          },
          {
            title: "Product data all over the place",
            text: "Descriptions, specs and images live in the ERP, a PIM, spreadsheets and supplier files - so search is poor and catalog updates take weeks.",
          },
        ],
      },
      solutions: {
        eyebrow: "How we solve it",
        title: "What we build for distributors",
        items: [
          {
            title: "ERP-connected B2B ordering",
            text: "A customer portal where orders go straight into your ERP, with customer-specific prices, live availability and full order history.",
          },
          {
            title: "One source for product data",
            text: "Your PIM or ERP becomes the single source of truth and feeds search and the shop automatically - no more manual catalog updates.",
          },
          {
            title: "Tracking and invoicing online",
            text: "Order status, shipment tracking and invoices with online payment, available to customers without calling your team.",
          },
        ],
      },
      systems: {
        eyebrow: "Systems we know",
        title: "The distribution stack we work with",
        lead: "Platforms we have connected in production for distribution businesses.",
        groups: [
          {
            title: "ERP",
            items: ["SAP ERP", "Infor ERP"],
          },
          {
            title: "Commerce & product data",
            items: ["nopCommerce", "Catsy PIM", "Builder.io"],
          },
          {
            title: "Search",
            items: ["Algolia", "Elasticsearch"],
          },
          {
            title: "CRM, payments & service",
            items: ["Salesforce", "HubSpot", "Billtrust", "Zendesk"],
          },
        ],
      },
      caseStudies: {
        eyebrow: "Example projects (anonymized)",
        items: [
          {
            title: "B2B distributor: SAP-connected ordering portal",
            challenge:
              "Most orders came in by email and phone and were typed into SAP by hand. Prices and stock in the old online store were updated by overnight file imports and were often wrong.",
            solution:
              "We built a new B2B portal on .NET, connected to SAP through APIs and background jobs: live customer pricing and stock, orders written straight into SAP, product data from Catsy indexed in Algolia, and invoices payable online through Billtrust.",
            results: [
              "Around 45% of orders placed online after the first year",
              "Orders are no longer re-typed into SAP",
              "Catalog updates go live without IT involvement",
            ],
          },
          {
            title: "Manufacturer and distributor: production management and ordering platform",
            challenge:
              "A mid-sized company that both produces and distributes its own product range planned production in spreadsheets and took orders by email and phone. Sales could not see what was in production, and customers called to ask when their order would be ready.",
            solution:
              "We built a .NET platform that connects both sides. Customers order from a product catalog with their own prices; each order turns into production work orders, and the production team plans and tracks them in the same system. Stock and order data stay in sync with the ERP, and customers and sales see the production status of every order.",
            results: [
              "Production plans built from live orders instead of weekly spreadsheets",
              "Orders reach production the same day instead of after one to two days",
              "Around 30% fewer status calls, because customers check progress themselves",
            ],
          },
        ],
      },
    },
    realestate: {
      hero: {
        eyebrow: "Real estate",
        title: "Units, availability and buyer leads - in one system, not in five spreadsheets.",
        lead: "We help developers, agencies and leasing teams connect their sales, CRM and property data, and build the buyer-facing tools on top - so the website, brokers and the sales team always see the same status.",
      },
      problems: {
        eyebrow: "What we see",
        title: "Where property sales and leasing teams lose time",
        items: [
          {
            title: "Availability lives in a spreadsheet",
            text: "Which units are available, reserved or sold is tracked in Excel and sent around by email. The website and brokers show outdated status, and the same unit gets offered twice.",
          },
          {
            title: "Leads without context",
            text: "Inquiries arrive from the website, portals, brokers and phone - in different inboxes, without the unit the buyer asked about. Someone copies them into the CRM by hand, or not at all.",
          },
          {
            title: "Buyers can't picture the project",
            text: "Off-plan projects are sold with PDFs, flat renders and price lists. Buyers struggle to see where a unit sits and how it compares to the one next door, so sales calls start from zero.",
          },
        ],
      },
      solutions: {
        eyebrow: "How we solve it",
        title: "What we build for real estate teams",
        items: [
          {
            title: "One source of truth for units",
            text: "A central unit inventory - prices, floor plans and status - that your sales team updates once. The website, broker portal and CRM read from it, so nobody works from an old list.",
          },
          {
            title: "Lead capture and CRM integration",
            text: "Inquiries from every channel land in Salesforce, HubSpot or your sales system with the project and unit attached, assigned to the right agent - failed records are logged and retried, not lost.",
          },
          {
            title: "Buyer-facing portals and 3D showrooms",
            text: "Project websites, broker portals and interactive 3D unit selectors connected to live availability - so buyers can explore, filter and inquire without waiting for a PDF.",
          },
        ],
      },
      systems: {
        eyebrow: "Systems we know",
        title: "The real estate stack we work with",
        lead: "Platforms and tools we have connected for developers, agencies and leasing teams.",
        groups: [
          {
            title: "CRM & sales",
            items: ["Salesforce", "HubSpot", "Custom sales systems"],
          },
          {
            title: "Buyer-facing tools",
            items: ["Project websites", "Broker portals", "Glance 3D showrooms"],
          },
          {
            title: "Communication",
            items: ["Twilio", "Email & form integrations"],
          },
          {
            title: "Back end",
            items: ["ASP.NET Core services", "SQL Server", "Redis"],
          },
        ],
      },
      caseStudies: {
        eyebrow: "Example projects",
        items: [
          {
            title: "Glance 3D: an interactive 3D sales showroom for residential projects",
            challenge:
              "Developers we talked to sold off-plan apartments with renders, PDF floor plans and an Excel availability list sent to brokers every week. Buyers kept asking which side of the building a unit faced, and brokers offered units that were already reserved.",
            solution:
              "We built Glance 3D, a web platform that turns an architectural model into an interactive unit selector. Buyers rotate the building, filter apartments and open floor plans from one link or a website embed. Each unit shows whether it is available, reserved or sold, the sales team updates status in one place, and inquiries arrive tied to a specific unit - with CRM sync for larger portfolios.",
            results: [
              "A new project showroom can go live the same day the model is uploaded",
              "Brokers, the website and the sales team see the same unit status",
              "Every inquiry arrives linked to the unit the buyer was looking at",
            ],
          },
        ],
      },
    },
  },
  services: {
    hero: {
      eyebrow: "Services",
      title: "Connect, build, modernize",
      lead: "Three core services and senior technical advice - focused on the systems your operations depend on.",
    },
    navLabel: "Service areas",
    groups: [
      {
        id: "integrations",
        title: "Integrations",
        summary:
          "We connect your ERP, CRM and the rest of your stack so data is entered once and is correct everywhere.",
        items: [
          {
            title: "ERP integration",
            text: "SAP and Infor ERP connected to your portals, shop and finance tools - orders, stock, prices and customer data in sync.",
          },
          {
            title: "CRM & customer service",
            text: "Salesforce, HubSpot and Zendesk fed with real data from your core systems, so sales and service see the full picture.",
          },
          {
            title: "Search, product data & payments",
            text: "Algolia, Elasticsearch, Catsy PIM and Billtrust connected to the systems that own the data.",
          },
          {
            title: "Reliable data flows",
            text: "Webhooks, queues and background jobs with retries, logging and alerts - a failed sync gets noticed and fixed, not discovered a month later.",
          },
        ],
        tags: ["SAP", "Infor", "Salesforce", "HubSpot", "Zendesk", "Algolia", "Billtrust"],
      },
      {
        id: "platforms",
        title: "Platforms & APIs",
        summary:
          "Custom .NET platforms, portals and APIs for the processes that off-the-shelf software doesn't cover.",
        items: [
          {
            title: "Portals & internal tools",
            text: "Customer, broker and partner portals and back-office tools built around how your teams actually work.",
          },
          {
            title: "APIs",
            text: "Secure, documented REST APIs that let partners, apps and other systems work with your data.",
          },
          {
            title: "B2B commerce",
            text: "Ordering, pricing and account portals connected to your ERP, including nopCommerce.",
          },
          {
            title: "Database performance",
            text: "SQL Server design, indexing and query tuning for systems that have become slow under real load.",
          },
        ],
        tags: [".NET", "ASP.NET Core", "SQL Server", "React", "REST", "Redis"],
      },
      {
        id: "modernization",
        title: "Modernization & Process Improvement",
        summary:
          "We replace fragile legacy software and manual workarounds step by step - without stopping the business.",
        items: [
          {
            title: "Legacy modernization",
            text: "The system nobody dares to touch, rebuilt or migrated in stages - old and new run side by side until the switch is safe.",
          },
          {
            title: "Process improvement",
            text: "We find where work is re-typed, copied between spreadsheets or chased by email - and remove those steps.",
          },
          {
            title: "Automation & AI",
            text: "Rules, workflows and, where it clearly pays off, AI that takes over repetitive work such as document intake and data entry.",
          },
          {
            title: "Cloud migration",
            text: "Applications and databases moved to AWS or Azure with careful data migration and minimal downtime.",
          },
        ],
        tags: ["Migration", "Process mapping", "Automation", "AWS", "Azure"],
      },
      {
        id: "advisory",
        title: "Technical Leadership",
        summary:
          "Senior technical guidance when you need it, but not a full-time CTO.",
        items: [
          {
            title: "Fractional CTO",
            text: "Experienced technology leadership on a part-time basis: strategy, architecture, vendor choices and roadmap.",
          },
          {
            title: "Architecture & system review",
            text: "An independent look at your systems, vendors and options - with clear, practical recommendations.",
          },
        ],
        tags: ["Strategy", "Architecture", "Due diligence"],
      },
    ],
  },
  expertise: {
    hero: {
      eyebrow: "Expertise",
      title: "Full-stack development with backend excellence",
      lead: "Enterprise-grade software with a strong emphasis on backend architecture, system performance and scalability.",
    },
    intro: {
      title: "Built for reliability, maintainability and performance at scale",
      paragraphs: [
        "Our core expertise lies in designing highly optimized backend systems, database architectures and enterprise integrations that support long-term business growth.",
        "We build high-performance platforms - from database architecture through application delivery - supporting both monolithic and service-based architectures across on-premise and cloud environments.",
      ],
    },
    architecture: {
      eyebrow: "Architecture approach",
      title: "A scalable, service-oriented architecture",
      lead: "Built around a high-performance .NET backend core, an optimized SQL data layer and modular frontend delivery - structured into clear logical layers.",
      layers: [
        {
          title: "Presentation layer",
          items: [
            "Responsive user interface",
            "Secure authentication & authorization",
            "Analytics and tracking integration",
          ],
        },
        {
          title: "Application layer",
          items: [
            "ASP.NET Core REST API",
            "Isolated business logic",
            "Validation & orchestration services",
            "Distributed caching (Redis)",
          ],
        },
        {
          title: "Data layer",
          items: [
            "Optimized relational schema",
            "Indexing strategy & query optimization",
            "Stored procedures for critical operations",
          ],
        },
        {
          title: "Integration layer",
          items: [
            "Secure REST integrations with ERP, CRM & third parties",
            "Webhooks & background services",
            "Asynchronous processing where required",
          ],
        },
      ],
    },
    strategy: {
      eyebrow: "Engineering standards",
      title: "What every solution includes",
      blocks: [
        {
          title: "Deployment & infrastructure",
          items: [
            "Containerized services with Docker",
            "Cloud-ready architecture",
            "Development / Staging / Production separation",
            "CI/CD pipeline readiness",
            "Monitoring & logging",
            "Backup & disaster recovery",
          ],
        },
        {
          title: "Performance & scalability",
          items: [
            "Advanced indexing & query optimization",
            "Distributed caching using Redis",
            "Stateless APIs for horizontal scaling",
            "Load-balancing ready",
            "Modular design for future service extraction",
          ],
        },
        {
          title: "Security & compliance",
          items: [
            "JWT / OAuth / SSO authentication",
            "Role-based access control (RBAC)",
            "Encryption in transit and at rest",
            "Secure API communication",
            "Audit logging & traceability",
          ],
        },
        {
          title: "Future-proofing",
          items: [
            "Clean architecture principles",
            "Clear separation of concerns",
            "Modular components",
            "Migration-ready infrastructure",
            "Documentation & structured version control",
          ],
        },
      ],
    },
    capabilities: {
      title: "Key capabilities",
      items: [
        "High-performance backend systems and enterprise platforms",
        "Deep database engineering - architecture, tuning, maintenance and scaling",
        "Secure, scalable REST services following industry best practices",
        "Enterprise system modernization and migration",
        "Cloud and on-premise deployment support",
        "Performance optimization and scalability engineering",
      ],
    },
    integrations: {
      eyebrow: "Integrations & migrations",
      title: "Enterprise integrations delivered in production",
      lead: "A selection of platforms we have integrated with or migrated - each one connected securely, reliably and with care for your data.",
    },
  },
  process: {
    hero: {
      eyebrow: "Our approach",
      title: "A proven process, from first call to continuous improvement",
      lead: "Every engagement follows clear phases. You always know where we are, what comes next and what you will receive.",
    },
    phases: [
      {
        title: "Kickoff",
        summary:
          "We align on goals, stakeholders, scope and ways of working so everyone starts on the same page.",
        activities: [
          "Introductory workshop",
          "Goals & success criteria",
          "Stakeholder & communication plan",
          "Access and tooling setup",
        ],
        outcome:
          "Shared vision, clear responsibilities and an agreed collaboration model.",
      },
      {
        title: "Discovery",
        summary:
          "We dig into your business, users, data and existing systems to understand the real problem before we propose solutions.",
        activities: [
          "Business & user needs analysis",
          "Review of existing systems & integrations",
          "Risk and dependency mapping",
          "Scope and priorities",
        ],
        outcome:
          "A shared understanding of the problem, the risks and the scope.",
      },
      {
        title: "Requirements & approval",
        summary:
          "We document detailed requirements together with you and agree on scope, priorities and estimate - nothing is built until you approve it.",
        activities: [
          "Requirements gathering workshops",
          "User stories & acceptance criteria",
          "Prioritized backlog & estimate",
          "Review and formal sign-off",
        ],
        outcome:
          "Approved requirements, a prioritized backlog and a realistic estimate.",
      },
      {
        title: "Solution design & architecture",
        summary:
          "We design the architecture, data model, integrations and user experience - choosing technology that fits your needs.",
        activities: [
          "System & integration architecture",
          "Data model and security concept",
          "UX flows and prototypes",
          "Delivery roadmap",
        ],
        outcome: "Technical blueprint and roadmap you can rely on.",
      },
      {
        title: "Iterative development",
        summary:
          "We build in short iterations with regular demos, so you see working software early and can steer as we go.",
        activities: [
          "Sprint planning & demos",
          "Backend, frontend & integration work",
          "Code reviews and documentation",
          "Continuous integration",
        ],
        outcome:
          "Working, tested increments delivered on a predictable cadence.",
      },
      {
        title: "Quality assurance",
        summary:
          "Automated and manual testing, performance tuning and security checks make sure the solution is production-ready.",
        activities: [
          "Functional & regression testing",
          "Performance and load testing",
          "Security review",
          "User acceptance testing",
        ],
        outcome: "A stable, secure release your team has signed off.",
      },
      {
        title: "Launch & handover",
        summary:
          "We deploy carefully, monitor closely and make sure your team has everything needed to operate with confidence.",
        activities: [
          "Release & deployment plan",
          "Data migration",
          "Monitoring & alerting",
          "Documentation and knowledge transfer",
        ],
        outcome: "A smooth go-live with no loose ends.",
      },
      {
        title: "Support & evolution",
        summary:
          "After launch we keep improving - maintenance, optimization and new features based on real usage and feedback.",
        activities: [
          "Maintenance & SLAs",
          "Performance optimization",
          "Feature roadmap",
          "Regular health checks",
        ],
        outcome: "A platform that keeps getting better as your business grows.",
      },
    ],
    practices: {
      eyebrow: "Built into every project",
      title: "Not extras - part of how we work",
      lead: "We don't sell these separately. Every project gets them, because without them integrations and migrations go wrong.",
      items: [
        {
          title: "Business analysis",
          text: "Workshops, process mapping and clear user stories with acceptance criteria - so we build what you actually need.",
        },
        {
          title: "Quality assurance",
          text: "A test strategy from day one, automated and regression tests on every release, and load and security checks before go-live.",
        },
        {
          title: "DevOps",
          text: "Docker, CI/CD pipelines, separate environments, monitoring, logging and backups - so releases are routine, not events.",
        },
      ],
    },
    models: {
      eyebrow: "Engagement models",
      title: "Flexible ways to work together",
      lead: "We adapt the model to your project, your team and your stage of growth.",
      items: [
        {
          title: "Project delivery",
          text: "Defined scope and milestones - ideal for new products, integrations or migrations.",
        },
        {
          title: "Dedicated team",
          text: "A long-term team that works as an extension of yours, with full delivery management.",
        },
        {
          title: "Team augmentation",
          text: "Senior specialists who join your existing team to accelerate delivery.",
        },
        {
          title: "Advisory & fractional CTO",
          text: "Strategic and technical leadership on a flexible, part-time basis.",
        },
      ],
    },
  },
  whyUs: {
    hero: {
      eyebrow: "Why us",
      title: "Why companies choose to build with us",
      lead: "Senior expertise, honest advice and a team that takes ownership of your outcome - not just the tasks on the board.",
    },
    reasons: {
      eyebrow: "What sets us apart",
      title: "Three reasons clients choose us",
      lead: "The rest is in the table below.",
      items: [
        {
          title: "Integration and backend depth",
          text: ".NET, SQL and production integrations with SAP, Salesforce, HubSpot and more. This is our daily work, not a side line.",
        },
        {
          title: "We know your industry",
          text: "Policies, brokers and claims; orders, pricing and stock; units, availability and buyer leads - we already know the processes and the systems behind them.",
        },
        {
          title: "You talk to the people doing the work",
          text: "No account managers in between. The senior engineers who scope your project are the ones who build it.",
        },
      ],
    },
    comparison: {
      eyebrow: "The difference",
      title: "What working with us looks like",
      lead: "The things that make or break software projects - and how we handle them.",
      us: "Working with us",
      them: "Typical outsourcing",
      rows: [
        [
          "Senior engineers and architects lead the work",
          "Juniors staffed after the sales pitch",
        ],
        [
          "Business analysts clarify requirements first",
          "Development starts from assumptions",
        ],
        [
          "Dedicated QA team on every project",
          "Testing left to the end - or to you",
        ],
        [
          "Technology chosen for your needs",
          "One stack or trend applied to everything",
        ],
        [
          "Working software shown every iteration",
          "A big reveal at the very end",
        ],
        ["Support and evolution after launch", "Handover and goodbye"],
      ],
    },
    commitments: {
      eyebrow: "Our commitments",
      title: "What you can always count on",
      items: [
        "A reply within one business day",
        "A realistic estimate once requirements are approved",
        "Direct access to the people building your solution",
        "Full ownership of your code and documentation",
        "Regular demos and transparent reporting",
        "Security and data privacy by design",
      ],
    },
  },
  about: {
    hero: {
      eyebrow: "About us",
      title: "Bringing clarity and straightforwardness to complex systems.",
      lead: "A senior team that untangles the systems behind insurance, distribution and real estate operations - and connects them so they work as one.",
    },
    story: {
      title: "Who we are",
      paragraphs: [
        `${n} is built around one idea: your systems are nodes, and the value is in the structure that connects them. We are a team of senior software engineers and architects with ${yearsExperience} years of experience building and integrating business-critical systems. Our roots are in .NET, SQL and enterprise integrations.`,
        `Over those years we have delivered ${projects}+ projects - most of them for insurance, distribution and e-\u2060commerce companies: connecting ERP, CRM, PIM and search systems, building broker, customer and B2B ordering portals, and modernizing legacy platforms the business could not afford to switch off.`,
        "We keep the team senior on purpose. There are no layers of account managers and no juniors learning on your project - the people you talk to are the people who write the code.",
      ],
    },
    facts: {
      eyebrow: "In numbers",
      title: "Experience you can check",
      items: [
        { value: `${yearsExperience}`, label: "years of experience in enterprise software" },
        { value: `${projects}+`, label: "projects delivered" },
        { value: "3", label: "industries we focus on: insurance, distribution and real estate" },
      ],
    },
    team: {
      eyebrow: "How we work",
      title: "Senior people who do the work",
      lead: "That is our biggest advantage - and it shapes how every project runs.",
      items: [
        {
          title: "Senior from day one",
          text: "Everyone on your project has years of production experience. Nobody learns on your budget.",
        },
        {
          title: "Hands-on architects",
          text: "Whoever designs your solution also helps build it - so the design holds up in practice.",
        },
        {
          title: "A direct line",
          text: "You talk directly to the engineers building your system, not to a project coordinator.",
        },
        {
          title: "No hand-offs",
          text: "Analysis, backend, integrations, testing and deployment stay with the same team, so nothing gets lost in between.",
        },
      ],
    },
  },
  faq: {
    hero: {
      eyebrow: "FAQ",
      title: "Frequently asked questions",
      lead: "Short answers to the questions clients ask us most. Can't find yours? Start a conversation with us.",
    },
    items: [
      {
        q: "What services does your company offer?",
        a: "We focus on three things: integrations (SAP, Infor, Salesforce, HubSpot, Zendesk, Algolia, Billtrust and more), custom .NET platforms, portals and APIs, and modernization of legacy systems and manual processes. We also offer fractional CTO and architecture reviews. Business analysis, quality assurance and DevOps are part of every project.",
      },
      {
        q: "Which technologies do you specialize in?",
        a: "Our core is .NET / ASP.NET Core with Microsoft SQL Server, RESTful APIs, Redis and Docker. On the front-end we work primarily with React, .NET MVC and JavaScript, and also with Next.js and Angular. We deploy to AWS, Azure and on-premise environments.",
      },
      {
        q: "Which industries do you work in?",
        a: "We focus on insurance, distribution and real estate. We know their processes, data and systems - policy admin, CRM and broker portals; ERP, B2B ordering and product data; 3D sales showrooms, unit availability and buyer leads - which lets us move faster and avoid costly mistakes.",
      },
      {
        q: "Do you use AI in every project?",
        a: "No. We are AI experts, but we never apply AI blindly. Your requirements and business needs come first, and we recommend AI only when it delivers clear, measurable value. Often a well-designed process or integration is the better answer.",
      },
      {
        q: "Can you integrate our ERP or CRM with other systems?",
        a: "Yes. We have delivered integrations with SAP ERP, Infor ERP, HubSpot CRM, Salesforce, Zendesk, Algolia, Elasticsearch, Billtrust, Catsy, Builder.io, Twilio and others - using secure REST APIs, webhooks and background processing.",
      },
      {
        q: "How do you handle sensitive data such as policyholder or customer records?",
        a: "Security is a core requirement, not an afterthought. Sensitive data is protected with encryption in transit and at rest, role-based access control, SSO and two-factor authentication, detailed audit logging, a hardened hosting setup and security testing before every release. Your compliance requirements shape the solution from the very first architecture decision.",
      },
      {
        q: "What does a typical project look like?",
        a: "Every project follows clear phases: kickoff, discovery, requirements gathering and approval, solution design and architecture, iterative development, quality assurance, launch and handover, followed by ongoing support and evolution. Nothing is built before you approve the requirements, and you see working software early through regular demos.",
      },
      {
        q: "What is a fractional CTO and when do I need one?",
        a: "A fractional CTO is an experienced technology leader who works with you part-time. It is ideal for companies that need senior guidance on strategy, architecture, vendor selection, hiring or roadmap planning without hiring a full-time executive.",
      },
      {
        q: "Can you modernize or migrate our legacy system?",
        a: "Yes. We regularly modernize legacy applications and migrate platforms to modern, cloud-ready architectures - step by step, with careful data migration and minimal disruption to your business.",
      },
      {
        q: "How do you price your work?",
        a: "Depending on the project we work with fixed-scope project pricing, time and materials, an hourly-based Statement of Work (SOW), or a monthly dedicated team. Once the requirements are gathered and approved, you receive a transparent estimate based on them. Typical budgets and rates are listed on our Pricing page.",
      },
      {
        q: "How do you arrive at an estimate?",
        a: "We start with a short discovery phase - usually one to two weeks - to look at your systems, data and processes. Then you get a written scope and a price per phase, including a 10-15% contingency for what nobody can know upfront. Nothing is built before you approve it.",
      },
      {
        q: "What costs come after launch?",
        a: "Hosting and third-party licenses, which you pay directly to the vendors, and optional support from us. Support plans start at 10 hours a month and cover monitoring, fixes and small improvements.",
      },
      {
        q: "Why do integration projects vary so much in price?",
        a: "Mostly because of the systems on both ends. A platform with a well-documented API can be connected in weeks; an old system with no API, inconsistent data and undocumented business rules takes longer. Discovery tells us which case you are in before you commit.",
      },
      {
        q: "Can we start small?",
        a: "Yes. Many clients start with a single integration or one phase of a modernization project, see the result in production and then decide on the next step.",
      },
      {
        q: "What are the most common hidden costs?",
        a: "Scope that grows without a decision, integrations whose details were unclear at the start, skipped testing and no plan for maintenance. We address each of them in the estimate instead of discovering them halfway through.",
      },
      {
        q: "Do you provide support after launch?",
        a: "Yes. We offer maintenance, monitoring, performance optimization and continuous feature development, with service levels tailored to how critical the system is for your business.",
      },
      {
        q: "Do you work with clients in the United States?",
        a: "Yes. We work with US clients in English and schedule calls and releases around US business hours.",
      },
      {
        q: "How do we start working together?",
        a: "Fill in the short form on our contact page. We reply within one business day to schedule an introductory call where we discuss your goals and the best way forward.",
      },
    ],
  },
  pricing: {
    hero: {
      eyebrow: "Pricing",
      title: "What does a project cost?",
      lead: "Every project is scoped around your systems, goals and timeline - but you should know the ballpark before the first call. These are the ranges our projects typically fall into.",
    },
    note: "All prices in USD, excluding tax. Licenses for third-party platforms (SAP, Salesforce, Algolia, Zendesk, cloud hosting) are paid directly to the vendor and are not included.",
    byService: {
      eyebrow: "By service",
      title: "Typical budgets by service",
      lead: "Estimated starting points. Your exact price follows from a short discovery phase.",
      items: [
        {
          id: "integrations",
          title: "Integrations",
          price: "from $15k",
          text: "One integration between two systems - for example ERP ↔ CRM or PIM ↔ store - including error handling, monitoring and documentation.",
        },
        {
          id: "platforms",
          title: "Platforms & APIs",
          price: "from $35k",
          text: "A customer, broker or B2B portal, an internal tool or an API layer, from first release to production.",
        },
        {
          id: "modernization",
          title: "Modernization",
          price: "from $35k",
          text: "Replacing or migrating a legacy system in phases. Each phase is priced and approved separately.",
        },
        {
          id: "advisory",
          title: "Technical Leadership",
          price: "$4k–$8k / month",
          text: "Fractional CTO or architecture review, usually one to two days a week. Also available on an hourly basis.",
        },
      ],
    },
    models: {
      eyebrow: "Engagement models",
      title: "Three ways to work with us",
      lead: "Pick the model that fits your project - many clients start with a fixed-scope project and move to a monthly team afterwards.",
      items: [
        {
          title: "Fixed-scope project",
          price: "Fixed price per phase",
          text: "Agreed scope, milestones and price. Best for a defined integration, portal or migration.",
          points: ["Short discovery before the estimate", "Payment by milestone", "Changes estimated before they are built"],
        },
        {
          title: "Dedicated team",
          price: "$7k–$12k / engineer / month",
          text: "Senior engineers who work on your systems full-time, month to month.",
          points: ["Scale up or down with one month's notice", "Same people for the long term", "Monthly reporting on hours and progress"],
        },
        {
          title: "Time & materials",
          price: "$50–$80 / hour",
          text: "Billed for the hours actually worked - for support, smaller changes and work that is hard to scope upfront.",
          points: ["Rate depends on seniority", "Detailed timesheets", "Support plans from 10 hours a month"],
        },
      ],
    },
    factors: {
      eyebrow: "What drives the price",
      title: "Five things that move the number",
      lead: "Two projects with the same goal can differ by a factor of two. These are the usual reasons.",
      items: [
        {
          title: "Scope and complexity",
          text: "A single one-way sync costs a fraction of a two-way integration with business rules, conflict handling and a portal on top.",
        },
        {
          title: "The systems you already have",
          text: "Modern platforms with good APIs (Salesforce, HubSpot, Algolia) are quicker to connect than legacy systems that only offer database access or file exports.",
        },
        {
          title: "Data quality and migration",
          text: "Duplicates, missing fields and years of inconsistent data have to be cleaned before they can flow between systems.",
        },
        {
          title: "Timeline",
          text: "A tight deadline means more engineers working in parallel, which adds coordination cost.",
        },
        {
          title: "Security and compliance",
          text: "Audit trails, fine-grained access control and extra documentation for regulated work - typically 10–20% on top.",
        },
      ],
    },
  },
  contact: {
    hero: {
      eyebrow: "Contact",
      title: "Start a conversation with us",
      lead: "Tell us a little about your project. We will get back to you within one business day.",
    },
    form: {
      name: "Full name",
      email: "Business email",
      company: "Company",
      interest: "I'm interested in",
      interestPlaceholder: "Select a topic",
      interestOptions: [
        "Integration (SAP, Salesforce, HubSpot, …)",
        "Custom platform, portal or API",
        "Legacy system modernization",
        "Process improvement or automation",
        "Fractional CTO / architecture review",
        "Something else",
      ],
      timeline: "Timeline",
      timelineOptions: [
        "As soon as possible",
        "Within 1–3 months",
        "In 3–6 months",
        "Just exploring",
      ],
      message: "Your message",
      messagePlaceholder: "What would you like to connect, build or improve?",
      consent: "I agree that my details will be used to answer my inquiry.",
      submit: "Send message",
      sending: "Sending…",
      submitHint: "Fill in all required fields (*), accept the consent and confirm you are not a robot.",
      recaptchaError: "The spam check could not load. Please disable any blocker for this page and reload it.",
      required: "This field is required.",
      invalidEmail: "Please enter a valid email address.",
      successTitle: "Thank you!",
      successText:
        "Your message has been sent. We will get back to you within one business day.",
      error: "Something went wrong. Please try again in a moment.",
      sendAnother: "Send another message",
    },
    aside: {
      title: "What happens next?",
      steps: [
        "We review your message and reply within one business day.",
        "We schedule a short introductory call to understand your goals.",
        "You receive a proposal with clear next steps.",
      ],
      responseLabel: "Response time",
      responseValue: "Within one business day",
    },
  },
  footer: {
    tagline: site.tagline,
    pages: "Company",
    services: "Services",
    industries: "Industries",
    contact: "Contact",
    rights: "All rights reserved.",
    legal: "Legal",
  },
  legal,
  notFound: {
    title: "Page not found",
    lead: "The page you are looking for does not exist or has been moved.",
    back: "Back to home",
  },
};
