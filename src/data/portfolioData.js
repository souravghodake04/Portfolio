export const profile = {
  name: "Sourav Ghodake",
  firstName: "Sourav",
  lastName: "Ghodake",
  status: "Open to Java & Full-Stack Roles",
  roles: [
    "Java Developer",
    "Full-Stack Web Developer",
    "Android App Developer",
    "MCA Student & Problem Solver",
  ],
  heroBio:
    "Building clean, reliable software — from Java & SQL backends to modern React web platforms and Android apps.",
  location: "Sangli, Maharashtra",
  email: "souravghodake04@gmail.com",
  phone: "+91-9370476453",
  resumePath: "/resume/Resume.pdf",
  photoPath: "/img/My_Photo.jpg",
  github: "https://github.com/souravghodake04",
  linkedin: "https://www.linkedin.com/in/sourav-ghodake",
  leetcode: "https://leetcode.com/u/Pbs4RIhJ1b/",
  hackerrank: "https://www.hackerrank.com/profile/souravghodake04",
};

export const stats = [
  { value: "5+", label: "Production & Academic Projects" },
  { value: "86.60%", label: "BCA Aggregate Score" },
  { value: "MCA", label: "Currently Pursuing (2026–2028)" },
  { value: "Intern", label: "Web Development @ Infoyashonand" },
];

export const engineeringHighlights = [
  {
    icon: "layers",
    title: "End-to-End Delivery",
    description:
      "From database design and Java/Firebase logic to responsive, user-friendly interfaces.",
  },
  {
    icon: "sparkles",
    title: "Practical Solutions",
    description:
      "Offline-first billing, UPI QR invoicing, Marathi localization, and role-based access.",
  },
  {
    icon: "shield",
    title: "Clean Engineering",
    description:
      "Structured MVC code, reusable React components, and optimized release builds.",
  },
];

export const skillGroups = [
  {
    title: "Languages",
    icon: "code",
    items: ["Java", "JavaScript", "Kotlin", "HTML5", "CSS3", "TypeScript"],
  },
  {
    title: "Backend & Mobile",
    icon: "server",
    items: ["Servlets", "JSP", "JDBC", "Maven", "Jetpack Compose", "Apache Tomcat"],
  },
  {
    title: "Frontend & UI",
    icon: "layers",
    items: ["ReactJS", "Bootstrap", "Tailwind CSS", "Material 3", "Responsive Design", "UI/UX Principles"],
  },
  {
    title: "Databases",
    icon: "database",
    items: ["SQL", "PL/SQL", "MySQL", "SQLite", "Firebase Firestore"],
  },
  {
    title: "Tools & Platforms",
    icon: "wrench",
    items: ["Git", "GitHub", "IntelliJ IDEA", "Eclipse", "VS Code", "Figma", "AWS (Fundamentals)"],
  },
  {
    title: "Core CS & Strengths",
    icon: "cpu",
    items: ["OOP", "DSA", "Collections", "Exception Handling", "Multithreading", "Networking (CCNA)", "Problem-Solving"],
  },
];

export const experience = [
  {
    badge: "CURRENT ROLE",
    role: "Web Development Intern",
    company: "Infoyashonand Technology Pvt. Ltd., Sangli",
    period: "Sep 2026 – Present",
    description:
      "Contributing to real-world web application development with a focus on responsive UI and clean, maintainable code.",
    points: [
      "Building responsive, user-friendly frontend interfaces for client web applications.",
      "Collaborating with the development team to deliver and test production features.",
    ],
  },
];

