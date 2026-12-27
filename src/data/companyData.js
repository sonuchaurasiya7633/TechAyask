export const TEAM_MEMBERS = [
  {
    name: 'Sonu Kumar',
    tag: 'Founder',
    role: 'Product Strategy & Vision',
    image: '/team/sonu-kumar.jpg',
    bio: 'Shapes product vision, engineering quality, and long-term client trust at techAyask.',
    skills: ['Strategy', 'Full-Stack', 'Client Trust'],
  },
  {
    name: 'Suraj Kumar',
    tag: 'Co-Founder',
    role: 'Operations & Management',
    image: '/team/suraj-kumar.jpg',
    bio: 'Leads operations, transparent pricing, and smooth on-time delivery across every project.',
    skills: ['Operations', 'Planning', 'Relations'],
  },
  {
    name: 'Udit Ranjan',
    tag: 'CEO',
    role: 'Executive & Lead Architect',
    image: '/team/udit-ranjan.jpg',
    bio: 'Directs full-stack architecture and builds fast, scalable, production-grade web systems.',
    skills: ['Architecture', 'MERN Stack', 'Cloud APIs'],
  },
  {
    name: 'Saloni Jaiswal',
    tag: 'UI/UX & Frontend',
    role: 'Design & React Engineering',
    image: '/team/saloni-jaiswal.jpg',
    bio: 'Designs clean, high-converting interfaces and responsive React experiences for every screen.',
    skills: ['UI/UX', 'React UI', 'Redesign'],
  },
  {
    name: 'Tripti Singh',
    tag: 'Backend & Client Lead',
    role: 'APIs & Client Relations',
    image: '/team/tripti-singh.jpg',
    bio: 'Engineers reliable APIs & databases while keeping client communication effortless.',
    skills: ['Node.js', 'Databases', 'Delivery'],
  },
];

