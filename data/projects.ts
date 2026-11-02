export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
  coverImage: string;
  videoUrl?: string;
  rotation: number;
  pinColor: string;
  overview: string;
  problem: string;
  approach: string;
  features: string[];
  architecture: {
    title: string;
    description: string;
  }[];
  techStack: {
    category: string;
    items: string[];
  }[];
}

export const projects: Project[] = [
  {
    slug: 'aegis',
    title: 'Aegis',
    tagline: 'Runtime Security & Governance for Autonomous AI Agents',
    category: 'AI Security & MCP',
    year: '2026',
    tags: ['FastAPI', 'Python SDK', 'Next.js', 'MCP Protocol', 'Zero-Trust', 'Docker'],
    githubUrl: 'https://github.com/Bham0603/Aegis',
    demoUrl: 'https://www.aegisys.me/',
    coverImage: '/images/projects/aegis.png',
    videoUrl: '/videos/projects/aegis.mp4',
    rotation: -3.5,
    pinColor: '#3b82f6',
    overview:
      'Aegis is an independent runtime security gateway designed specifically to protect infrastructure, data, and users from autonomous AI agents. As AI systems connect to real-world tools—like browsers, databases, shell execution, and APIs—traditional security boundaries are insufficient. Aegis sits between the agent and its tools to evaluate actions independently of the LLM, ensuring that prompt injections or rogue workflows cannot cause unauthorized harm.',
    problem:
      'LLMs cannot be trusted as their own security boundary. If an AI agent has access to write files or execute network requests, an indirect prompt injection attack can trick the model into exfiltrating sensitive data or executing destructive actions. Without an out-of-band deterministic proxy, developers must either trust the model or heavily restrict agent autonomy.',
    approach:
      'Aegis enforces a zero-trust model using an out-of-band deterministic Policy Engine. By wrapping the Model Context Protocol (MCP) and agent SDK calls, every tool invocation is intercepted and assessed through permission models, threat intelligence, and human-in-the-loop approvals before reaching the target environment.',
    features: [
      'Deterministic Policy Engine (ALLOW, BLOCK, and human REVIEW workflows)',
      'MCP Security Gateway wrapping Model Context Protocol servers without server changes',
      'Human-in-the-loop approvals with multi-channel triggers and audit trails',
      'Real-time Security Command Center dashboard with live threat feeds and telemetry',
      'Native Python SDK (aegis_sdk) for drop-in agent instrumentation',
      'Attack Lab simulation suite for stress-testing security rules against malicious payloads'
    ],
    architecture: [
      {
        title: 'Backend (FastAPI)',
        description: 'Deterministic policy evaluation engine, risk assessment, human approval queues, and tamper-resistant audit logs.'
      },
      {
        title: 'MCP Security Gateway',
        description: 'Zero-trust transparent proxy between MCP clients and servers, evaluating tool calls against active policies.'
      },
      {
        title: 'Frontend Command Center (Next.js)',
        description: 'Interactive security console visualizing active agents, tool call graphs, blocked threats, and real-time approvals.'
      },
      {
        title: 'VS Code Tooling & Attack Lab',
        description: 'IDE extension for developers to review agent actions, and a benchmark suite to validate guardrails.'
      }
    ],
    techStack: [
      { category: 'Backend', items: ['FastAPI', 'Python 3.11', 'Pydantic', 'Uvicorn'] },
      { category: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
      { category: 'Protocol & Security', items: ['Model Context Protocol (MCP)', 'Zero-Trust RBAC', 'Deterministic Policy Engine'] },
      { category: 'Tooling', items: ['Docker Compose', 'VS Code Extension API', 'pytest'] }
    ]
  },
  {
    slug: 'chessio',
    title: 'chessio',
    tagline: 'Real-Time Stockfish Analysis Overlaid on Chess.com & Lichess',
    category: 'WASM & Browser Ext',
    year: '2026',
    tags: ['Manifest V3', 'WebAssembly', 'Stockfish 18', 'Vanilla JS', 'Shadow DOM'],
    githubUrl: 'https://github.com/Bham0603/chessio',
    demoUrl: 'https://chessioweb.vercel.app/',
    coverImage: '/images/projects/chessio.png',
    videoUrl: '/videos/projects/chessio.mp4',
    rotation: 1.8,
    pinColor: '#ef4444',
    overview:
      'chessio is a lightweight Manifest V3 Chrome browser extension that scrapes live boards directly from Chess.com and Lichess, runs a bundled Stockfish 18 Lite WebAssembly engine offline in an isolated offscreen document, and overlays an evaluation bar, best-move arrows, and an engine panel within a Shadow DOM.',
    problem:
      'Analyzing games online typically requires uploading PGNs to external cloud servers, introducing latency and server dependency. Furthermore, most engine overlays offer only max-strength moves that look obviously non-human, or lag when calculating complex multi-piece endgames.',
    approach:
      'chessio bundles Stockfish 18 Lite as a WebAssembly binary executing in a Chrome offscreen document via UCI commands. It implements time-capped search limits (searchTime ~0.7-2s) and adaptive depth clamping, along with an adjustable engine strength (Elo 250 to 3600) so suggested moves reflect human-like calculation levels.',
    features: [
      '100% offline local WebAssembly execution with zero server dependencies or network overhead',
      'Dynamic board scraping adapters for Chess.com and Lichess with automatic piece and orientation detection',
      'Shadow DOM isolated HUD panel displaying evaluation graph, best moves, and search depth',
      'Adjustable engine strength (Elo ~250 to 3600) with honest rank-1 move synthesis for realistic play',
      'Time-capped search algorithm ensuring fast panel response even on low-end machines',
      'Turn filter ("My moves only") to analyze exclusively during player active turn'
    ],
    architecture: [
      {
        title: 'Manifest V3 Architecture',
        description: 'Uses Chrome Service Worker for message routing and Chrome Offscreen API to host the WebAssembly worker.'
      },
      {
        title: 'Stockfish 18 Lite WASM',
        description: 'Client-side compiled engine running UCI protocol commands directly within the browser thread pool.'
      },
      {
        title: 'Shadow DOM Content Script',
        description: 'Isolated styling and event handling injected into the target page to prevent CSS collisions with host websites.'
      },
      {
        title: 'DOM Scraper & FEN Generator',
        description: 'Robust selectors extracting current piece coordinates and board orientation to construct valid FEN strings.'
      }
    ],
    techStack: [
      { category: 'Core Engine', items: ['Stockfish 18 Lite', 'WebAssembly (WASM)', 'UCI Protocol'] },
      { category: 'Extension Platform', items: ['Chrome Extensions Manifest V3', 'Offscreen Documents', 'Service Workers'] },
      { category: 'Frontend / UI', items: ['Vanilla JavaScript (ES6)', 'Shadow DOM', 'CSS3 Transitions'] },
      { category: 'Integrations', items: ['Chess.com DOM Adapter', 'Lichess DOM Adapter'] }
    ]
  },
  {
    slug: 'urban-policy-simulation',
    title: 'Urban Policy Simulation',
    tagline: 'Agent-Based & Statistical Urban Dynamics Modeling Platform',
    category: 'Simulation & AI Modeling',
    year: '2026',
    tags: ['Python', 'Agent-Based Modeling', 'Next.js', 'FastAPI', 'Urban Dynamics'],
    githubUrl: 'https://github.com/Bham0603/urban-policy-simulation',
    demoUrl: 'https://urban-policy-simulation.vercel.app/',
    coverImage: '/images/projects/urban-sim.png',
    videoUrl: '/videos/projects/urban-sim.mp4',
    rotation: 3.2,
    pinColor: '#eab308',
    overview:
      'Urban Policy Simulation is a platform for modeling, simulating, and evaluating the systemic impact of urban policy decisions—such as zoning changes, public transit expansion, housing density regulations, and environmental rules—before they are enacted in real cities.',
    problem:
      'Urban interventions are high-stakes and irreversible. Enacting a new zoning ordinance or routing a transit line can create gentrification spirals or transit deserts that take decades to reverse. Traditional city models are often static spreadsheets that fail to capture the emergent behavior of thousands of autonomous citizens.',
    approach:
      'The platform combines agent-based microsimulation (where synthetic residents make daily housing, transit, and economic choices) with statistical system-dynamics models. An AI service layer generates realistic scenario variations and translates complex simulation telemetry into actionable policy takeaways.',
    features: [
      'Multi-agent microsimulation modeling individual commute decisions, housing affordability, and relocation patterns',
      'Interactive 3D city visualization featuring zoning overlays, transit lines, and density heatmaps',
      'Scenario generation engine allowing planners to tweak zoning ratios, tax incentives, and transit frequency',
      'AI-powered outcome explanation translating raw statistical delta vectors into natural-language policy briefs',
      'Modular service architecture decoupling simulation compute from visualization and data ingestion',
      'Pre-configured municipal dataset ingest pipelines supporting GeoJSON and census demographic tables'
    ],
    architecture: [
      {
        title: 'Simulation Engine (Python)',
        description: 'Agent-based discrete event engine calculating emergent citizen dynamics across grid cells and transit networks.'
      },
      {
        title: 'AI Scenario & Explanation Service',
        description: 'Calibrates synthetic agent demographics and synthesizes scenario reports highlighting unintended consequences.'
      },
      {
        title: 'Orchestration Backend (FastAPI)',
        description: 'Manages asynchronous simulation runs, parameter checkpointing, and spatial data streaming.'
      },
      {
        title: 'Interactive Frontend (Next.js)',
        description: 'Map visualization deck with parameter sliders, real-time heatmaps, and side-by-side scenario comparisons.'
      }
    ],
    techStack: [
      { category: 'Simulation & Math', items: ['Python', 'NumPy', 'Agent-Based Modeling', 'System Dynamics'] },
      { category: 'Backend & Ingestion', items: ['FastAPI', 'GeoJSON', 'Pandas', 'PostgreSQL / PostGIS'] },
      { category: 'Frontend', items: ['Next.js', 'React', 'Deck.gl / Mapbox', 'Tailwind CSS'] },
      { category: 'DevOps & Infra', items: ['Docker Compose', 'Asynchronous Task Workers'] }
    ]
  }
];