export const projects = [
  {
    id: "garagebill",
    category: "android",
    badge: "Android App",
    bannerClass: "banner-android",
    icon: "smartphone",
    title: "GarageBill — Billing & Invoicing App",
    summary:
      "Offline-first Android billing app that lets garages generate UPI-ready A4 invoices and share them on WhatsApp in seconds.",
    highlights: [
      { lead: "Instant UPI Invoices:", text: "Custom A4 PDFs (PdfDocument) with embedded ZXing UPI QR codes for fast payments." },
      { lead: "One-Tap WhatsApp Share:", text: "HD image rendering via PdfRenderer & FileProvider for seamless customer sharing." },
      { lead: "Bilingual & Reliable:", text: "Earnings dashboard, Marathi/English toggle, SQLite backup & R8 optimization." },
    ],
    tech: ["Kotlin", "Jetpack Compose", "Material 3", "SQLite", "ZXing"],
    githubUrl: "https://github.com/souravghodake04/GarageBill",
  },
  {
    id: "patsanstha",
    category: "web",
    badge: "Web Application",
    images: ["/img/patsanstha-dashboard.png", "/img/patsanstha-login.png"],
    title: "Patsanstha Deduction Management System",
    summary:
      "Marathi-language cloud web app that automates monthly credit society salary deductions for teachers across Kendras.",
    highlights: [
      { lead: "Zero-Error Tally Sheet:", text: "Live auto-totals, Kendra/society/month summaries, and teacher record management." },
      { lead: "Fast Data Workflows:", text: "Column-mapped Excel/CSV imports and ready-to-print Excel & PDF reports." },
      { lead: "Cloud & Role Security:", text: "Firebase Firestore sync with local fallback and Admin/User permissions." },
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Firebase"],
    liveUrl: "https://shahuwadi-credit-union.vercel.app",
    githubUrl: "https://github.com/souravghodake04/Shahuwadi-credit-union",
  },
  {
    id: "quiz-app",
    category: "web",
    badge: "Interactive Web",
    bannerClass: "banner-quiz",
    icon: "zap",
    title: "Interactive Quiz Application",
    summary:
      "Responsive quiz platform featuring dynamic JSON question loading, category & difficulty filtering, and real-time performance analytics.",
    highlights: [
      { lead: "Dynamic Quiz Engine:", text: "Countdown timer, progress bar, prev/next navigation, and instant feedback." },
      { lead: "Persistent Leaderboard:", text: "Local Storage tracking personal best scores across attempts." },
      { lead: "Analytics & Certificate:", text: "Performance dashboard, answer review, dark mode, and printable certificate." },
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "JSON", "Local Storage", "Vercel"],
    liveUrl: "https://quiz-app-indol-kappa-83.vercel.app/",
    githubUrl: "https://github.com/souravghodake04/Quiz-App/tree/main/Java%20Quiz%20App",
  },
  {
    id: "enotes",
    category: "java",
    image: "/img/ENotes.png",
    title: "ENotes — Cloud Notes Manager",
    summary:
      "Full-stack Java notes management web application with secure user authentication, full CRUD workflows, and clean responsive design.",
    highlights: [
      { lead: "Java MVC Architecture:", text: "Powered by JSP, Servlets, and JDBC connected to MySQL." },
      { lead: "Secure Auth & CRUD:", text: "Session-based login/registration and organized personal note management." },
    ],
    tech: ["Java", "JSP", "Servlet", "JDBC", "MySQL"],
    githubUrl: "https://github.com/souravghodake04/ENotes_By_Jsp",
  },
  {
    id: "employee-management",
    category: "java",
    image: "/img/Student_Management.png",
    title: "Employee Management System",
    summary:
      "Database-driven Java enterprise CRUD application for managing employee records efficiently with clean server-side validation.",
    highlights: [
      { lead: "Real-Time CRUD:", text: "Add, update, search, and delete employee records with validation." },
      { lead: "Enterprise Java Stack:", text: "Built using Java Servlets, JDBC prepared statements, and MySQL." },
    ],
    tech: ["Java", "Servlet", "JDBC", "MySQL"],
    githubUrl: "https://github.com/souravghodake04/EmployeeManagement-System-using-Servlet",
  },
];

export const education = [
  {
    period: "July 2026 – June 2028 (Present)",
    badge: "Postgraduate",
    badgeType: "default",
    degree: "Master of Computer Application (MCA)",
    institution: "Dr. J. J. Magdum College of Engineering, Jaysingpur",
  },
  {
    period: "July 2022 – June 2025",
    badge: "Score: 86.60%",
    badgeType: "score",
    degree: "Bachelor of Computer Application (BCA)",
    institution: "Institute of Management & Rural Development Administration, Sangli",
  },
];

export const certification = {
  label: "TRAINING & CERTIFICATION",
  title: "Java Full Stack Development Training",
  organization: "Giri's Tech Hub Pvt. Ltd., Pune",
  completed: "Completed June 2025",
  description:
    "Intensive hands-on training covering Core Java, OOP, JDBC, Servlets, JSP, SQL, and full-stack web application architecture.",
};