export const SERVICES = [
  {
    id: 'web-platforms',
    slug: 'web-platforms',
    title: 'Business & E-Commerce Websites',
    shortDesc: 'Fast, mobile-friendly company websites, portfolios, and online stores built to convert visitors into inquiries.',
    description:
      'We design and develop responsive business websites, brand portfolios, and full e-commerce stores with payment integration, easy content management, and strong SEO fundamentals.',
    deliverables: [
      'Custom Business & Corporate Websites',
      'E-Commerce Storefronts with Razorpay / Stripe',
      'Portfolio & Service Showcase Websites',
      'Mobile-First Layout & On-Page SEO',
    ],
    idealFor: 'Local & national businesses, D2C brands, agencies, and professionals.',
    timeline: '2 – 5 Weeks',
    icon: 'Globe',
  },
  {
    id: 'custom-erp-crm',
    slug: 'custom-erp-crm',
    title: 'Custom Web Applications & CRM',
    shortDesc: 'Replace scattered spreadsheets with one clean dashboard for orders, billing, staff, and reporting.',
    description:
      'We build tailored web applications, admin panels, inventory trackers, and internal CRMs designed around how your team actually works — with role-based logins and clear reports.',
    deliverables: [
      'Role-Based Admin & Staff Dashboards',
      'Billing, Inventory & Order Management',
      'Automated Reports & Data Export',
      'Secure Cloud Database & APIs',
    ],
    idealFor: 'Growing businesses, distributors, clinics, institutes, and service teams.',
    timeline: '5 – 12 Weeks',
    icon: 'Layers',
  },
  {
    id: 'mobile-apps',
    slug: 'mobile-apps',
    title: 'Android & iOS Mobile Apps',
    shortDesc: 'Clean, responsive mobile apps for customers and field teams on both Android and iOS.',
    description:
      'We build cross-platform mobile apps with smooth onboarding, real-time notifications, payment checkout, and complete Play Store / App Store publishing assistance.',
    deliverables: [
      'Cross-Platform Android & iOS Apps',
      'Push Notifications & Real-Time Updates',
      'Secure Login, Payments & Order Tracking',
      'Play Store & App Store Launch Support',
    ],
    idealFor: 'Retail brands, booking platforms, healthcare clinics, and startups.',
    timeline: '6 – 12 Weeks',
    icon: 'Smartphone',
  },
  {
    id: 'ui-ux-design',
    slug: 'ui-ux-design',
    title: 'Website Redesign & UI/UX',
    shortDesc: 'Upgrade slow, outdated websites into modern, fast-loading designs that build immediate trust.',
    description:
      'We audit your current website, fix layout and speed issues, and deliver a clean redesign that looks sharp on every screen and makes it easy for customers to contact or buy from you.',
    deliverables: [
      'Full Visual Refresh & Layout Cleanup',
      'Clickable Figma Prototypes Before Coding',
      'Core Web Vitals & Speed Improvements',
      'Clearer Call-to-Actions & Lead Forms',
    ],
    idealFor: 'Established businesses whose current site looks outdated or loads slowly.',
    timeline: '2 – 4 Weeks',
    icon: 'Palette',
  },
  {
    id: 'cloud-devops',
    slug: 'cloud-devops',
    title: 'Website Maintenance & Cloud Hosting',
    shortDesc: 'Reliable hosting setup, regular backups, security updates, and ongoing technical support.',
    description:
      'Stay focused on your business while we handle server setup, SSL certificates, database backups, bug fixes, and regular content or feature updates.',
    deliverables: [
      'Managed Cloud Hosting & SSL Setup',
      'Scheduled Database & File Backups',
      'Security Patches & Performance Checks',
      'Dedicated Support for Updates & Fixes',
    ],
    idealFor: 'Businesses that want a dependable tech team on call after launch.',
    timeline: 'Monthly / Ongoing',
    icon: 'Cloud',
  },
  {
    id: 'ai-automation',
    slug: 'ai-automation',
    title: 'Workflow & AI Automation',
    shortDesc: 'Save team hours with automated WhatsApp/email alerts, smart lead routing, and AI support bots.',
    description:
      'We connect your website, CRM, and messaging tools to automate repetitive manual work — from instant inquiry responses and invoice generation to custom FAQ assistants.',
    deliverables: [
      'Automated Lead Capture & CRM Sync',
      'WhatsApp & Email Notification Workflows',
      'Custom AI FAQ & Support Assistants',
      'Document & Form Data Automation',
    ],
    idealFor: 'Sales teams, support desks, and operations teams handling daily inquiries.',
    timeline: '2 – 6 Weeks',
    icon: 'Cpu',
  },
];

