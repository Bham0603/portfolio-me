export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  color: string;
  badgeBg: string;
}

export interface PrincipleItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  takeaway: string;
  rating: number;
  highlightColor: string;
  rotation: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  color: string;
}

export const portfolioData = {
  personal: {
    name: 'Shubham',
    fullName: 'Shubham Singh',
    role: 'Full Stack & AI Systems Developer',
    headline: 'Building intelligent systems that solve real problems.',
    subheadline:
      'Developer focused on practical software across AI agent security, high-performance browser tools, and urban simulation systems.',
    status: 'Available for work',
    email: 'bham0603@gmail.com',
    phone: '+91 8092234412',
    github: 'https://github.com/Bham0603',
    linkedin: 'https://www.linkedin.com/in/bham0603',
    resumeUrl: '/resume.pdf',
    location: 'New Delhi, Delhi',
    education: {
      institution: 'Guru Gobind Singh Indraprastha University',
      degree: 'Bachelor of Technology - BTech',
      period: '2023 – 2027',
      location: 'New Delhi, Delhi',
    },
    experience: [
      {
        company: 'Criv Media',
        role: 'Full Stack Developer',
        period: 'Jun 2025 – Dec 2025',
        location: 'New Delhi, Delhi',
        bullets: [
          'Built Employee Manager Final, a comprehensive workforce platform designed to streamline attendance, expenses, and payroll operations.',
          'Developed cross-platform applications for both employees and administrators utilizing Flutter, Next.js, and TypeScript.',
          'Implemented Supabase authentication, designed PostgreSQL data models, and integrated real-time updates with deployment-ready workflows.',
        ],
      },
    ],
    skillsMatrix: {
      languages: ['TypeScript', 'JavaScript', 'Python', 'C++', 'Java', 'SQL', 'HTML/CSS', 'WebAssembly'],
      frontend: ['Next.js (App Router)', 'React', 'Tailwind CSS', 'Flutter', 'Framer Motion', 'ReactFlow'],
      backend: ['Node.js', 'RESTful APIs', 'Streaming APIs', 'Server Components', 'Middleware'],
      cloud: ['Google Cloud Platform (GCP)', 'Vercel'],
      devops: ['Docker', 'GitHub Workflows', 'Git'],
      aiData: ['Google Gemini API', 'RAG pipelines', 'Vector Embeddings', 'Semantic Search', 'GANs'],
      databases: ['PostgreSQL', 'Supabase (Auth, RLS, Realtime)', 'Prisma ORM'],
    },
    leadership: [
      {
        title: 'APAC Predator League 2026',
        role: 'Coach Administrator',
        period: 'Jan 2026',
        location: 'Bharat Mandapam, New Delhi',
        description:
          'Served as a Coach Administrator, managing tournament operations and coordinating closely with international players and coaches from various countries arriving in India. Upheld strict competitive integrity, enforced rule regulations to ensure absolute fairness, and fostered a high-standard professional ecosystem for all global participants.',
      },
      {
        title: 'Vlr.Vortex 2.0',
        role: 'Lead Organizer',
        period: 'Feb 2026',
        location: 'ADGPIS, New Delhi',
        description:
          'Orchestrated an intercollege Valorant esports tournament, successfully managing registration, bracketing, and live match scheduling for approximately 200 participants. Directed tournament logistics, enforced competitive rulesets, and oversaw technical operations to deliver a seamless and engaging competitive experience.',
      },
    ],
    skills: ['TypeScript', 'JavaScript', 'Python', 'C++', 'Java', 'Next.js', 'FastAPI', 'WASM', 'AI Agents', 'Docker', 'PostgreSQL', 'Flutter'],
  },

  navLinks: [
    { label: 'ABOUT', href: '#about' },
    { label: 'PROJECTS', href: '#project' },
    { label: 'SERVICES', href: '#services' },
    { label: 'APPROACH', href: '#principles' },
    { label: 'RESUME', href: '#resume' },
    { label: 'FAQS', href: '#faqs' },
    { label: 'CONTACT', href: '#footer' }
  ],

  technicalHighlights: [
    {
      title: 'Python / C / C++',
      category: 'Core Systems',
      description: 'Systems programming, asynchronous microservices, memory efficiency, and native bindings.',
      rotation: -2,
      pinColor: '#ef4444'
    },
    {
      title: 'Agent Security',
      category: 'Zero-Trust AI',
      description: 'Deterministic policy evaluation, MCP protocol wrappers, risk scoring, and runtime governance.',
      rotation: 1.5,
      pinColor: '#3b82f6'
    },
    {
      title: 'Browser & WASM',
      category: 'Client Engines',
      description: 'WebAssembly execution, Chrome Extensions Manifest V3, Shadow DOM overlays, and real-time DOM scraping.',
      rotation: -1,
      pinColor: '#10b981'
    },
    {
      title: 'Agent Simulation',
      category: 'Urban Dynamics',
      description: 'Agent-based discrete event models, scenario generation, and statistical policy impact projections.',
      rotation: 2,
      pinColor: '#f59e0b'
    }
  ],

  services: [
    {
      id: 'ai-security',
      title: 'AI Agent Security & MCP Tooling',
      subtitle: 'Runtime guardrails, permission boundaries & deterministic policy engines',
      description:
        'Architecting independent runtime security proxies that intercept agent tool calls. Evaluating prompt injection risks, data exfiltration attempts, and enforcing human-in-the-loop approvals before sensitive tools execute.',
      tags: ['Model Context Protocol', 'Deterministic Policies', 'Zero-Trust', 'Risk Assessment'],
      color: '#fee2e2', // soft peach/red
      badgeBg: '#f87171'
    },
    {
      id: 'systems-software',
      title: 'Full-Stack & Systems Engineering',
      subtitle: 'Scalable backends, asynchronous queues & responsive interfaces',
      description:
        'Building production-grade applications with clean separation of concerns. From high-throughput FastAPI services to responsive Next.js web applications and Docker container orchestration.',
      tags: ['FastAPI', 'Next.js', 'TypeScript', 'Docker', 'REST & WebSockets'],
      color: '#e0f2fe', // soft sky blue
      badgeBg: '#38bdf8'
    },
    {
      id: 'browser-wasm',
      title: 'Browser Tools & WebAssembly',
      subtitle: 'Zero-latency client-side computation & non-intrusive overlays',
      description:
        'Creating high-performance browser extensions using Manifest V3 and WebAssembly. Embedding heavy engines (like Stockfish) directly in client workers to eliminate server latency while keeping DOM isolated via Shadow DOM.',
      tags: ['Manifest V3', 'WebAssembly (WASM)', 'Shadow DOM', 'Web Workers'],
      color: '#fef3c7', // soft warm yellow
      badgeBg: '#fbbf24'
    },
    {
      id: 'simulation-modeling',
      title: 'Agent-Based Simulation & Modeling',
      subtitle: 'Emergent multi-agent systems & spatial data evaluation',
      description:
        'Developing simulation models that project counterfactual outcomes for urban policy, transit dynamics, and multi-agent interactions before costly real-world decisions are made.',
      tags: ['Agent-Based Modeling', 'System Dynamics', 'Statistical Simulation', 'Python'],
      color: '#dcfce7', // soft mint green
      badgeBg: '#4ade80'
    },
    {
      id: 'applied-ai',
      title: 'Autonomous Systems & Applied AI',
      subtitle: 'Practical agent workflows grounded in verifiable logic',
      description:
        'Designing autonomous agent architectures with robust tool-calling pipelines, structured outputs, memory systems, and defensive execution constraints.',
      tags: ['LLM Orchestration', 'Structured Output', 'Tool Calling', 'Guardrails'],
      color: '#f3e8ff', // soft lavender
      badgeBg: '#c084fc'
    }
  ],

  principles: [
    {
      id: 'principle-1',
      quote: '“Never trust the LLM alone for authorization.”',
      author: 'Aegis Architecture',
      role: 'AI Security Principle',
      takeaway:
        'Security boundaries must be evaluated out-of-band by deterministic code, not by prompting the model to behave nicely.',
      rating: 5,
      highlightColor: '#f97316',
      rotation: -2
    },
    {
      id: 'principle-2',
      quote: '“Compute at the edge when milliseconds matter.”',
      author: 'chessio Design',
      role: 'Performance Principle',
      takeaway:
        'Running WebAssembly locally in an offscreen browser worker removes network round-trips and guarantees zero server hosting overhead.',
      rating: 5,
      highlightColor: '#3b82f6',
      rotation: 1.5
    },
    {
      id: 'principle-3',
      quote: '“Simulate before you implement.”',
      author: 'Urban Policy Simulation',
      role: 'Systems Thinking',
      takeaway:
        'High-stakes policy decisions and urban zoning choices must be tested against synthetic agent populations to catch unintended consequences.',
      rating: 5,
      highlightColor: '#10b981',
      rotation: -1
    }
  ],

  faqs: [
    {
      id: 'faq-1',
      question: 'What core technologies and programming languages do you use?',
      answer:
        'I primarily work with Python (FastAPI, NumPy, AI/ML libraries), TypeScript/JavaScript (Next.js, React, Chrome Extension MV3, Node.js), C/C++, and WebAssembly. I also work extensively with Docker, Model Context Protocol (MCP), and Git.',
      color: '#fce7f3' // soft pink
    },
    {
      id: 'faq-2',
      question: 'Are your projects like Aegis and chessio open source?',
      answer:
        'Yes! All three featured projects—Aegis (runtime security gateway), chessio (Stockfish WASM browser extension), and Urban Policy Simulation—have public code repositories on GitHub at github.com/Bham0603 with comprehensive READMEs and architectural docs.',
      color: '#dcfce7' // soft lime/mint
    },
    {
      id: 'faq-3',
      question: 'How do you approach security for autonomous AI agents?',
      answer:
        'My approach treats the LLM as an untrusted reasoning core. Real-world actions (API calls, file access, command execution) are mediated through an independent deterministic proxy like Aegis, evaluating strict permission policies and requiring human sign-off for destructive operations.',
      color: '#e0f2fe' // soft blue
    },
    {
      id: 'faq-4',
      question: 'Can I test or run these projects locally?',
      answer:
        'Absolutely. Aegis includes docker-compose scripts and an end-to-end demo script; chessio requires no build step and can be loaded directly as an unpacked extension in Chrome developer mode; and Urban Policy Simulation runs via Docker and Python virtual environments.',
      color: '#fef3c7' // soft yellow
    },
    {
      id: 'faq-5',
      question: 'What kind of roles or collaborations are you open to?',
      answer:
        'I am interested in software engineering and AI systems roles focusing on AI agents, developer tooling, infrastructure security, and applied intelligent systems. Feel free to connect via LinkedIn, GitHub, or email!',
      color: '#ede9fe' // soft purple
    }
  ]
};
