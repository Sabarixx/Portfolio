export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  contributions: string[];
  tech: string[];
  highlight?: string;
  image: string;
  imageAlt: string;
  theme: 'light' | 'dark' | 'warm' | 'charcoal';
  architectureNodes: string[];
  links: ProjectLink[];
}

export interface SkillGroup {
  code: string;
  title: string;
  items: string[];
}

export interface ServiceItem {
  index: string;
  code: string;
  title: string;
  description: string;
  focus: string[];
  image: string;
  imageAlt: string;
}

export interface ProcessStep {
  index: string;
  phase: string;
  title: string;
  description: string;
  detail: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  metric: string;
  location: string;
  notes?: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  period: string;
  badge: string;
  detail?: string;
}

export interface JourneyItem {
  period: string;
  code: string;
  title: string;
  organization: string;
  summary: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE = {
  fullName: 'Sabarish E',
  displayName: 'SABARI',
  shortName: 'Sabari',
  title: 'AI Developer & Software Engineer',
  pageTitle: 'Sabari — Sabarish E | AI Developer & Software Engineer',
  metaDescription:
    'Portfolio of Sabarish E (Sabari), AI Developer & Software Engineer in Chennai, India. Building Agentic AI, RAG pipelines, Machine Learning platforms, Voice AI, and FastAPI backends.',
  location: 'Chennai, Tamil Nadu, India',
  coordinates: '13.0827° N · 80.2707° E',
  availability: 'Open to internships and interesting development projects.',
  email: 'saba47559@gmail.com',
  github: 'https://github.com/Sabarixx',
  linkedin: 'https://linkedin.com/in/sabarish-e-3617a7296',
  resumePath: '/resume.pdf',
  resumeDownloadName: 'Sabarish_E_Resume.pdf',
  heroIntroPrefix: "Hi, I'm",
  heroIntroName: 'Sabarish',
  heroIntroMiddle: 'I build',
  heroIntroAccent: 'intelligent applications',
  heroIntroSuffix: ', AI-powered tools, and interactive digital experiences.',
  heroBadge: 'Building AI-powered solutions',
  mainStatement:
    'I turn ideas into intelligent digital experiences by combining software engineering, artificial intelligence, and creative problem-solving.',
};

export const INTRO_COLUMNS = [
  {
    title: 'WHAT I DO',
    body: 'I develop AI-powered applications, intelligent developer tools, machine learning systems, and automation workflows.',
  },
  {
    title: "WHO IT'S FOR",
    body: 'Developers, businesses, startups, and people looking to turn ideas into practical software solutions.',
  },
  {
    title: 'WHAT YOU GET',
    body: 'Thoughtfully engineered applications, clean interfaces, intelligent automation, and practical solutions.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    code: 'SYS.01',
    title: 'Programming Languages',
    items: ['Python', 'Java', 'SQL'],
  },
  {
    code: 'SYS.02',
    title: 'Backend & APIs',
    items: ['FastAPI', 'RESTful APIs', 'JWT Authentication', 'SQLAlchemy', 'Uvicorn'],
  },
  {
    code: 'SYS.03',
    title: 'AI & Machine Learning',
    items: [
      'LangChain',
      'LangGraph',
      'RAG Architecture',
      'ChromaDB',
      'Scikit-learn',
      'Sentence Transformers',
      'Whisper',
    ],
  },
  {
    code: 'SYS.04',
    title: 'Developer Tools',
    items: ['Git', 'GitHub', 'Streamlit', 'Groq API', 'Linux / WSL', 'Render', 'Netlify'],
  },
  {
    code: 'SYS.05',
    title: 'Core Computer Science',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
    ],
  },
];