export const INDUSTRIES = [
  {
    id: 'ecommerce',
    name: 'E-Commerce & Retail',
    headline: 'Online storefronts built for smooth browsing and fast checkout.',
    description:
      'Custom product catalogs, Razorpay/UPI checkout, order tracking, GST invoicing, and inventory management — built to load quickly on mobile networks.',
    outcomes: ['Fast mobile checkout flow', 'Live stock & order sync', 'Easy product management'],
  },
  {
    id: 'healthcare',
    name: 'Clinics & Healthcare',
    headline: 'Simple appointment booking and patient record management.',
    description:
      'Online doctor scheduling, automated appointment reminders, digital prescriptions, and branch-level staff dashboards that cut down front-desk paperwork.',
    outcomes: ['Online slot booking', 'WhatsApp/SMS reminders', 'Organized patient records'],
  },
  {
    id: 'education',
    name: 'Education & Coaching',
    headline: 'Admissions, student portals, and course management in one place.',
    description:
      'Web portals for coaching institutes, schools, and academies — covering student inquiries, fee tracking, study material sharing, and test schedules.',
    outcomes: ['Online admission forms', 'Fee & batch tracking', 'Student resource portal'],
  },
  {
    id: 'realestate',
    name: 'Real Estate & Builders',
    headline: 'Showcase properties clearly and capture serious buyer inquiries.',
    description:
      'Interactive property listings with floor plans, location maps, site-visit booking forms, and instant lead alerts for your sales team.',
    outcomes: ['Filterable property listings', 'Direct site-visit scheduling', 'Lead tracking dashboard'],
  },
  {
    id: 'finance',
    name: 'Finance & Consulting',
    headline: 'Credible corporate websites and secure client portals.',
    description:
      'Clean, authoritative web presence for CA firms, financial advisors, and B2B consultants — with document upload forms and appointment scheduling.',
    outcomes: ['High-trust brand design', 'Secure inquiry & doc forms', 'Fast, reliable hosting'],
  },
  {
    id: 'startups',
    name: 'Startups & SaaS',
    headline: 'Launch your first version cleanly without wasting months.',
    description:
      'We help founders go from idea to working web or mobile product with clean architecture, user authentication, subscriptions, and an admin panel ready to scale.',
    outcomes: ['100% source code ownership', 'Weekly progress demos', 'Clean, maintainable code'],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Requirement Discussion',
    duration: 'Day 1 – 3',
    desc: 'We understand your business goals, target customers, and required features, then share a clear written scope, timeline, and fixed cost.',
  },
  {
    step: '02',
    title: 'Design & Layout Approval',
    duration: 'Week 1 – 2',
    desc: 'You review clean visual designs for desktop and mobile before development starts, so every section matches your brand.',
  },
  {
    step: '03',
    title: 'Development & Weekly Demos',
    duration: 'Core Build',
    desc: 'We build the frontend, backend, and CMS in structured milestones and share live preview links every week for your feedback.',
  },
  {
    step: '04',
    title: 'Testing & Speed Checks',
    duration: 'Pre-Launch',
    desc: 'Every form, button, payment flow, and mobile screen is thoroughly tested for speed, responsiveness, and security.',
  },
  {
    step: '05',
    title: 'Launch & Ongoing Support',
    duration: 'Go-Live',
    desc: 'We deploy to your domain with SSL, hand over full admin access and source code, and remain available for ongoing maintenance.',
  },
];

export const FAQS = [
  {
    q: 'Do I get full ownership of the website and source code?',
    a: 'Yes, 100%. Once the project is completed, the domain, hosting access, database, and complete source code belong entirely to you with zero vendor lock-in.',
  },
  {
    q: 'Will I be able to update content, team members, or projects myself?',
    a: 'Yes. We build a private, easy-to-use Admin CMS so you can update text, upload new images, add portfolio items, and check client inquiries anytime without writing code.',
  },
  {
    q: 'How is the payment structured?',
    a: 'Payments are split into clear milestones — typically an initial kickoff advance, a design/development milestone, and the final payment only after you review and approve the live build.',
  },
  {
    q: 'Can you sign an NDA before we share our project details?',
    a: 'Yes. We respect client confidentiality and are happy to sign a mutual Non-Disclosure Agreement before discussing proprietary business workflows or ideas.',
  },
  {
    q: 'What support do you provide after the website goes live?',
    a: 'Every project includes 30 days of free post-launch support for bug fixes and minor adjustments. After that, you can opt for our affordable monthly maintenance plan or reach out whenever you need updates.',
  },
];

