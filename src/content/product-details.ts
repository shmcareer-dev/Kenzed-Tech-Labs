import type { ProductFeature } from "./products";

export type ProductScreenshot = {
  src: string;
  title: string;
  caption: string;
  orientation?: "portrait";
};

type ProductDetails = {
  audience: string;
  overview: string;
  workflows: ProductFeature[];
  screenshots: ProductScreenshot[];
  resources?: { label: string; href: string }[];
};

function screenshot(slug: string, file: string, title: string, caption: string): ProductScreenshot {
  return { src: `/products/${slug}/${file}.webp`, title, caption };
}

export const productDetails: Record<string, ProductDetails> = {
  chintan: {
    audience: "Individuals and teams organising ideas, projects and everyday work.",
    overview: "Start with a page for a meeting, idea or plan. Give recurring information its own database, use tasks to keep track of work and see time-sensitive plans in your calendar. Keep personal and shared work in separate spaces with different access.",
    workflows: [
      { name: "Capture and organise an idea", detail: "Create a page, use a checklist to sketch the next steps and link related notes. Nest pages under a project and favourite the ones you return to often." },
      { name: "Turn a list into a database", detail: "Add fields for status, owner notes and dates, then organise records in a table, board or list. Use relations and rollups to connect lists and summarise their records." },
      { name: "Plan the week with your team", detail: "Group tasks by project, set priorities and due dates, then add recurring events to your calendar. Invite teammates into the shared workspace as editors or viewers." },
    ],
    screenshots: [
      screenshot("chintan", "desktop", "Desktop workspace", "A sample workspace home with navigation, recent pages and the day’s overview."),
      { ...screenshot("chintan", "mobile", "Mobile workspace", "A sample Chintan workspace at phone size, with navigation adapted for touch."), orientation: "portrait" },
      screenshot("chintan", "feature-tour", "Public feature tour", "Chintan’s public website introduces the four main areas of the workspace."),
    ],
  },
  "kenzed-lms": {
    audience: "Colleges, training providers, teachers and learners.",
    overview: "Set up a classroom for full academic programmes or shorter skill courses. Students move between lessons, live classes and practice. Teachers see where a batch needs support, and administrators review course material, results and certificates.",
    workflows: [
      { name: "Prepare a course for release", detail: "Organise academic content by semester, subject and chapter. Add video, notes, quizzes and supporting material, then submit drafts for administrator review." },
      { name: "Teach and follow up with a batch", detail: "Run a live session with attendance and whiteboard tools. Share the recording, review learner progress and follow up with students who have fallen behind." },
      { name: "Assess and certify learning", detail: "Students meet the study-hour and quiz requirements to unlock an exam. A teacher grades the work, an administrator approves the result, and the issued certificate receives a public verification serial." },
    ],
    screenshots: [
      screenshot("kenzed-lms", "student-dashboard", "Student dashboard", "The sample learner workspace brings coursework, study progress and next actions together."),
      screenshot("kenzed-lms", "teaching-studio", "Teaching studio", "The teacher workspace shows the work awaiting attention across classes and batches."),
      screenshot("kenzed-lms", "course-catalog", "Course catalogue", "Students can browse programmes and see course access and progress at a glance."),
      screenshot("kenzed-lms", "class-analytics", "Class analytics", "Teachers can review engagement, attendance and results using a demonstration batch."),
    ],
    resources: [
      { label: "Browse courses", href: "https://lms.shmedu.in/catalog" },
      { label: "Verify a certificate", href: "https://lms.shmedu.in/verify" },
    ],
  },
  "kenzed-erp": {
    audience: "College administrators, campus leaders, faculty, finance teams and students.",
    overview: "Run admissions, academics and finance in one system across one or more campuses. Configure branch-specific programmes, batches and fee structures, and give each role access to the records and actions it needs.",
    workflows: [
      { name: "Open a new intake", detail: "Set the dates for programme-specific forms and link to the current session from the college website. Review submitted applications and maintain admissions and student records centrally." },
      { name: "Plan classes and collect fees", detail: "Build batch schedules and clinical rotations, record period attendance, and collect fees against each student’s record. Review due, partial and paid balances and issue receipts." },
      { name: "Coordinate campus and office work", detail: "Give each campus its own staff, permissions and operating records. Use notices, document templates, inventory and finance tools to coordinate the everyday work of the college." },
    ],
    screenshots: [
      screenshot("kenzed-erp", "dashboard", "Institute dashboard", "A sample institute workspace with student, faculty, staff and subject totals."),
      screenshot("kenzed-erp", "admissions", "Admission forms", "Sample programme forms and the link a college can publish on its website."),
      screenshot("kenzed-erp", "fees", "Fee collection", "Sample balances and collection totals, with access to the student’s fee record."),
      screenshot("kenzed-erp", "timetable", "Academic timetable", "Master schedules and a sample clinical rotation for teaching and placements."),
    ],
    resources: [{ label: "Book an ERP demo", href: "https://erp.kenzed.in/#demo" }],
  },
  "kenzed-crm": {
    audience: "Admissions counsellors, callers, supervisors and intake teams.",
    overview: "Manage the conversation from first enquiry to enrolment. Staff get a prioritised queue, clear next actions and a record of previous conversations. Supervisors can review throughput and follow-up across sources and teams.",
    workflows: [
      { name: "Capture and route an enquiry", detail: "Enter the enquiry or receive it from a connected source. Check for duplicate records, assign it to an available caller and review any queued welcome message." },
      { name: "Call, record and follow up", detail: "Open the caller worklist, review the enquiry’s history and record the call result. Schedule the next follow-up and keep subsequent messages on the same record." },
      { name: "Track admission and enrolment", detail: "Move the lead through the pipeline as the applicant progresses. Review caller activity, lead sources and conversion across the team." },
    ],
    screenshots: [
      screenshot("kenzed-crm", "dashboard", "Admissions dashboard", "The staff workspace summarises activity, enquiries and follow-up priorities using sample records."),
      screenshot("kenzed-crm", "leads", "Lead worklist", "The enquiries workspace shows lead stages, worklist filters and actions using sample records."),
      screenshot("kenzed-crm", "followups", "Enquiry history and follow-up", "A sample enquiry is open beside the worklist, with conversation history and actions for the next follow-up."),
    ],
  },
  careerking: {
    audience: "Job seekers, hiring teams and learners in hospitality, healthcare and frontline roles.",
    overview: "CareerKing has two entry points. The jobs portal helps candidates find and prepare for roles and gives employers a place to recruit. The academic portal uses Kenzed LMS to offer programmes and skill training.",
    workflows: [
      { name: "Find the right opening", detail: "Browse verified listings by location and experience, with a focus on hotels, hospitality and healthcare. Register to track applications, interviews and offers." },
      { name: "Prepare for applications", detail: "Use the CV builder and interview preparation tools before applying. Explore the academic portal for practical training and interactive modules." },
      { name: "Recruit for an open role", detail: "Register an employer account, post a vacancy and review candidate profiles. Use the placement channel to follow the process from application to offer." },
    ],
    screenshots: [
      screenshot("careerking", "jobs", "Jobs and placement portal", "The public recruitment homepage with location and experience search."),
      screenshot("careerking", "employers", "Employer registration", "The entry point for hiring teams creating an employer account."),
      screenshot("careerking", "academic", "Academic learning pathways", "The Kenzed LMS experience at CareerKing’s academic address introduces programmes, skill courses and live classes."),
    ],
    resources: [
      { label: "Open the jobs portal", href: "https://jobs.careerking.in/" },
      { label: "Open the academic portal", href: "https://academic.careerking.in/" },
    ],
  },
  anidgp: {
    audience: "Prospective nursing students, families and the institute’s admissions team.",
    overview: "The website gives applicants a clear route through the GNM programme, entrance requirements and online admissions. It also gives current students access to campus information, forms and learning resources.",
    workflows: [
      { name: "Check the programme and entry rules", detail: "Review GNM duration, clinical training and internship information. Find eligibility and counselling guidance before preparing an application." },
      { name: "Ask a question and apply", detail: "Read the admissions guide, check available downloads and start the online form. Use voice, chat or WhatsApp for questions about the process." },
      { name: "Explore campus and student resources", detail: "Browse facilities and placement information and use Student Zone for forms and learning links. Authorised editors can keep text and photo content up to date." },
    ],
    screenshots: [
      screenshot("anidgp", "course", "GNM programme and eligibility", "The public course page explains the programme, entry requirements and training."),
      screenshot("anidgp", "admissions", "Online admissions guide", "Applicants can follow the application process and find relevant forms and support."),
      screenshot("anidgp", "campus", "Campus facilities", "Visitors can learn about the spaces, equipment and facilities used during nursing training."),
    ],
    resources: [
      { label: "View the GNM programme", href: "https://anidgp.in/courses" },
      { label: "Open admissions", href: "https://anidgp.in/admissions" },
    ],
  },
  shmedu: {
    audience: "Prospective hospitality and hospital-management students, families and current students.",
    overview: "The School of Hospitality & Management website helps applicants compare programmes, understand training routes and contact admissions. It gives visitors access to campus material, practical training information and student resources.",
    workflows: [
      { name: "Compare programmes", detail: "Review hospitality and hospital-management degrees, postgraduate programmes and diplomas. Open individual course pages for the curriculum, practical training and career routes." },
      { name: "Get help with admissions", detail: "Check fees, download the brochure and start an application. Use the voice assistant or WhatsApp to ask about entry requirements and the admissions process." },
      { name: "Explore support and training options", detail: "Look through campus facilities and the gallery, learn about SEVA and use the Student Zone to reach learning and student resources." },
    ],
    screenshots: [
      screenshot("shmedu", "courses", "Programme catalogue", "The public catalogue introduces the school’s hospitality and management study options."),
      screenshot("shmedu", "admissions", "Admissions information", "The admissions page gives applicants entry points for programme enquiries and applications."),
      screenshot("shmedu", "seva", "SEVA programme", "The public SEVA page explains the hotel-based learning and support pathway."),
    ],
    resources: [
      { label: "Browse programmes", href: "https://shmedu.in/courses" },
      { label: "Open admissions", href: "https://shmedu.in/admissions" },
    ],
  },
};