export const MARQUEE_TECH = [
  'Python',
  'LangGraph',
  'FastAPI',
  'ChromaDB',
  'LangChain',
  'Scikit-learn',
  'Whisper',
  'SQLAlchemy',
  'Groq API',
  'Streamlit',
  'JWT Auth',
  'Java',
  'SQL',
  'Linux / WSL',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'agentic-code-fixer',
    index: '01 / 04',
    title: 'Agentic Code Fixer',
    subtitle: 'Autonomous multi-agent code repair & self-correction pipeline',
    category: 'Agentic AI / Developer Tools',
    description:
      'An autonomous multi-agent code repair system that identifies syntax and logical errors, generates minimal-diff patches, and iteratively executes test suites until code passes.',
    contributions: [
      'Architected an autonomous multi-agent code repair system using LangGraph.',
      'Developed a browser-based IDE using Streamlit and FastAPI.',
      'Implemented an interactive hint-driven tutor backend.',
      'Implemented 40+ automated test cases to validate sandbox execution safety.',
      'Deployed the end-to-end application on Render.',
    ],
    tech: ['Python', 'LangGraph', 'FastAPI', 'Streamlit', 'Groq'],
    highlight: '40+ automated test cases',
    image: '/images/project-agentic.webp',
    imageAlt: 'Architectural concept preview for Agentic Code Fixer closed-loop LangGraph pipeline',
    theme: 'light',
    architectureNodes: ['AST Inspector', 'LangGraph StateGraph', 'Minimal-Diff Patcher', 'Isolated Sandbox'],
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/Sabarixx/agentic-code-fixer', external: true },
      { label: 'Live Demo', href: 'https://agentic-code-fixer.onrender.com/', external: true },
    ],
  },
  {
    id: 'mlforge',
    index: '02 / 04',
    title: 'MLForge',
    subtitle: 'Full-stack machine learning experimentation platform',
    category: 'Machine Learning / Full-Stack Development',
    description:
      'A full-stack machine learning experimentation platform that allows users to upload datasets, preprocess CSV files, train machine learning models, and compare their performance through interactive dashboards.',
    contributions: [
      'Built CSV upload and preprocessing functionality.',
      'Implemented one-click training for Logistic Regression, Decision Trees, Random Forests, and KNN.',
      'Developed JWT authentication with bcrypt password hashing.',
      'Designed relational SQLite and SQLAlchemy schemas.',
      'Created interactive Chart.js dashboards comparing accuracy, precision, and recall.',
    ],
    tech: ['Python', 'FastAPI', 'Scikit-learn', 'SQLAlchemy', 'Chart.js'],
    image: '/images/project-mlforge.webp',
    imageAlt: 'Architectural concept preview for MLForge model training and comparison dashboard',
    theme: 'dark',
    architectureNodes: ['JWT + Bcrypt Auth', 'CSV Preprocessor', '4-Model Trainer', 'Chart.js Telemetry'],
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/Sabarixx/ML_Forge', external: true },
      { label: 'API Docs', href: 'https://ml-forge.onrender.com/docs', external: true },
      {
        label: 'Frontend Demo',
        href: 'https://agent-6a3821c0f88d11--symphonious-phoenix-b11977.netlify.app/signup',
        external: true,
      },
    ],
  },
  {
    id: 'schoolgpt',
    index: '03 / 04',
    title: 'SchoolGPT',
    subtitle: 'Dual-engine Retrieval-Augmented Generation chatbot',
    category: 'Generative AI / Retrieval-Augmented Generation',
    description:
      'A dual-vector-store Retrieval-Augmented Generation chatbot designed to separate syllabus PDF retrieval from school administrative records.',
    contributions: [
      'Designed a dual-vector-store RAG architecture using ChromaDB.',
      'Implemented semantic query routing.',
      'Used local embeddings with all-MiniLM-L6-v2.',
      'Integrated syllabus document retrieval and administrative record retrieval.',
      'Implemented grounded responses with page-level source citations.',
    ],
    tech: ['Python', 'FastAPI', 'ChromaDB', 'LangChain', 'Groq'],
    image: '/images/project-schoolgpt.webp',
    imageAlt: 'Architectural concept preview for SchoolGPT dual vector store routing pipeline',
    theme: 'warm',
    architectureNodes: ['Semantic Router', 'ChromaDB Syllabus Store', 'Admin Records Store', 'Cited Response'],
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/Sabarixx/chatbot', external: true },
    ],
  },
  {
    id: 'shadow',
    index: '04 / 04',
    title: 'SHADOW',
    subtitle: 'Offline-capable AI voice assistant for Windows',
    category: 'Voice AI / Speech Recognition',
    description:
      'An offline-capable voice assistant integrating custom wake-word triggers, local Whisper speech recognition, and low-latency language model inference through Groq.',
    contributions: [
      'Integrated custom wake-word triggers.',
      'Implemented local Whisper speech recognition.',
      'Integrated Groq-based language model inference.',
      'Replaced fixed-duration recording buffers with energy-based silence detection.',
      'Addressed Windows audio driver deadlocks.',
    ],
    tech: ['Python', 'FastAPI', 'Whisper', 'Groq'],
    highlight: '45% reduction in response latency',
    image: '/images/project-shadow.webp',
    imageAlt: 'Architectural concept preview for SHADOW offline Whisper wake-word voice pipeline',
    theme: 'charcoal',
    architectureNodes: ['Wake-Word Listener', 'Silence Detection', 'Local Whisper STT', 'FastAPI + Groq Brain'],
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/Sabarixx/Shadow_voice_assistant', external: true },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    code: 'CAP.01',
    title: 'AI Application Development',
    description:
      'Building end-to-end applications powered by modern language models, clean APIs, and responsive user interfaces.',
    focus: ['LLM Integration', 'Groq & FastAPI', 'Interactive UI'],
    image: '/images/studio-editorial.webp',
    imageAlt: 'Developer workspace illustration representing AI application engineering',
  },
  {
    index: '02',
    code: 'CAP.02',
    title: 'Agentic AI & Workflow Automation',
    description:
      'Designing stateful multi-agent workflows with iterative validation, sandboxed execution, and structured tool orchestration.',
    focus: ['LangGraph', 'State Machines', 'Automated Verification'],
    image: '/images/project-agentic.webp',
    imageAlt: 'Multi-agent repair loop architectural concept',
  },
  {
    index: '03',
    code: 'CAP.03',
    title: 'Machine Learning Solutions',
    description:
      'Creating data preprocessing pipelines, supervised model training workflows, and transparent performance evaluation dashboards.',
    focus: ['Scikit-learn', 'Data Pipelines', 'Metric Dashboards'],
    image: '/images/project-mlforge.webp',
    imageAlt: 'Machine learning experimentation and evaluation visualization',
  },
  {
    index: '04',
    code: 'CAP.04',
    title: 'Backend & API Development',
    description:
      'Engineering structured RESTful backends with FastAPI, SQLAlchemy data models, JWT authentication, and reliable deployment.',
    focus: ['FastAPI & Uvicorn', 'JWT + SQLAlchemy', 'Render Deployment'],
    image: '/images/project-schoolgpt.webp',
    imageAlt: 'Structured backend and database architecture concept',
  },
  {
    index: '05',
    code: 'CAP.05',
    title: 'Voice AI and RAG Applications',
    description:
      'Combining local Whisper speech pipelines with grounded dual-vector-store retrieval systems and source-cited responses.',
    focus: ['Whisper STT', 'ChromaDB & LangChain', 'Low-Latency Audio'],
    image: '/images/project-shadow.webp',
    imageAlt: 'Acoustic voice processing and RAG pipeline concept',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    phase: 'PHASE // 01',
    title: 'DISCOVER',
    description: 'Understand the requirements, goals, and problem.',
    detail: 'Scope constraints, inputs, edge cases, and practical success criteria before writing code.',
  },
  {
    index: '02',
    phase: 'PHASE // 02',
    title: 'PLAN',
    description: 'Select the architecture, technologies, and implementation strategy.',
    detail: 'Map API contracts, data schemas, model orchestration, and modular boundaries.',
  },
  {
    index: '03',
    phase: 'PHASE // 03',
    title: 'BUILD',
    description: 'Develop the application and integrate the required technologies.',
    detail: 'Implement FastAPI services, AI pipelines, vector stores, and clean interfaces iteratively.',
  },
  {
    index: '04',
    phase: 'PHASE // 04',
    title: 'TEST',
    description: 'Validate functionality, resolve issues, and improve reliability.',
    detail: 'Verify edge cases, sandbox safety, response accuracy, and latency bottlenecks.',
  },
  {
    index: '05',
    phase: 'PHASE // 05',
    title: 'DEPLOY',
    description: 'Prepare and deploy the finished application.',
    detail: 'Package dependencies, configure environment variables, and ship production builds.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Sathyabama Institute of Science and Technology',
    degree: 'B.E. Computer Science and Engineering',
    period: '2024 – 2028',
    metric: 'CGPA: 8.28 / 10.0 (up to Semester 4)',
    location: 'Chennai, Tamil Nadu, India',
    notes: [
      'Focus on AI systems, software engineering, and backend architecture.',
      'Coursework: Data Structures & Algorithms, OOP (Java), DBMS, Operating Systems.',
    ],
  },
  {
    institution: 'N K S Vivekananda Vidyalaya (CBSE)',
    degree: 'Higher Secondary Education',
    period: '2022 – 2024',
    metric: 'Class XII: 73.8% · Class X: 73.4%',
    location: 'Chennai, Tamil Nadu, India',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Python for Data Science',
    issuer: 'NPTEL, IIT Madras',
    period: 'January 2025 – February 2025',
    badge: 'Elite Certificate · Score: 68%',
    detail: 'Applied Python workflows for data analysis, numerical computing, and foundational ML.',
  },
  {
    title: 'Introduction to Industry 4.0 and Industrial IoT',
    issuer: 'NPTEL, IIT Kharagpur',
    period: 'January 2026 – April 2026',
    badge: 'Course Certification',
    detail: 'Connected industrial systems, automation architectures, and intelligent sensing workflows.',
  },
];

