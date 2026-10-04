// ============================================================
// PORTFOLIO CONTENT — EDIT THIS FILE TO PERSONALIZE YOUR SITE
// This is the ONLY file most people need to touch.
// ============================================================

export const personalInfo = {
  name: "Swathi Odela",
  roles: ["Aspiring Data Scientist", "Full-Stack Developer"],
  tagline:
    "B.Tech student in Computer Science & Data Science, turning raw data into decisions and ideas into working products.",
  location: "Vaagdevi Engineering College, India",

  // 🖼️ ADD YOUR PROFILE PHOTO:
  // 1. Put your photo file (e.g. "profile.jpg") inside the `public/` folder.
  // 2. Change the value below to "/profile.jpg"
  // 3. If you don't add a photo, a placeholder initials-avatar is shown automatically.
  profileImage: "", // e.g. "/profile.jpg"

  // ✉️ ADD YOUR CONTACT DETAILS:
  email: "swathiodela12@gmail.com",
  github: "https://github.com/swathiodela12-cmyk",
  linkedin: "https://www.linkedin.com/in/swathiodela", 

  // 📄 ADD YOUR RESUME:
  // Put your resume PDF in the `public/` folder as "resume.pdf" and the button will work automatically.
  resumeUrl: "/resume.pdf",
};

export const about = {
  paragraphs: [
    "I'm a Computer Science & Data Science student at Vaagdevi Engineering College, currently pursuing my Bachelor's degree, with a strong interest in extracting insight from data and building things that people can actually use.",
    "My primary goal is to grow into a Data Scientist role — I enjoy the full pipeline, from cleaning messy datasets to training models to explaining what the numbers mean. Alongside that, I'm building solid Full-Stack Development skills as a second path, so I can take a project from idea to a working, deployed application end to end.",
    "I like learning by building: most of what's below started as a small idea that I turned into a working prototype.",
  ],
  quickFacts: [
    { label: "Degree", value: "B.Tech, CSE & Data Science" },
    { label: "College", value: "Vaagdevi Engineering College" },
    { label: "Focus", value: "Data Science & Full-Stack" },
  ],
};

// Skills grouped by category. `level` is optional (0-100) and used for the progress bar.
export const skillGroups = [
  {
    category: "Languages & Data",
    skills: [
      { name: "Python", level: 85 },
      { name: "SQL", level: 85 },
      { name: "C", level: 85 },
      { name: "Java", level: 85 },
      { name: "DSA", level: 65 },
    ],
  },
  {
    category: "Data Science & ML",
    skills: [
      { name: "Data Analysis", level: 85 },
      { name: "Machine Learning", level: 75 },
      { name: "Deep Learning", level: 65 },
      { name: "Power BI", level: 70 },
      { name: "Pandas", level: 85 },
      { name: "Matplotlib", level: 80 },
      { name: "Seaborn", level: 80 },
      { name: "Streamlit", level: 75 },
    ],
  },
  {
    category: "Full-Stack Development",
    skills: [
      { name: "Flask", level: 75 },
      { name: "React", level: 65 },
      { name: "Node.js", level: 80 },
      { name: "MongoDB & PostgreSQL", level: 70 },
      { name: "Express.js", level: 55 },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "VS Code", level: 85 },
      { name: "Jupyter Notebook", level: 90 },
      { name: "Google Colab", level: 75 },
      { name: "Claude & Lovable", level: 80}
    ],
  },
];

