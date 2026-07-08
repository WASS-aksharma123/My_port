// =============================================================
//  SINGLE SOURCE OF TRUTH — Update everything from this file.
//  Replace the [placeholders] below with your real details.
// =============================================================

export const profile = {
  name: "Akash Kumar Sharma",
  initials: "AK",
  role: "Frontend Developer",
  location: "Kolkata, West Bengal, India",
  // TODO: replace with your real contact details
  email: "bittusharma@gmail.com",
  phone: "+91 9382575745",
  // TODO: replace with your real profile URLs
  linkedin: "https://www.linkedin.com/in/akashsharma2000/",
  github: "https://github.com/WASS-aksharma123",
  domain: "https://your-domain.com",
  // TODO: place your resume PDF at /public/resume.pdf and your photo at /public/profile.jpg
  resumeUrl: "/resume.pdf",
  photo: "/profile.png",
  summary:
    "Frontend Developer with hands-on experience building responsive, scalable, and user-friendly web applications using React.js, JavaScript, HTML, CSS, Tailwind CSS, and modern frontend tools. Experienced in API integration, reusable component development, responsive UI implementation, authentication flows, dashboard interfaces, and improving existing applications. Comfortable working with Git, GitHub, GitLab, REST APIs, and Agile development workflows.",
  intro:
    "I build responsive, accessible web interfaces that feel fast and polished. From reusable component systems to full API integrations, I focus on clean code and great user experience.",
}

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
]

export const aboutCards = [
  { label: "Location", value: "Kolkata, India" },
  { label: "Experience", value: "1+ Year" },
  { label: "Degree", value: "B.Tech CSE" },
  { label: "Availability", value: "Open to Opportunities" },
]

export const experience = [
  {
    role: "Frontend Developer",
    company: "WebApps Software Solutions",
    duration: "February 2025 – Present",
    location: "Kolkata, India",
    responsibilities: [
      "Build responsive web applications using React.js, JavaScript, HTML, CSS, Tailwind CSS, and SCSS.",
      "Develop reusable UI components and maintain scalable frontend architecture.",
      "Integrate REST APIs and manage application data using modern frontend patterns.",
      "Work on travel booking, tutor platform, dashboard, hotel booking, and service-based web applications.",
      "Improve user interfaces, fix frontend bugs, optimize responsiveness, and enhance user experience.",
      "Collaborate with backend developers, designers, QA teams, and project managers.",
      "Use Git, GitHub, and GitLab for version control and collaboration.",
    ],
    tags: [
      "React.js",
      "REST APIs",
      "Responsive Design",
      "Tailwind CSS",
      "Git",
      "UI Development",
      "Debugging",
      "Component Architecture",
    ],
  },
]

export const skillGroups = [
  {
    title: "Frontend Development",
    skills: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "SCSS",
      "Bootstrap",
      "Responsive Web Design",
      "Component-Based Architecture",
    ],
  },
  {
    title: "Backend & Database Knowledge",
    skills: ["Node.js", "Express.js", "MongoDB", "MySQL", "REST APIs", "JWT Authentication"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "GitLab", "VS Code", "Postman", "Figma", "Vercel", "Netlify"],
  },
  {
    title: "Other Knowledge",
    skills: [
      "Redux Toolkit",
      "RTK Query",
      "API Integration",
      "Authentication & Authorization",
      "Form Validation",
      "SEO Basics",
      "Performance Optimization",
    ],
  },
]

export const projects = [
  {
    title: "Blood Donor Network",
    description:
      "A MERN-stack platform connecting blood donors, hospitals, organizations, and administrators. Includes user authentication, donor registration, blood request management, role-based access, and dashboard features.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST APIs"],
    // TODO: replace with your real links & screenshot at /public/projects/*
    github: "https://github.com/your-username/blood-donor-network",
    demo: "",
    caseStudy: "",
    image: "/projects/blood-donor.png",
  },
  {
    title: "FlexiTrip Travel Booking Platform",
    description:
      "A travel and hotel booking platform with hotel listings, hotel details, room selection, booking flow, profile management, filters, and API integration.",
    tech: ["React.js", "Tailwind CSS", "RTK Query", "REST APIs", "JavaScript"],
    github: "https://github.com/your-username/flexitrip",
    demo: "",
    caseStudy: "",
    image: "/projects/flexitrip.png",
  },
  {
    title: "Wiznovy Learning Platform",
    description:
      "An educational platform for students and tutors with login, registration, profile management, college selection, tests, results, and tutor-related features.",
    tech: ["React.js", "Vite", "Tailwind CSS", "REST APIs"],
    github: "https://github.com/your-username/wiznovy",
    demo: "",
    caseStudy: "",
    image: "/projects/wiznovy.png",
  },
  {
    title: "Weather Application",
    description:
      "A responsive weather application that displays current weather information using a weather API.",
    tech: ["React.js", "JavaScript", "OpenWeather API", "CSS"],
    github: "https://github.com/your-username/weather-app",
    demo: "",
    caseStudy: "",
    image: "/projects/weather.png",
  },
  {
    title: "Construction Website",
    description:
      "A responsive business website developed from a Figma design with modern sections, animations, Swiper sliders, services, testimonials, and contact forms.",
    tech: ["React.js", "SCSS", "Swiper.js", "HTML", "CSS"],
    github: "https://github.com/your-username/construction-website",
    demo: "",
    caseStudy: "",
    image: "/projects/construction.png",
  },
]

export const education = [
  {
    degree: "Bachelor of Technology in Computer Science Engineering",
    school: "Maulana Abul Kalam Azad University of Technology (MAKAUT)",
    status: "Graduate",
    areas: [
      "Data Structures",
      "Web Development",
      "Database Management Systems",
      "Computer Networks",
      "Software Engineering",
      "Object-Oriented Programming",
      "Operating Systems",
    ],
  },
]

export const learning = [
  { title: "React.js Development", note: "Component patterns, hooks & state management" },
  { title: "JavaScript ES6+", note: "Modern syntax, async & functional patterns" },
  { title: "Frontend Development", note: "Responsive, accessible UI engineering" },
  { title: "Git & GitHub", note: "Version control & team collaboration" },
  { title: "REST API Integration", note: "Data fetching, auth & error handling" },
  { title: "SEO & Digital Marketing Basics", note: "Discoverability & performance" },
  // TODO: add certificate links, e.g. { title, note, url: "https://..." }
]

export const services = [
  { title: "Responsive Website Development", desc: "Pixel-perfect layouts across all devices." },
  { title: "React.js Frontend Development", desc: "Scalable, component-driven applications." },
  { title: "UI Implementation from Figma", desc: "Faithful, clean translation of designs." },
  { title: "API Integration", desc: "Connecting frontends to REST services." },
  { title: "Dashboard Development", desc: "Data-rich, interactive admin interfaces." },
  { title: "Website Bug Fixing", desc: "Diagnosing and resolving frontend issues." },
  { title: "Landing Page Development", desc: "High-converting, fast marketing pages." },
  { title: "Frontend Performance Improvements", desc: "Faster loads and smoother interactions." },
  { title: "Basic SEO Improvements", desc: "Semantic markup and metadata setup." },
]

export const achievements = [
  { value: 1, suffix: "+", label: "Years of Professional Experience" },
  { value: 5, suffix: "+", label: "Projects Completed" },
  { value: 10, suffix: "+", label: "Reusable Components Built" },
  { value: 4, suffix: "+", label: "API Integrations" },
]

export const heroTech = ["React", "JavaScript", "Tailwind CSS", "Git", "API Integration"]