export const RELEVANT_COURSEWORK = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming (Java)',
  'Database Management Systems',
  'Operating Systems',
];

export const JOURNEY: JourneyItem[] = [
  {
    period: '2024 – 2028',
    code: 'EDU.CS',
    title: 'B.E. Computer Science and Engineering',
    organization: 'Sathyabama Institute of Science and Technology',
    summary:
      'Building a strong core in Data Structures & Algorithms, Java OOP, DBMS, and Operating Systems while maintaining an 8.28 CGPA through Semester 4.',
  },
  {
    period: 'JAN – FEB 2025',
    code: 'CERT.01',
    title: 'Python for Data Science (Elite — 68%)',
    organization: 'NPTEL, IIT Madras',
    summary:
      'Completed intensive certification in Python data pipelines and analytical tooling, laying groundwork for full-stack ML experimentation.',
  },
  {
    period: '2025 – PRESENT',
    code: 'ENG.AI',
    title: 'Agentic AI, RAG, ML & Voice Engineering',
    organization: 'Independent Projects & Open Repositories',
    summary:
      'Built and shipped Agentic Code Fixer, MLForge, SchoolGPT, and SHADOW across FastAPI, LangGraph, LangChain, ChromaDB, Scikit-learn, and Whisper.',
  },
  {
    period: 'JAN – APR 2026',
    code: 'CERT.02',
    title: 'Industry 4.0 and Industrial IoT',
    organization: 'NPTEL, IIT Kharagpur',
    summary:
      'Expanded systems knowledge across automated industrial systems, telemetry, and connected hardware-software workflows.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What technologies do you specialize in?',
    answer:
      'I specialize in Python, FastAPI, LangGraph, LangChain, RAG architectures with ChromaDB, Scikit-learn, local Whisper speech recognition, SQLAlchemy, JWT authentication, and modern frontend delivery with Streamlit, Chart.js, and Astro.',
  },
  {
    question: 'Are you available for internships?',
    answer:
      'Yes — I am currently pursuing my B.E. in Computer Science and Engineering (2024–2028) in Chennai and am open to internships and interesting software or AI development projects.',
  },
  {
    question: 'What kind of AI applications do you build?',
    answer:
      'I build autonomous multi-agent workflows (such as code repair loops with sandboxed test verification), dual-engine Retrieval-Augmented Generation chatbots with grounded page citations, full-stack ML experimentation platforms, and low-latency offline-capable voice assistants.',
  },
  {
    question: 'What projects have you developed?',
    answer:
      'My key projects include Agentic Code Fixer (LangGraph multi-agent code repair with 40+ automated sandbox tests), MLForge (FastAPI + Scikit-learn experimentation and Chart.js comparison platform), SchoolGPT (dual-vector-store RAG chatbot with ChromaDB), and SHADOW (offline-capable Whisper + Groq voice assistant with 45% lower response latency).',
  },
  {
    question: 'Are you open to collaborating on development projects?',
    answer:
      'Yes. If you are building an AI-powered tool, backend service, or interactive software product and want to collaborate, reach out by email at saba47559@gmail.com or connect via GitHub and LinkedIn.',
  },
];

export const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];