export const FALLBACK_BOOTSTRAP = {
  settings: {
    companyName: 'techAyask',
    tagline: 'Build • Innovate • Grow',
    contactEmail: 'suraj@techayask.com',
    contactPhone: '+91 98765 43210',
    headquarters: 'India — Serving Clients Worldwide',
    stats: {
      projectsDelivered: '100%',
      clientRetention: '24/7',
      uptimeSla: '< 4 hrs',
      avgResponseTime: 'NDA',
    },
  },
  teamMembers: TEAM_MEMBERS,
  services: SERVICES,
  caseStudies: [
    {
      slug: 'b2b-order-inventory-portal',
      title: 'B2B Order & Inventory Management Portal',
      client: 'Wholesale Distribution Business',
      industry: 'E-Commerce & Retail',
      category: 'Custom Web Application',
      summary:
        'Built a unified ordering, GST billing, and stock-tracking web portal to replace manual WhatsApp and spreadsheet order sheets.',
      challenge:
        'Orders came in through calls and spreadsheets, leading to billing delays and frequent stock mismatches across godowns.',
      solution:
        'Developed a clean role-based web application with live product stock, distributor login, automated invoice generation, and admin reporting.',
      metrics: [
        { label: 'Order Entry', value: '3x Faster' },
        { label: 'Billing Errors', value: 'Near Zero' },
        { label: 'Mobile Ready', value: '100%' },
      ],
      duration: '8 Weeks',
    },
    {
      slug: 'clinic-booking-management-suite',
      title: 'Clinic Appointment & Patient Record System',
      client: 'Multi-Specialty Clinic',
      industry: 'Healthcare',
      category: 'Web Application',
      summary:
        'Streamlined online appointment booking, doctor schedules, and digital patient history in one easy-to-use web dashboard.',
      challenge:
        'Front-desk staff spent hours handling phone bookings and manually searching paper files during busy OPD hours.',
      solution:
        'Created a mobile-friendly patient booking portal paired with a receptionist and doctor panel for instant queue and prescription management.',
      metrics: [
        { label: 'Desk Paperwork', value: '-60%' },
        { label: 'Booking Time', value: '< 1 min' },
        { label: 'Patient Access', value: '24/7' },
      ],
      duration: '6 Weeks',
    },
    {
      slug: 'd2c-ecommerce-storefront',
      title: 'Custom D2C E-Commerce Storefront & Admin CMS',
      client: 'Retail Brand',
      industry: 'E-Commerce & Retail',
      category: 'E-Commerce Website',
      summary:
        'Launched a fast, SEO-optimized online store with Razorpay UPI checkout, coupon management, and a simple product CMS.',
      challenge:
        'Their previous template website loaded slowly on mobile phones and required a developer for every small product or banner change.',
      solution:
        'Rebuilt the storefront with clean mobile-first UI, compressed media via Cloudinary, instant checkout, and a self-service admin panel.',
      metrics: [
        { label: 'Page Speed', value: 'Under 1.5s' },
        { label: 'Self-Managed', value: '100% CMS' },
        { label: 'Checkout Flow', value: '3 Steps' },
      ],
      duration: '4 Weeks',
    },
  ],
  testimonials: [
    {
      name: 'Rakesh Verma',
      role: 'Managing Director',
      company: 'Verma Traders & Distributors',
      location: 'Patna, India',
      quote:
        'The team understood our billing and stock workflow properly before writing any code. Our staff picked up the new portal in two days and order mistakes dropped immediately.',
      rating: 5,
      projectType: 'Custom Web Application',
    },
    {
      name: 'Dr. Neha Sinha',
      role: 'Founder',
      company: 'CarePoint Clinic',
      location: 'Noida, India',
      quote:
        'Clean design, on-time delivery, and very responsive support whenever we needed small adjustments. Patients find the online booking super simple on their phones.',
      rating: 5,
      projectType: 'Clinic Web Portal',
    },
    {
      name: 'Amitesh Agrawal',
      role: 'Co-Founder',
      company: 'UrbanCraft Furnishings',
      location: 'Jaipur, India',
      quote:
        'Our old website was slow and hard to edit. techAyask redesigned it cleanly and gave us a CMS where we can add new products and photos ourselves in minutes.',
      rating: 5,
      projectType: 'E-Commerce & Redesign',
    },
    {
      name: 'Pooja Kulkarni',
      role: 'Operations Head',
      company: 'BrightPath Academy',
      location: 'Pune, India',
      quote:
        'Transparent pricing and clear weekly updates made the entire process stress-free. Everything we agreed on during the kickoff call was delivered neatly.',
      rating: 5,
      projectType: 'Business Website & CMS',
    },
  ],
};
