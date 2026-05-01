import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  java,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  aws,          
  claude,       
  kubernetes,   
  postman,      
  python,       
  scikitlearn,  
  ikea,
  aviva,
  york,
  fraud,
  aeropath,
  tradingbuddy,
  tourwalk,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Software Engineer",
    icon: web,
  },
  {
    title: "Frontend Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Machine Learning Enthusiast",
    icon: creator,
  },
];

const technologies = [
  // Core Languages
  { name: "Python", icon: python },
  { name: "TypeScript", icon: typescript },
  { name: "JavaScript", icon: javascript },
  {name: "Java", icon: java},
  
  // AI & Machine Learning
  { name: "Scikit-Learn", icon: scikitlearn },
  { name: "Claude AI", icon: claude },
  
  // Cloud & DevOps
  { name: "AWS", icon: aws },
  { name: "Kubernetes", icon: kubernetes },
  { name: "Docker", icon: docker },
  
  // Backend & Testing
  { name: "Node JS", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  // { name: "Postman", icon: postman },
  
  // Modern Frontend & Core
  { name: "React JS", icon: reactjs },
  // { name: "Three JS", icon: threejs },
  { name: "Git", icon: git },
];

const experiences = [
  {
    title: "Software Engineer Intern",
    company_name: "Aviva Canada",
    icon: aviva, 
    iconBg: "#383E56",
    date: "Jan 2026 - Present",
    points: [
      "Architected an LLM-assisted Proof of Concept (PoC) using the AWS Bedrock Converse API to orchestrate Claude models, generating structured API/UI test cases from JIRA stories, improving efficiency by 90%.",
      "Built an AI-driven Test Impact Analysis service integrated with Jenkins CI/CD and Bitbucket to optimize CI execution time on large pipelines.",
      "Developed and executed API automation tests using Postman and SoapUI, validating REST endpoints, data contracts, and error handling across services.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company_name: "Tour Walk M.U.T Services Pvt. Ltd.",
    icon: tourwalk, 
    iconBg: "#E6DEDD",
    date: "May 2025 - Aug 2025",
    points: [
      "Architected responsive interfaces with React.js and Redux, streamlining the UX workflows and improving user satisfaction by 15%.",
      "Boosted system reliability by 30% by building RESTful APIs, optimizing MySQL queries, and implementing Redis caching.",
      "Achieved zero security incidents by integrating JWT authentication and building real-time backend services for dynamic travel insights.",
    ],
  },
  {
    title: "Unit Business Risk & Compliance Co-worker",
    company_name: "IKEA",
    icon: ikea, 
    iconBg: "#0058a3",
    date: "Nov 2023 - Present",
    points: [
      "Automated 5+ compliance workflows using Excel, SharePoint, and MS Office 365, improving audit efficiency by 12%.",
      "Reduced system downtime by 18% by collaborating with IT teams to diagnose and resolve operational issues.",
      "Enabled data-driven decision-making for senior management through Power BI dashboards tracking real-time risk KPIs.",
    ],
  },
  {
    title: "Computer Science Student (B.Sc. Honours)",
    company_name: "York University",
    icon: york, 
    iconBg: "#383E56",
    date: "Sep 2022 - Present",
    points: [
      "Developing a strong foundation in Data Structures and Algorithms, Web Development, and Database Systems.",
      "Specializing in Artificial Intelligence, Software Testing, Data Mining, and Machine Learning.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Pratham's ability to architect an LLM-assisted Proof of Concept completely transformed how we approach our API and UI testing.",
    name: "Kashyap Patel",
    designation: "Senior Manager, Software Quality Engineering",
    company: "Aviva Canada",
    // image: "https://randomuser.me/api/portraits/men/4.jpg",
  },
  {
    testimonial:
      "Navigating a massive enterprise codebase is daunting, but his ability to break down complex architecture is exceptional.",
    name: "Nikunj Patel",
    designation: "Senior Manager, Software Engineering",
    company: "Aviva Canada",
    // image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
];

const projects = [
  {
    name: "Credit Card Fraud Detection",
    description:
      "A machine learning model achieving 79% precision on 284K imbalanced transactions by implementing Logistic Regression from scratch with a custom preprocessing pipeline.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "machine-learning", color: "green-text-gradient" },
      { name: "scikit-learn", color: "pink-text-gradient" },
    ],
    image: fraud, 
    source_code_link: "https://github.com/prathamp18",
  },
  {
    name: "AeroPath AI",
    description:
      "An autonomous flight optimization engine utilizing an optimized A* algorithm, NOAA SIGMET polygons, and an asynchronous FastAPI backend with sub-150ms latency.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "fastapi", color: "green-text-gradient" },
      { name: "python", color: "pink-text-gradient" },
    ],
    image: aeropath, 
    source_code_link: "https://github.com/prathamp18",
  },
  {
    name: "Trading Buddy",
    description:
      "A stock market platform with dynamic listings, real-time market news, and JWT authentication, designed to enhance user engagement and community interaction.",
    tags: [
      { name: "javascript", color: "blue-text-gradient" },
      { name: "nodejs", color: "green-text-gradient" },
      { name: "express", color: "pink-text-gradient" },
    ],
    image: tradingbuddy, 
    source_code_link: "https://github.com/prathamp18",
  },
];

export { services, technologies, experiences, testimonials, projects };