// Projects — add a `link` and/or `github` for each once you have them deployed/pushed.
export const projects = [
  
  {
    title: "Desidukaan-platform",
    description:
      "DesiDukaan is a full-stack local grocery and quick-commerce platform connecting customers with nearby vendors and delivery partners for a seamless shopping and delivery experience.",
    tags: ["React Native", "Expo", "Node.js", "Express.js", "PostgreSQL", "Prisma ORM", "Redis", "JWT Authentication", "Socket.IO"],
    github: "", 
    link: "", 
  },
  {
    title: "College Management System",
    description:
      "A platform for managing student records, attendance, academics, achievements, internships, placements, campus events, and communications — with role-baseddashboards for Super Admins, Admins, Faculty, and Students",
    tags: ["React 18 "," TypeScript"," Tailwind CSS"," Node.js","PostgreSQL + Prisma · JWT auth"],
    github: "https://github.com/swathiodela12-cmyk/college-portal",
    link: "",
  },

  {
    title: "Smart Kitchen Waste Monitor",
    description:
      "Predicts daily food waste using historical sales data, weather conditions, and local events, helping kitchens plan quantities more accurately and cut down avoidable waste.",
    tags: ["Python", "Machine Learning", "Pandas", "Data Analysis"],
    github: "https://github.com/swathiodela12-cmyk/Smart-food-wastage", 
    link: "", 
  },
  {
    title: "AI Resume Analyzer",
    description:
      "Analyzes the keywords in a resume against a target job description, and identifies important job-related keywords that are missing — helping candidates tailor their resumes.",
    tags: ["Python", "HTML/CSS/JS", "FastAPI + Uvicorn"],
    github: "https://github.com/swathiodela12-cmyk/Ai-recruiter",
    link: "https://ai-recruiter-70ix.onrender.com",
  },
  {
    title: "Road Accident Analysis",
    description:
      "A system designed to analyze road accident data and identify patterns, contributing to improved safety measures and policy decisions.",
    tags: ["Python", "Data Analysis", "Pandas", "Matplotlib", "Seaborn"],
    github: "https://github.com/swathiodela12-cmyk/Road-Accident-Analysis",
    link: "",
  },
  {
    title: "Data Cleaning & Visualization Dashboard",
    description:
      "An interactive dashboard for cleaning messy datasets and visualizing trends, built with Pandas for processing and Matplotlib/Seaborn for charts, all wrapped in a Streamlit interface.",
    tags: [" Python","Pandas","Plotly"],
    github: "https://github.com/swathiodela12-cmyk/Population-Visualization",
    link: "",
  },
];

// Experience & internships — shown in the timeline.
export const experience = [
   {
    role: "Founder",
    org: "RepairMithra",
    period: "2026-present", 
    description:
      "RepairMithra is an innovative, India-based digital platform designed to make finding and accessing reliable repair, maintenance, and home services easier. We connect customers with skilled professionals through a convenient and efficient platform, helping customers find the right service at the right time while saving time and effort. Our goal is to create a trusted service network that delivers dependable solutions to customers while enabling service professionals to strengthen their presence, reach new customers, and grow their businesses. With a strong focus on technology, trust, and convenience, RepairMithra is creating a smarter ecosystem for everyday service needs across India. Visit RepairMithra.com, follow us, and connect with us as we redefine the way people discover and experience essential services.",
  },
  {
    role: "Web Developer Intern",
    org: "ADORE(SIMTRAK)",
    period: "2026-present", 
    description:
      "Worked on real-world data science tasks including data cleaning, exploratory data analysis, and building predictive models, applying Python and ML fundamentals to practical problems.",
  },
  {
    role: "Data Science Intern",
    org: "skillcraft technology",
    period: "2026", 
    description:
      "Worked on real-world data science tasks including data cleaning, exploratory data analysis, and building predictive models, applying Python and ML fundamentals to practical problems.",
  },
   {
    role: "General management Intern",
    org: "ADORE(SIMTRAK)",
    period: "2026 (6 months)", 
    description:
      "Worked on real-world data science tasks including data cleaning, exploratory data analysis, and building predictive models, applying Python and ML fundamentals to practical problems.",
  },
];

// Achievements — short highlight cards.
export const achievements = [
  {
    title: "Hackstrom — Hackathon",
    description: "Secured 4th prize for a working prototype built and presented within a tight hackathon timeline.",
  },
   {
    title: "Flipkart — Hackathon",
    description: "Developed a data-driven solution for traffic-related problems and achieved 97% prediction accuracy during the challenge.",
  },
  {
    title: "IEEE Volunteer",
    description: "volunteer contributing to IEEE student-branch technical events and activities.",
  },
  {
    title: "Infosys Springboard Pragati",
    description: "Selected for the Infosys Springboard Pragati — completed a 12-week professional development journey focused on technical skills, employability, and career growth."
  },
  {
    title: "Academic Excellence",
    description: "Recognized as a College Topper with an exceptional 9.9 CGPA through consistent academic performance."
  }
];

// Education timeline.
export const education = [
  {
    degree: "B.Tech — Computer Science & Data Science",
    institution: "Vaagdevi Engineering College",
    period: "2024 — 2028",
    CGPA: "9.9/10",
    description: "Currently pursuing B.Tech in Computer Science & Data Science, focusing on data science, machine learning, and Web development.",
  },
  {
    degree: "Intermediate",
    institution: "SR Junior College",
    period: "2022 — 2024",
    CGPA: "95.5%",
  },
    {
    degree: "Schooling",
    institution: "Shantiniketan High School",
    period: "2022",
    CGPA: "8.3/10",
  },
];