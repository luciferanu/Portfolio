/**
 * All site content lives here. Edit this file to update the website.
 * An empty string ('') for a link shows a clearly marked placeholder.
 */
export const profile = {
  name: 'Anubhav Nandi',
  firstName: 'Anubhav',
  title: 'Software Developer | AI & Automation Enthusiast | CSE Undergraduate',
  roles: ['Software Developer', 'AI & Automation Enthusiast', 'Computer Science Undergraduate'],
  location: 'Bhubaneswar, Odisha, India',
  email: 'nandianubhav07@gmail.com',
  phone: '+91 9974948079', // set to '' to hide your number from the public site
  github: 'https://github.com/luciferanu',
  linkedin: 'https://www.linkedin.com/in/anubhav-nandi-5535a7356',
  /** Optional: a form backend URL (e.g. Formspree). Empty = the form opens the visitor's email app. */
  formEndpoint: '',
  tagline:
    'I build practical applications and work with automation, testing and AI to make everyday workflows better.',
  intro:
    'I am a Computer Science undergraduate interested in software development, artificial intelligence, automation and cybersecurity. I enjoy building practical applications, exploring emerging technologies and developing solutions that improve everyday workflows. I have hands-on experience with software testing, automation frameworks, API testing and AI-powered applications.',
};

export const education = {
  school: 'Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar',
  degree: 'B.Tech in Computer Science and Engineering',
  period: '2023 – Present',
  cgpa: '8.4',
};

export const skills = [
  { title: 'Programming & Development', items: ['Java', 'C', 'HTML', 'CSS', 'Git', 'Render', 'VS Code'] },
  { title: 'Testing & Automation', items: ['Selenium WebDriver', 'TestNG', 'Postman', 'Manual Testing', 'API Testing', 'Automation Testing'] },
  { title: 'AI & Tools', items: ['Claude', 'Google Gemini', 'Gemini API', 'Prompt Engineering', 'AI-assisted Development'] },
  { title: 'Other', items: ['Microsoft Office', 'Google Sheets', 'Presentations'] },
];

export const experience = [
  {
    org: 'InstaSafe Technologies Pvt. Ltd.',
    role: 'Automation Developer Intern',
    place: 'Bhubaneswar, Odisha',
    period: 'May 2026 – July 2026',
    points: [
      'Performed manual and automation testing for Zero Trust Network Access (ZTNA) applications.',
      'Developed and maintained automation test scripts using Java, Selenium WebDriver and TestNG.',
      'Executed API testing using Postman to validate request/response workflows and backend services.',
      'Tested authentication, authorization and Role-Based Access Control (RBAC) features across different user roles.',
      'Reported, tracked and verified software defects while collaborating with developers and QA engineers.',
    ],
  },
  {
    org: 'Cybervault – KIIT University',
    role: 'Core Team Member, Cybersecurity Society',
    place: 'Bhubaneswar, Odisha',
    period: '2024 – Present',
    points: [
      "Member of KIIT's official cybersecurity society.",
      'Contributed to cybersecurity awareness workshops and competitions.',
      'Assisted with event promotion, technical setup and student participation management.',
      "Collaborated with peers to support the society's growth.",
    ],
  },
];

export type Project = {
  id: 'ats' | 'stress' | 'reviewer' | 'api';
  name: string;
  summary: string;
  points: string[];
  tech: string[];
  repo: string; // paste your GitHub repository URL
  demo: string; // paste a live demo URL; the button only appears when set
  ongoing?: boolean;
};

export const projects: Project[] = [
  {
    id: 'ats',
    name: 'ATS Resume Parser',
    summary: 'A web application that analyzes resumes and provides ATS-friendly scoring.',
    points: [
      'Implemented PDF parsing, keyword extraction and scoring logic using Node.js.',
      'Deployed the application on Render with version control through GitHub.',
    ],
    tech: ['Node.js', 'Express', 'Render', 'pdf-parse'],
    repo: '',
    demo: '',
  },
  {
    id: 'stress',
    name: 'Multimodal Mental Stress Prediction System',
    summary: 'Developing an AI-based system to predict mental stress levels by combining audio signals, spoken text and facial expressions, using an existing dataset.',
    points: [
      'Implemented deep learning models for multimodal stress classification.',
      'Evaluated performance using accuracy, precision, recall, F1-score and confusion matrix.',
      'Worked on preprocessing, feature extraction, model training and comparative evaluation.',
    ],
    tech: ['Python', 'TensorFlow', 'Scikit-learn'],
    repo: '',
    demo: '',
    ongoing: true,
  },
  {
    id: 'reviewer',
    name: 'AI Code Reviewer',
    summary: 'An AI-powered web application that analyzes source code quality and suggests improvements.',
    points: [
      'Integrated Gemini API to identify syntax errors, optimization opportunities and best-practice recommendations.',
      'Implemented input validation and response visualization for multiple programming languages.',
    ],
    tech: ['Node.js', 'Express', 'Gemini API'],
    repo: '',
    demo: '',
  },
  {
    id: 'api',
    name: 'API Test Automation Framework',
    summary: 'A modular framework for testing REST APIs using Node.js and Axios.',
    points: [
      'Built reusable utility modules for authentication, request handling and response validation.',
      'Created data-driven test cases using JSON files to validate login workflows and API responses.',
      'Managed environment configuration using environment variables and Git.',
    ],
    tech: ['Node.js', 'Axios', 'Postman', 'JavaScript'],
    repo: '',
    demo: '',
  },
];

export const certifications = [
  { name: 'Agentic AI Bootcamp', issuer: 'UiPath Student Community, KIIT', date: 'August 2025' },
  { name: 'OWASP SAMM Fundamentals', issuer: 'OWASP Foundation', date: 'May 2026' },
  { name: 'SAP ABAP Developer Professional Training (45 Hours)', issuer: 'ExcelR & KIIT University', date: 'June 2026' },
  { name: 'Corporate Governance', issuer: 'Coursera', date: 'December 2025' },
  { name: 'Introduction to Cloud Computing', issuer: 'Simplilearn SkillUp', date: 'March 2026' },
];

export const navItems = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Certifications', 'Contact'];
