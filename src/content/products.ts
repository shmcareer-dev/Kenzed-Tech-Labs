export type ProductFeature = {
  name: string;
  detail: string;
};

export type Product = {
  slug: string;
  name: string;
  shortName?: string;
  kind: "Platform" | "Live build";
  category: string;
  tagline: string;
  summary: string;
  liveUrl: string;
  displayUrl: string;
  visitLabel?: string;
  shot: string;
  shotAlt: string;
  features: ProductFeature[];
};

export const products: Product[] = [
  {
    slug: "chintan",
    name: "Chintan",
    kind: "Platform",
    category: "Personal and team workspace",
    tagline: "One place for notes, tasks and plans.",
    summary:
      "Write and organise ideas, track projects and plan your day in one web workspace. Keep a space for yourself or invite others with editing or viewing access.",
    liveUrl: "https://chintan.kenzed.in",
    displayUrl: "chintan.kenzed.in",
    visitLabel: "Explore Chintan",
    shot: "/products/chintan.webp",
    shotAlt: "Chintan homepage with a preview of its notes, tasks and workspace navigation",
    features: [
      { name: "Pages and notes", detail: "Create nested pages from templates, mark favourites, and move, duplicate, archive or restore your notes." },
      { name: "Flexible databases", detail: "Organise records in tables, lists or boards. Add fields for text, numbers, dates, links, checkboxes and selections, then search, sort, filter or export to CSV." },
      { name: "Tasks and projects", detail: "Use board, list or table views to track work by project, status, priority, tags and due dates. Export task lists to CSV." },
      { name: "Rich text editor", detail: "Use slash commands to add headings, checklists, callouts, tables, code, images, links and references to other pages." },
      { name: "Relations, formulas and rollups", detail: "Link records across databases, calculate values from numeric and checkbox fields, and summarise related records with counts, totals or averages." },
      { name: "Calendar and recurring events", detail: "Switch between day, week, month and agenda views, link events to pages, repeat events daily or weekly, and import or export calendar files." },
      { name: "Shared workspaces", detail: "Create separate workspaces and invite others as editors or viewers. Workspace owners manage access, and version checks help protect newer saves from being overwritten." },
      { name: "Search, appearance and backups", detail: "Find pages, tasks and events in the current workspace, personalise its appearance, and import or export workspace data as JSON." },
    ],
  },
  {
    slug: "kenzed-lms",
    name: "Kenzed LMS",
    kind: "Platform",
    category: "Learning management",
    tagline: "Teach, track progress and issue credentials.",
    summary:
      "Run academic programmes, skill courses and live classes in a mobile-friendly LMS. Track learning through study time and assessments, then issue certificates people can verify online.",
    liveUrl: "https://lms.shmedu.in",
    displayUrl: "lms.shmedu.in",
    shot: "/products/kenzed-lms.jpg",
    shotAlt: "Kenzed LMS homepage with Savvy the owl, course discovery and classroom links",
    features: [
      { name: "Courses and enrolment", detail: "Run multi-semester programmes and self-paced skill courses with video, PDFs, rich notes and core or supplementary materials. Manage what each learner can access." },
      { name: "Live classes and recordings", detail: "Teach in the browser with chat, a shared whiteboard, attendance and a privacy screen. Students can revisit recorded sessions from the class library." },
      { name: "Verifiable certificates", detail: "A teacher signs and an administrator issues the certificate. Each issued credential has a unique serial number for public verification." },
      { name: "Progress and assessments", detail: "Track study time and chapter quiz results. Required hours and quiz passes unlock exams, then teacher grading and administrator approval release results." },
      { name: "Student and teacher dashboards", detail: "Students see their next lesson and milestones, while teachers manage batches, schedules, grading, announcements and learners who may need support." },
      { name: "Course authoring and review", detail: "Teachers build courses and submit draft material. Administrators approve what gets published and can manage course access and staff permissions." },
      { name: "Multilingual notes and audio", detail: "Students can read or listen to supported course notes in English, Bengali and Hindi." },
      { name: "Savvy tutor and discussions", detail: "Students can discuss lessons or ask Savvy to find, read, explain or quiz them on available chapter content. Teachers can query authorised batch records and review proposed changes before confirming them." },
      { name: "Practice simulations", detail: "Let students practise workflows in front office, housekeeping, point of sale, materials management, hospitality HR and hospital operations through interactive modules." },
      { name: "Mobile access and notifications", detail: "Install the LMS from a supported browser and receive notifications for classes, results and announcements." },
      { name: "Payments and sign-in options", detail: "Manage course purchases, coupons and refunds with a configured payment provider. Institutions can also configure supported single sign-on providers." },
    ],
  },
  {
    slug: "kenzed-erp",
    name: "Kenzed ERP",
    kind: "Platform",
    category: "College and campus operations",
    tagline: "Run admissions, fees and academics across campuses.",
    summary:
      "Manage day-to-day college operations in one system. Each campus can organise its programmes, records and teams with permissions that fit the people using them.",
    liveUrl: "https://erp.kenzed.in",
    displayUrl: "erp.kenzed.in",
    shot: "/products/kenzed-erp.jpg",
    shotAlt: "Kenzed ERP homepage with a sample institute dashboard",
    features: [
      { name: "Admissions and intake", detail: "Build programme-specific admission forms with opening and closing dates. Keep one website link that opens the current session’s form." },
      { name: "Fees and receipts", detail: "Set fee structures and waivers, see paid, partial and outstanding balances, and review invoices and receipts from student records." },
      { name: "Multi-campus access", detail: "Organise programmes, batches, fees and teams by campus. Control which records staff can see and which actions they can take by role and branch." },
      { name: "Academic timetables", detail: "Set up academic sessions, subjects and batches, and plan classes with master timetables and clinical rotations. Faculty can manage assignments and course materials." },
      { name: "Student records and portal", detail: "Review enrolments, maintain student records and produce ID cards. Students can check timetables, attendance, fee dues, receipts, exams and notices." },
      { name: "Attendance, notices and events", detail: "Record period attendance and review it by class or student. Share notices, exam dates, reminders and events with the relevant audience." },
      { name: "Letters and document requests", detail: "Create letters from templates with college letterhead, and manage requests for student documents." },
      { name: "Inventory and suppliers", detail: "Track departmental stock, suppliers, issues and returns for labs, libraries and other campus facilities." },
      { name: "Finance and accounts", detail: "Record collections, income, expenses, vouchers, petty cash and vendors. Review account statements and financial reports." },
      { name: "HR and payroll", detail: "Maintain employee records, departments and shifts. Manage staff attendance, leave, salary records and payslips." },
      { name: "Clinical administration", detail: "Organise clinical areas and keep track of documents approaching expiry alongside the clinical rotation timetable." },
    ],
  },
  {
    slug: "kenzed-crm",
    name: "Kenzed CRM",
    kind: "Platform",
    category: "Admissions and lead management",
    tagline: "Follow every enquiry through to enrolment.",
    summary:
      "Give admissions teams one workspace to capture enquiries, record calls, schedule follow-ups and track where each prospective student stands.",
    liveUrl: "https://crm.kenzed.in",
    displayUrl: "crm.kenzed.in",
    visitLabel: "Open staff sign-in",
    shot: "/products/kenzed-crm.jpg",
    shotAlt: "Kenzed Admissions CRM homepage with its welcome panel and staff sign-in",
    features: [
      { name: "Enquiry capture", detail: "Add leads manually or bring them in from connected website forms, WhatsApp, Google Ads and Meta lead forms. Duplicate checks help keep one record per enquiry." },
      { name: "Caller worklists", detail: "Review prioritised and overdue enquiries, log call outcomes and schedule callbacks. Assignment can take staff availability, capacity and territory into account." },
      { name: "Admissions pipeline", detail: "Track enquiries from first contact through follow-up, admission and enrolment, with stage views for desktop and mobile." },
      { name: "Welcome messages", detail: "Queue eligible welcome emails and approved WhatsApp templates through connected providers, then review delivery, failure or skip status." },
      { name: "Inbox and follow-ups", detail: "Review conversation history and read receipts, assign follow-up tasks and schedule recurring messages where the provider supports them." },
      { name: "Contacts, courses and staff access", detail: "Manage contact histories, institutes, course catalogues and intake sources. Give each caller access to the enquiries they handle." },
      { name: "Personalised mailings", detail: "Import recipients, preview personalised letters and queue mailings. Track replies when a Gmail mailbox is connected." },
      { name: "Reports and operations", detail: "Review caller activity, admissions conversion and campaign results. Check failed intake, assignment settings and audit history." },
    ],
  },
  {
    slug: "careerking",
    name: "CareerKing",
    kind: "Platform",
    category: "Recruitment and training",
    tagline: "Find jobs and build the skills to get hired.",
    summary:
      "CareerKing connects candidates and employers in hotels, hospitality, healthcare and frontline roles. It pairs a recruitment portal with a separate academic hub for industry training.",
    liveUrl: "https://careerking.in",
    displayUrl: "careerking.in",
    shot: "/products/careerking.jpg",
    shotAlt: "CareerKing homepage with entry points for jobs and academic training",
    features: [
      { name: "Verified job listings", detail: "Search roles across hotels, hospitality, healthcare and related industries by location and experience level." },
      { name: "CV and interview preparation", detail: "Build an AI-assisted CV and practise with mock interviews before applying." },
      { name: "Industry training", detail: "Open the academic hub for job-oriented training and interactive modules." },
      { name: "Placement tracking", detail: "Sign in to follow applications, interviews and offers in one place, with a channel manager supporting the placement process." },
      { name: "Employer workspace", detail: "Employers can register, post vacancies and search candidate profiles through their own portal." },
    ],
  },
  {
    slug: "anidgp",
    name: "Annapurna Nursing Institute",
    shortName: "Annapurna Nursing",
    kind: "Live build",
    category: "Nursing college website",
    tagline: "Guide prospective nursing students from eligibility to application.",
    summary:
      "A mobile-first website for a GNM nursing institute in Durgapur. Applicants can check entry requirements, explore the campus, apply online and get help by voice or chat.",
    liveUrl: "https://anidgp.in",
    displayUrl: "anidgp.in",
    shot: "/products/anidgp.jpg",
    shotAlt: "Annapurna Nursing Institute homepage with GNM admissions and a campus preview",
    features: [
      { name: "Programme and eligibility guide", detail: "Explain the GNM course, clinical placements, eligibility, entrance examination and counselling process." },
      { name: "Online admissions", detail: "Let students apply from a phone, download the prospectus and forms, and find scholarship information or open a WhatsApp enquiry." },
      { name: "Voice and chat assistant", detail: "Help applicants ask about the programme, eligibility, fees and admissions by speaking or typing." },
      { name: "Campus and student resources", detail: "Show campus facilities, placements, videos and a photo gallery, with links to forms and the student learning portal." },
      { name: "Content management", detail: "Give authorised staff visual editing for text and photos, catalogue updates and editorial controls for content and SEO." },
      { name: "Admissions CRM hand-off", detail: "Pass website enquiries to admissions staff so they can follow up in the CRM." },
    ],
  },
  {
    slug: "shmedu",
    name: "School of Hospitality & Management",
    shortName: "SHM Durgapur",
    kind: "Live build",
    category: "Hospitality college website",
    tagline: "Help students explore programmes and take the next step.",
    summary:
      "The admissions and information website for SHM Durgapur. It brings course discovery, online applications, a campus tour and student support together.",
    liveUrl: "https://shmedu.in",
    displayUrl: "shmedu.in",
    shot: "/products/shmedu.jpg",
    shotAlt: "School of Hospitality & Management homepage with programmes and admissions links",
    features: [
      { name: "Programme catalogue", detail: "Browse degree, postgraduate and diploma options in hospitality and hospital management, with individual course pages and career pathways." },
      { name: "Admissions and enquiries", detail: "Start an online application, check fees, download the brochure and contact the admissions team through WhatsApp." },
      { name: "Voice assistant", detail: "Use the on-page Talk to Us control to ask about programmes, eligibility and admissions." },
      { name: "Campus tour and gallery", detail: "Watch the campus tour, browse campus facilities and photos, and learn about practical training and industry exposure." },
      { name: "Student support and login", detail: "Find the student zone, account access and the SEVA programme for learning and career support." },
      { name: "News and career resources", detail: "Read articles about college life, work placements and industry training." },
    ],
  },
];

export function productBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function productPath(slug: string) {
  return `/product-studio/${slug}/`;
}
