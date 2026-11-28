/**
 * Typed content for the handoff homepage and retail-checkout case study.
 * Copy is taken from design_handoff_portfolio (README + HTML references).
 */

export type ThemeName = "dark" | "light";
export type ProjectSort = "recent" | "impact";
export type ProjectFilter =
  | "All"
  | "Computer Vision"
  | "GenAI"
  | "Robotics"
  | "Software";

export const THEME_STORAGE_KEY = "portfolio-theme";

export const PROJECT_FILTERS: ProjectFilter[] = [
  "All",
  "Computer Vision",
  "GenAI",
  "Robotics",
];

export interface HandoffStat {
  value: string;
  label: string;
}

export interface HandoffProject {
  id: string;
  title: string;
  date: string;
  featured?: boolean;
  tags: Array<Exclude<ProjectFilter, "All">>;
  blurb: string;
  problem: string;
  approach: string;
  result: string;
  stack: string[];
  sourceHref: string | null;
  caseStudyHref: string | null;
  impact: number;
  highlight?: "research";
}

export interface HandoffPrinciple {
  title: string;
  text: string;
}

export interface HandoffExperience {
  period: string;
  role: string;
  org: string;
  bullets: string[];
}

export interface HandoffSkillGroup {
  title: string;
  items: string[];
}

export interface HandoffResearchInterest {
  title: string;
  text: string;
  question: string;
  relatedProjects: string[];
}

export interface HandoffAchievement {
  mark: string;
  category: string;
  text: string;
}

export interface CaseStudyObjective {
  title: string;
  text: string;
}

export interface CaseStudyImprovement {
  from: string;
  to: string;
}

export interface CaseStudyFigure {
  src: string;
  alt: string;
  caption: string;
  contain?: boolean;
  aspect?: string;
}

export interface CaseStudyPipelineStep {
  mark: string;
  title: string;
  text: string;
}

export interface CaseStudyAssumption {
  title: string;
  text: string;
}

export const handoffProfile = {
  name: "Moneeb Hussain",
  mark: "MH",
  eyebrow:
    "Computer Vision · Perception Reliability · Multimodal AI · Intelligent Automation",
  statement:
    "Building vision systems that stay reliable when the real world changes.",
  lead: "I'm a mechatronics engineer and senior software engineer studying how reliably vision models perform when sensing conditions shift, such as a new camera, new lighting or a different resolution. I built a vision-driven checkout system on real conveyor hardware, then ran studies on camera recapture, resolution shift, and product identification with vision-language models. My current focus is whether a model's feature-space margins can reveal that it is about to fail, while its accuracy still looks fine.",
  email: "moneebhussain539@gmail.com",
  phone: "+92 (321) 469-4262",
  phoneHref: "tel:+923214694262",
  github: "https://github.com/Moneeb-Hussain",
  linkedin: "https://www.linkedin.com/in/moneebhussain112/",
  resumeHref: "/assets/Moneeb-Hussain-Resume.pdf",
  resumeDownloadName: "Moneeb-Hussain-Resume.pdf",
  headshotSrc: "/assets/headshot.png",
  headshotAlt: "Portrait of Moneeb Hussain",
  footerHeading: "Let's talk research.",
  footerLead:
    "I work on computer vision and perception reliability and am open to graduate research opportunities and research collaborations.",
  copyright: "© 2026 Moneeb Hussain",
} as const;

export const CONTACT_FORM = {
  nameLabel: "Name",
  namePlaceholder: "Your full name",
  emailLabel: "Email",
  emailPlaceholder: "your@email.com",
  linkedinLabel: "LinkedIn Profile (Optional)",
  linkedinPlaceholder: "https://linkedin.com/in/yourprofile",
  messageLabel: "Message",
  messagePlaceholder:
    "Tell me about your project, opportunity, or idea...",
  submit: "Send Message",
  sending: "Sending...",
  success: "Sent. I will reply to the email you entered.",
  error: "Could not send. Email me directly instead.",
} as const;

export const handoffNav = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#achievements", label: "Achievements" },
  { href: "/#contact", label: "Contact" },
] as const;

export const STATS: HandoffStat[] = [
  { value: "7+", label: "International hackathons" },
  {
    value: "Top 5%",
    label: "GenAI Program by Pak Angels USA & PEC Pakistan",
  },
  {
    value: "5+",
    label: "Years of professional engineering experience",
  },
  { value: "500+", label: "Learners mentored at iCodeGuru" },
  { value: "Top 3%", label: "HackerRank Orchestrate, 12,885 entrants" },
  { value: "98.78%", label: "Detection accuracy, Retail Checkout" },
];

export const PROJECTS: HandoffProject[] = [
  {
    id: "retail-checkout",
    featured: true,
    highlight: "research",
    title: "Automatic Retail Checkout V-3",
    date: "2020 – 2021 · Senior Thesis",
    tags: ["Computer Vision", "Robotics"],
    blurb:
      "Barcode-free retail checkout that detects, counts, and bills products in under a second.",
    problem:
      "Manual barcode scanning bottlenecks checkout lines. The goal: identify retail items and generate a bill without a barcode scanner or a skilled operator.",
    approach:
      "Trained YOLOv4-tiny on 3,500 conveyor frames across 70 classes. Replaced V-2's laser stop with a virtual counting line so the belt stays running, built a rotary indexer to capture new SKUs, and wired OpenCV inference to a Tkinter GUI and HP LaserJet.",
    result:
      "98.78% detection accuracy in controlled testing. Checkout time per item dropped from ~4s to under 1s, with multiple products now detectable on a running conveyor instead of one at a time.",
    stack: [
      "Python",
      "OpenCV",
      "YOLOv4-tiny",
      "Darknet",
      "Arduino Uno",
      "NEMA 17 Stepper",
    ],
    sourceHref: "https://github.com/Moneeb-Hussain",
    caseStudyHref: "/retail-checkout",
    impact: 13,
  },
  {
    id: "camera-robust-recognition",
    featured: true,
    title: "Camera-Robust Product Recognition",
    date: "Sep 2026 – Present",
    tags: ["Computer Vision"],
    blurb:
      "CLIP product recognition under real capture distortions, comparing learned augmentations with fixed ones.",
    problem:
      "A classifier that looks strong on synthetic distortion can still drop when the same product is recaptured on a phone.",
    approach:
      "Adapted TIACam learned distortions into a CLIP classifier with adversarial training and a text-anchoring loss, then compared that setup with fixed augmentation and zero-shot CLIP on Freiburg Groceries.",
    result:
      "67% accuracy vs 58% (fixed aug.) and 29% (zero-shot) on 988 moderately distorted images. On 25 phone recaptures, fixed augmentation led 76% vs 68%, while a feature-space margin gap stayed hidden by accuracy: about 71% (learned) vs 39% (fixed).",
    stack: [
      "Python",
      "PyTorch",
      "CLIP",
      "Google Colab",
      "Adversarial Augmentation",
      "Feature-Space Analysis",
    ],
    sourceHref: "https://github.com/Moneeb-Hussain/camera-robust-recognition",
    caseStudyHref: null,
    impact: 14,
  },
  {
    id: "aerial-landuse",
    featured: true,
    title: "Aerial Land-Use Classification under Resolution Shift",
    date: "Sep 2026",
    tags: ["Computer Vision"],
    blurb:
      "ResNet-50 transfer-learning study of how aerial land-use accuracy collapses when pixel size changes.",
    problem:
      "A land-use model trained at one satellite resolution can fail when the same classes appear at a coarser ground sample distance.",
    approach:
      "Benchmarked four ResNet-50 transfer-learning strategies across simulated 0.3 to 4.8 m resolutions, from UC Merced to EuroSAT RGB, including random pixel-size training and few-shot fine-tuning on real tiles.",
    result:
      "Random pixel-size training cut simulated accuracy loss to 25 points, vs 66 to 75 for other strategies. Simulated 4.8 m still reached 80%, while real EuroSAT tiles sat at 27 to 32% (chance 20%). Five to ten labeled tiles per class recovered most of that gap.",
    stack: [
      "Python",
      "PyTorch",
      "ResNet-50",
      "Transfer Learning",
      "Data Augmentation",
      "Remote Sensing",
    ],
    sourceHref:
      "https://github.com/Moneeb-Hussain/aerial-landuse-resolution-shift",
    caseStudyHref: null,
    impact: 12,
  },
  {
    id: "regionalpack-vlm",
    featured: true,
    title: "RegionalPack-VLM",
    date: "Oct 2026",
    tags: ["Computer Vision", "GenAI"],
    blurb:
      "Small-scale study of whether a vision-language model can read packaging yet still miss the product line.",
    problem:
      "A model can transcribe text on a pack and still fail to name the specific product, which matters for retail recognition outside a closed catalog.",
    approach:
      "Released a 60-image benchmark of 20 retail products and evaluated Qwen3-VL-2B on 180 prompts covering product identification, multilingual OCR, and categorization, with reproducible scoring and error analysis.",
    result:
      "Hugging Face dataset passed 500 downloads as of Nov 2026. Frozen scoring matched 13 of 18 products; post-hoc review reached 15 of 18. The main finding is a reading vs recognition gap, not a leaderboard claim.",
    stack: [
      "Python",
      "PyTorch",
      "Hugging Face Transformers",
      "Qwen3-VL",
      "OCR",
    ],
    sourceHref: "https://github.com/Moneeb-Hussain/RegionalPack-VLM",
    caseStudyHref: null,
    impact: 12,
  },
  {
    id: "surface-dance",
    featured: true,
    title: "Surface Dance",
    date: "Nov 2026 · NASA Space Apps",
    tags: ["Computer Vision"],
    blurb:
      "SAR surface-change visualization on NISAR imagery, including open-water detection and polarization views.",
    problem:
      "Optical satellites cannot see the surface through clouds or at night, so radar is what remains for tracking water and land change.",
    approach:
      "Implemented Otsu-based open-water detection on NISAR SAR imagery, computed water area in km2, and compared HH/HV polarization plus radar backscatter to map surface change.",
    result:
      "Shipped as a NASA Space Apps Challenge prototype for interactive SAR comparison. Radar change alone does not name the cause, which the writeup treats as an open question.",
    stack: [
      "Python",
      "SAR",
      "NISAR",
      "Geospatial Analysis",
      "Remote Sensing",
    ],
    sourceHref:
      "https://github.com/Moneeb-Hussain/NISAR-Satellite-Radar-Change-Detection-and-Visualization",
    caseStudyHref: null,
    impact: 11,
  },
  {
    id: "heatlens",
    featured: true,
    title: "HeatLens",
    date: "Sep 2026 · Hackathon",
    tags: ["GenAI", "Computer Vision"],
    blurb:
      "Maps street-level photos to real air-temperature differences to prioritize urban canopy investment.",
    problem:
      "Satellite land-surface temperature misses what pedestrians actually feel at street level, and cities need a street-view signal to target tree-canopy investment.",
    approach:
      "Ran SegFormer over street photos to extract canopy, asphalt, sky, and building fractions, then fit °C-per-canopy coefficients against FortyGuard’s 2m air ΔT readings.",
    result:
      "Ranked streets by projected ΔT drop if canopy coverage rises toward 40%, shipped as a live web app for city planners.",
    stack: [
      "Python",
      "PyTorch",
      "HuggingFace",
      "SegFormer",
      "FastAPI",
      "Next.js",
      "Mapillary API",
    ],
    sourceHref: "https://github.com/Moneeb-Hussain",
    caseStudyHref: null,
    impact: 10,
  },
  {
    id: "livestock-ai",
    featured: true,
    title: "Livestock AI",
    date: "May 2026 · Hackathon · Team Lead",
    tags: ["GenAI", "Robotics"],
    blurb:
      "Multimodal triage assistant guiding under-resourced farmers through livestock health issues.",
    problem:
      "Farmers in under-resourced regions lack fast, reliable access to veterinary guidance when livestock show signs of illness.",
    approach:
      "Led a team building multimodal triage across symptom chat, photo observations, and voice input, with structured AI outputs carrying severity labels and safety validation before any care advice.",
    result:
      "Shipped a live triage app with case history and outbreak reporting, including a vet-escalation path for high-severity cases. Guidance only - not a veterinary diagnosis.",
    stack: [
      "Next.js",
      "FastAPI",
      "Supabase",
      "Groq",
      "Gemini Vision",
      "OpenStreetMap",
    ],
    sourceHref: "https://github.com/Moneeb-Hussain/livestock-ai-assistant",
    caseStudyHref: null,
    impact: 9,
  },
  {
    id: "aegisops-ai",
    featured: true,
    title: "AegisOps AI - Digital Hospital Command Center",
    date: "Hackathon · AI/ML Engineer",
    tags: ["GenAI"],
    blurb:
      "Hospital operations prototype that scores urgency, tracks resources, and requires human approval before any action.",
    problem:
      "Hospital operations teams juggle beds, staff, and incoming case urgency without a single view that ranks what needs attention first.",
    approach:
      "Built FastAPI urgency scoring and OpenAI recommendations with confidence plus alternatives, wired to a React command-center UI and Supabase. Every recommendation sits behind human approve/override, with a rule-based fallback if the AI service is down.",
    result:
      "Hackathon prototype validated on simulated scenarios - decision support only, no diagnosis, no real patient data, no clinical deployment.",
    stack: ["FastAPI", "React", "Tailwind CSS", "Supabase", "OpenAI", "Render"],
    sourceHref:
      "https://github.com/Moneeb-Hussain/real-time-hospital-intelligence-platform",
    caseStudyHref: null,
    impact: 12,
  },
  {
    id: "firstcheck-ai",
    featured: true,
    title: "FirstCheck AI - VC Brain",
    date: "Hack-Nation · VC Brain Hackathon",
    tags: ["GenAI"],
    blurb:
      "Evidence-grounded venture screening that labels each pitch-deck claim as supported, contradicted, or unverifiable.",
    problem:
      "Early-stage screening means reading founder materials, filings, and market context at volume - slow and inconsistent when done by hand.",
    approach:
      "Architected a claim-level verification pipeline, then an adversarial re-check and an LLM-free, auditable decision brief, keeping the final call with a human.",
    result:
      "Hackathon research prototype of a trust-oriented screening pipeline. Not investment advice; no customers or production deployment claimed.",
    stack: ["Next.js", "FastAPI", "SQLite", "OpenAI", "Multi-agent pipeline"],
    sourceHref: "https://github.com/Moneeb-Hussain/venture-intelligence",
    caseStudyHref: null,
    impact: 11,
  },
  {
    id: "pakai-capital",
    title: "PakAI Capital",
    date: "Hackathon · AI Systems Developer",
    tags: ["GenAI"],
    blurb:
      "LLM agents that specialize in market, filings, news, macro, and risk data for Pakistan Stock Exchange research.",
    problem:
      "PSX research is split across market data, filings, news, macro, and risk - hard to assemble into one view under time pressure.",
    approach:
      "Built a hackathon prototype where each LLM agent owns one data domain and the outputs are combined into a single research picture of listed activity.",
    result:
      "Research prototype for synthesizing a PSX research view. Not financial advice.",
    stack: ["Next.js", "FastAPI", "Python", "LLM Agents"],
    sourceHref:
      "https://github.com/abdulrehman-work/psx-ai-trading-agents-hackathon",
    caseStudyHref: null,
    impact: 8,
  },
  {
    id: "hackerrank-orchestrate",
    title: "HackerRank Orchestrate - Terminal Triage Agent",
    date: "May 2026 · Competition",
    tags: ["GenAI"],
    blurb:
      "Terminal agent that triages support-style tickets across multiple corpora.",
    problem:
      "Support-style tickets arrive across different corpora and need consistent triage without a heavyweight UI.",
    approach:
      "Designed a terminal agent that routes and triages tickets across HackerRank, Claude, and Visa-related corpora for the Orchestrate competition.",
    result:
      "Finished top 3% worldwide of 12,885, triaging HackerRank, Anthropic, and Visa support tickets.",
    stack: ["Python", "LLM Agents", "Terminal Tooling"],
    sourceHref: null,
    caseStudyHref: null,
    impact: 7,
  },
  {
    id: "esgtree",
    title: "ESGTree - Sustainability Reporting Platform",
    date: "Septem Systems · Production",
    tags: ["Software"],
    blurb:
      "Production ESG data-collection and reporting platform, described without client-identifying detail.",
    problem:
      "Organisations need a structured way to collect ESG data and turn it into reports without a one-off spreadsheet process.",
    approach:
      "Built the full-stack reporting platform at Septem Systems: Nuxt 2 / Vuex on the client, Node.js APIs, and MySQL for persistence.",
    result:
      "Shipped as a production client engagement. Case details stay sanitised.",
    stack: ["Nuxt 2", "Vuex", "Node.js", "MySQL"],
    sourceHref: null,
    caseStudyHref: null,
    impact: 6,
  },
  {
    id: "unodc-workflow",
    title: "MLA & Extradition Workflow Platform",
    date: "Jun 2024 – Jan 2026 · Septem Systems",
    tags: ["Software"],
    blurb:
      "Case-management workflow for cross-border legal assistance requests, described at system level only.",
    problem:
      "Mutual legal assistance and extradition requests need a structured path across teams, without leaking case records into a public writeup.",
    approach:
      "Built the workflow platform as a full-stack developer: TypeScript, NestJS, Vue 3, Pinia, Vuetify, and MySQL.",
    result:
      "Production client engagement at Septem Systems. Process detail and case records are not published.",
    stack: ["TypeScript", "NestJS", "Vue 3", "Pinia", "Vuetify", "MySQL"],
    sourceHref: null,
    caseStudyHref: null,
    impact: 5,
  },
  {
    id: "smart-interview-coach",
    title: "Smart Interview Coach",
    date: "Nov 2023 – Feb 2024 · Septem Systems",
    tags: ["Software"],
    blurb:
      "Interview-practice app covering question banks, session tracking, and feedback flows.",
    problem:
      "Candidates preparing for technical interviews need a structured place to practice questions and review how a session went.",
    approach:
      "Built the full-stack tool at Septem Systems with React, Ant Design, Redux, NestJS, and MySQL.",
    result:
      "Internal interview-preparation product covering banks, sessions, and feedback.",
    stack: ["TypeScript", "React", "Ant Design", "Redux", "NestJS", "MySQL"],
    sourceHref: null,
    caseStudyHref: null,
    impact: 4,
  },
  {
    id: "industrial-asrs",
    title: "Industrial ASRS Commissioning",
    date: "Aug 2021 – Aug 2023 · Style Textile",
    tags: ["Robotics"],
    blurb:
      "Plant-floor commissioning of an automated storage and retrieval system.",
    problem:
      "An automated warehouse only works if PLC logic, I/O, and electrical control stay in agreement during commissioning and live faults.",
    approach:
      "Analyzed PLC logic, electrical schematics, and I/O behavior; validated hardware-control integration during ASRS deployment and handled emergency electrical/control maintenance.",
    result:
      "Commissioned and maintained the ASRS on the plant floor at Style Textile.",
    stack: [
      "PLC Programming",
      "Electrical Schematics",
      "I/O Troubleshooting",
      "ASRS",
      "Industrial Automation",
    ],
    sourceHref: null,
    caseStudyHref: null,
    impact: 3,
  },
  {
    id: "line-following-robot",
    title: "Line Following Robot",
    date: "UET Lahore · Competition",
    tags: ["Robotics"],
    blurb:
      "Autonomous line-following robot built for an institutional robotics competition.",
    problem:
      "The robot had to track a line reliably using onboard sensing, not a remote driver.",
    approach:
      "Combined sensor feedback with closed-loop motor control on an embedded platform.",
    result:
      "Winner, Line Following Robot, institutional robotics competitions.",
    stack: ["Embedded Systems", "Sensor Integration", "Motor Control"],
    sourceHref: null,
    caseStudyHref: null,
    impact: 2,
  },
  {
    id: "robowars",
    title: "Combat Robots",
    date: "UET Lahore · Competition",
    tags: ["Robotics"],
    blurb:
      "Combat robot built for an institutional robotics competition.",
    problem:
      "A combat platform has to drive, survive contact, and stay controllable under impact.",
    approach:
      "Built and piloted the robot covering mechanical design, drive control, and durability.",
    result: "Winner, Combat Robots, institutional robotics competitions.",
    stack: ["Embedded Systems", "Motor Control", "Mechanical Design"],
    sourceHref: null,
    caseStudyHref: null,
    impact: 1,
  },
];

export const PRINCIPLES: HandoffPrinciple[] = [
  {
    title: "Bound the problem, then test the boundary",
    text: "The retail-checkout thesis worked because the fixed rig and lighting bounded the problem. My later projects ask what happens when that boundary moves: distorted phone captures of products, and aerial images at a different resolution than the model was trained on.",
  },
  {
    title: "State the limits as clearly as the results",
    text: "A controlled-lab accuracy figure is not a real-world benchmark. The checkout writeup lists its assumptions (occlusion, catalog closure, packaging orientation) next to the 98.78% number. My aerial study reports its 27-32% accuracy on real EuroSAT tiles (chance is 20%) right next to its simulated gains.",
  },
  {
    title: "Find out what the model is actually getting wrong",
    text: "One accuracy number can hide where a model breaks. In RegionalPack-VLM, Qwen3-VL-2B read the label text correctly but still identified the wrong product. Scoring reading and recognition separately showed that the gap was in recognition.",
  },
  {
    title: "Keep a human on consequential decisions",
    text: "Livestock AI sends every high-severity case to a vet before advice reaches a farmer. FirstCheck flags each claim as supported, contradicted or unverifiable, and a person makes the final call. Decision support should inform judgment, not replace it.",
  },
];

export const EXPERIENCE: HandoffExperience[] = [
  {
    period: "Oct 2026 – Nov 2026",
    role: "Section Leader",
    org: "Stanford Code in Place · Remote, Stanford, USA",
    bullets: [
      "Section Leader for Code in Place X and Probability for AI, reaching 10,000+ learners across 190 countries.",
      "Delivered weekly sections on probabilistic reasoning behind ML, adapted from Stanford's flagship CS109.",
      "Led CS106A-inspired sections on programming methodology and algorithmic problem-solving.",
      "Ran hands-on sessions on MLE, neural network training, adversarial attacks, and model calibration analysis.",
    ],
  },
  {
    period: "Aug 2026 – Sep 2026",
    role: "Leadership Fellowship",
    org: "Aspire Institute · Aspire Leaders Program · Founded by Harvard Business School faculty",
    bullets: [
      "Completed 40 hours of global leadership training in critical thinking, communication, and social impact.",
    ],
  },
  {
    period: "Oct 2025 – Present",
    role: "Trainer & Moderator",
    org: "iCodeGuru · Remote, Silicon Valley, USA",
    bullets: [
      "Mentored 500+ underprivileged learners, teaching Python, OS, DSA, AI, and ML in live bootcamps.",
      "Delivered 3 MATLAB/Simulink workshops on PID control, robustness, sensor noise, and measurement delays.",
      "Led a 90-minute workshop, Why Vision Models Fail on Real-World Images, on feature-space robustness.",
    ],
  },
  {
    period: "Oct 2023 – Present",
    role: "Senior Software Engineer",
    org: "Septem Systems · Lahore, Pakistan",
    bullets: [
      "Developed and deployed production software end to end, from interface to backend services and cloud deployment.",
      "Cut API latency by 69% (3.9s to 1.2s) by diagnosing bottlenecks and redesigning database queries and legacy code.",
      "Resolved urgent production issues, mentored interns, and was recognized as Employee of the Quarter.",
    ],
  },
  {
    period: "Aug 2021 – Aug 2023",
    role: "Mechatronics Engineer",
    org: "Style Textile Pvt. Ltd. · Lahore, Pakistan",
    bullets: [
      "Diagnosed automation faults by tracing PLC logic, electrical schematics, and I/O signals.",
      "Validated hardware-control integration during ASRS warehouse automation commissioning and deployment.",
    ],
  },
];

export const SKILL_GROUPS: HandoffSkillGroup[] = [
  {
    title: "Machine Learning",
    items: [
      "PyTorch",
      "Hugging Face",
      "Transfer Learning",
      "Data Augmentation",
      "Robustness Evaluation",
    ],
  },
  {
    title: "Computer Vision",
    items: [
      "OpenCV",
      "YOLO",
      "CLIP",
      "SegFormer",
      "Vision-Language Models",
      "Object Detection",
      "Image Annotation",
    ],
  },
  {
    title: "Generative & Multimodal AI",
    items: ["Multimodal AI", "LLM Agents", "Multi-Agent Systems"],
  },
  {
    title: "Programming",
    items: [
      "Python",
      "MATLAB",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "JavaScript",
      "TypeScript",
    ],
  },
  {
    title: "Robotics & Control",
    items: [
      "ROS",
      "Simulink",
      "Arduino",
      "PLC",
      "Control Systems",
      "Sensor/Actuator Integration",
    ],
  },
  {
    title: "Software & Cloud",
    items: [
      "FastAPI",
      "Node.js",
      "React",
      "REST APIs",
      "SQL",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "GCP",
      "CI/CD",
      "Git",
    ],
  },
];

export const RESEARCH_INTERESTS: HandoffResearchInterest[] = [
  {
    title: "Robustness under capture shift",
    text: "Accuracy that looks strong in-domain can hide a drop after phone recapture, resolution change, or packaging the model has not seen. I keep measuring that gap instead of treating a lab score as the story.",
    question:
      "When does a feature-space failure show up before top-1 accuracy does, and what training actually closes that gap?",
    relatedProjects: [
      "Camera-Robust Product Recognition",
      "Aerial Land-Use Classification under Resolution Shift",
      "RegionalPack-VLM",
    ],
  },
  {
    title: "Resource-aware computer vision",
    text: "Object detection and perception pipelines that stay accurate under real hardware constraints: limited compute, fixed cameras, and tight per-item time budgets, rather than assuming a GPU-rich deployment.",
    question:
      "How much accuracy can a small, edge-deployable detector recover through better data curation instead of a bigger model?",
    relatedProjects: ["Automatic Retail Checkout V-3"],
  },
  {
    title: "Classical and learned vision together",
    text: "The checkout pipeline relied on lighting control, fixed geometry and classical preprocessing (edge detection, orientation correction) before the detector ever saw an image. I want to understand how much of that structure a learned model can replace, and where it still can't.",
    question:
      "Where does classical computer vision still beat an end-to-end learned pipeline in a constrained physical setup?",
    relatedProjects: [
      "Automatic Retail Checkout V-3",
      "Aerial Land-Use Classification under Resolution Shift",
    ],
  },
  {
    title: "Reliable multimodal AI",
    text: "Systems that combine text, vision, and voice input to make structured, safety-checked decisions, and that route uncertain or high-severity cases to a human instead of guessing.",
    question:
      "How should severity labels and escalation paths in a triage system be tested for reliability, rather than assumed to work?",
    relatedProjects: [
      "Livestock AI Assistant",
      "FirstCheck",
      "RegionalPack-VLM",
    ],
  },
];

export const ACHIEVEMENTS: HandoffAchievement[] = [
  {
    mark: "01",
    category: "Teaching",
    text: "Section Leader, Stanford Code in Place X and Probability for AI (10,000+ learners, 190 countries).",
  },
  {
    mark: "02",
    category: "Competition Win",
    text: "Winner, Harvard CS50x Puzzle Day, perfect 10/10 score as Team Lead.",
  },
  {
    mark: "03",
    category: "Global Ranking",
    text: "Top 8% worldwide among 220+ teams, CodeSprint, hosted by UCLA.",
  },
  {
    mark: "04",
    category: "Global Ranking",
    text: "Top 3% worldwide of 12,885 in HackerRank Orchestrate, triaging HackerRank, Anthropic, and Visa support tickets.",
  },
  {
    mark: "05",
    category: "Honour",
    text: "Pre-Finalist and Special Honour recipient, International Computer Science Competition 2026.",
  },
  {
    mark: "06",
    category: "Robotics",
    text: "Winner, Line Following Robot and Robot Combat at inter-university robotics competitions.",
  },
  {
    mark: "07",
    category: "Program",
    text: "Top 5% performer, GenAI Program by Pak Angels USA & PEC Pakistan.",
  },
  {
    mark: "08",
    category: "Leadership",
    text: "Team Lead, 5+ international AI hackathons.",
  },
  {
    mark: "09",
    category: "Fellowship",
    text: "Aspire Leaders Program, Aspire Institute. Founded by Harvard Business School faculty. 40 hours of global leadership training.",
  },
  {
    mark: "10",
    category: "Fellowship",
    text: "Stanford-Funded Fellowship with Honors.",
  },
  {
    mark: "11",
    category: "Certification",
    text: "IELTS Academic, CEFR C1.",
  },
];

export const EDUCATION = {
  school: "University of Engineering and Technology, Lahore",
  degree: "BS, Mechatronics & Control Engineering",
  tools:
    "Coursework: Computer Programming, Intelligent Systems, Probability and Statistics, Embedded Systems.",
  years: "2017 – 2021",
  cgpa: "CGPA 3.16 / 4.0",
} as const;

export const RETAIL_CASE_STUDY = {
  eyebrow: "Case Study · Senior Thesis · AI & Robotics Lab, UET Lahore",
  title: "Automatic Retail Checkout V-3",
  lead: "A barcode-free checkout system that detects, counts, and bills retail products from a conveyor-mounted camera. No scanner. No cashier.",
  meta: [
    { label: "Role", value: "Vision & ML lead, hardware co-design" },
    { label: "Team", value: "Moneeb Hussain, Arbaz Ch., Khawaja Daniyal" },
    { label: "Advisor", value: "Muhammad Rzi Abbas" },
  ],
  figures: {
    hardware: {
      src: "/images/projects/retail-checkout/hardware-setup.png",
      alt: "Green conveyor belt with a wooden capture hood, laptop on top, and an HP LaserJet printer beside the rig.",
      caption:
        "The V-3 rig in the lab: motorised conveyor, wooden hood with LED lighting, control laptop, and HP LaserJet for printed bills.",
      aspect: "4 / 3",
    },
    team: {
      src: "/images/projects/retail-checkout/thesis-team.jpg",
      alt: "Three thesis teammates standing beside the conveyor in the AI and Robotics Lab at UET Lahore.",
      caption:
        "Thesis team at the AI & Robotics Lab, UET Lahore, with the conveyor at left. Photo: AKS UET Photography Society.",
      aspect: "16 / 10",
    },
    virtualLine: {
      src: "/images/projects/retail-checkout/virtual-line-counting.png",
      alt: "Webcam frame with a green virtual counting line. An SMD bulb is labeled above the line and a Mayfair Care pack is crossing it.",
      caption:
        "The counting trick. A green virtual line sits across the frame. When a box crosses it, that SKU is counted once. The belt never stops.",
      aspect: "4 / 3",
    },
    detection: {
      src: "/images/projects/retail-checkout/detection-multi.png",
      alt: "YOLOv4-tiny bounding boxes on several biscuit, tea, and snack packs at once on the conveyor.",
      caption:
        "Multi-product detection on a running belt. V-3 no longer needed a single, centered item the way V-2 did.",
      aspect: "4 / 3",
    },
    billing: {
      src: "/images/projects/retail-checkout/gui-billing.png",
      alt: "Tkinter GUI with live product detections on the left and a five-line bill totaling 445 on the right.",
      caption:
        "Tkinter billing view: live detections on the left, running line items and total on the right, Checkout and QUIT at the bottom.",
      aspect: "16 / 9",
    },
    labelimg: {
      src: "/images/projects/retail-checkout/labelimg.png",
      alt: "LabelImg with bounding boxes on four snack packs on the conveyor.",
      caption:
        "Every training frame was labeled by hand in LabelImg, on the same conveyor the detector would later see.",
      aspect: "16 / 9",
    },
    labelimgBoxes: {
      src: "/images/projects/retail-checkout/labelimg-boxes.png",
      alt: "LabelImg class list and file list for conveyor-captured product images.",
      caption:
        "Class list and capture folder for the custom set: about 3,500 frames across 70 retail classes.",
      aspect: "16 / 9",
    },
    indexer: {
      src: "/images/projects/retail-checkout/rotary-indexer.png",
      alt: "Rotary indexer: a round aluminum plate on a black frame with a stepper motor housing.",
      caption:
        "Rotary indexer for new SKUs, not for checkout. Aluminum plate, angle-iron frame, NEMA 17 stepper. Turn, photograph, label, retrain.",
      aspect: "16 / 10",
    },
    circuit: {
      src: "/images/projects/retail-checkout/indexer-circuit.png",
      alt: "Circuit diagram of an Arduino Uno wired to a stepper driver and NEMA 17 motor, powered at 8 to 32 volts, 2 amps.",
      caption:
        "Thesis Figure 28. Arduino Uno, stepper driver, and NEMA 17 wiring for the indexer. Supply: 8-32 V, 2 A.",
      contain: true,
      aspect: "4 / 3",
    },
  } satisfies Record<string, CaseStudyFigure>,
  heroStats: [
    { value: "98.78%", label: "Lab detection accuracy" },
    { value: "4s → <1s", label: "Per-item checkout time" },
    { value: "3,500 / 70", label: "Training images / classes" },
  ] satisfies HandoffStat[],
  problem: [
    "Supermarket checkout still runs on barcodes. An operator finds each code by hand and hovers a scanner over it. It works, but it is slow, and every extra second in the queue compounds at scale.",
    "The brief we set: identify retail items and generate a bill without a barcode scanner or a skilled operator. Faster checkouts, less dependence on trained staff.",
  ],
  objectives: [
    {
      title: "Object identification",
      text: "Name retail items from a camera, with no barcode in the loop.",
    },
    {
      title: "Autonomy",
      text: "Cut the need for a trained operator at the till.",
    },
    {
      title: "Time saving",
      text: "Bring per-item checkout time down from roughly four seconds.",
    },
    {
      title: "Extensibility",
      text: "Add a new product without rebuilding the whole dataset from scratch.",
    },
  ] satisfies CaseStudyObjective[],
  approachIntro:
    "V-3 replaces the barcode with a camera and a detector. Products ride a lit conveyor. YOLOv4-tiny names them. A virtual green line counts them. A desktop GUI prints the bill.",
  pipeline: [
    {
      mark: "01",
      title: "Conveyor",
      text: "Items ride a running belt under a wooden hood with LED lighting.",
    },
    {
      mark: "02",
      title: "Camera",
      text: "A fixed Logitech C310 looks down from inside the hood.",
    },
    {
      mark: "03",
      title: "Detect",
      text: "YOLOv4-tiny (Darknet) draws a box and class name on each SKU.",
    },
    {
      mark: "04",
      title: "Count",
      text: "A virtual green line counts an item once as its box crosses. The belt stays moving.",
    },
    {
      mark: "05",
      title: "Bill",
      text: "Tkinter tallies prices and prints the receipt on an HP LaserJet.",
    },
  ] satisfies CaseStudyPipelineStep[],
  countingInsight:
    "V-2 used a laser trigger that halted the belt for about three seconds so one centered item could be photographed. V-3 deleted that pause. Counting is a line in software. If the box crosses it, the SKU goes on the bill.",
  hardwareIntro:
    "The checkout path is mechanical only in the sense that a belt and a hood present a repeatable scene to the camera. The Arduino and stepper live on a separate machine: a rotary indexer used when a new product has to enter the catalog.",
  hardware: [
    "Green steel conveyor with a wooden capture hood, LED strip lighting, and a fixed Logitech C310 webcam.",
    "HP LaserJet beside the rig, driven from the billing GUI once Checkout is pressed.",
    "Rotary indexer (aluminum plate, angle iron, NEMA 17, iron rod and flexible coupling) to photograph new products for retraining. It is not what sequences items at checkout.",
  ],
  software: [
    "Custom set: about 3,500 conveyor frames, 70 classes, labeled in LabelImg on logo-visible faces only.",
    "YOLOv4-tiny on Darknet, chosen over full YOLOv4 so inference stayed under a second on lab hardware.",
    "OpenCV on the PC feeding a Tkinter GUI: live feed, running bill, Checkout, Quit, print.",
  ],
  v2Intro:
    "V-3's job was to drop the constraints that made the earlier prototype impractical on a real belt:",
  improvements: [
    {
      from: "One box at a time, centered on the belt",
      to: "Several boxes, placed anywhere on the belt",
    },
    {
      from: "Laser halt, about 3 seconds per item",
      to: "Virtual counting line, belt keeps running",
    },
    {
      from: "No path to add new products",
      to: "Indexer captures and labels new SKUs",
    },
    {
      from: "About 4 seconds per item",
      to: "Under 1 second, several items at once",
    },
  ] satisfies CaseStudyImprovement[],
  result: [
    "In controlled testing, each trained item ran the conveyor ten times. The system reached 98.78% detection accuracy across the 70 classes, and cut per-item checkout time from roughly four seconds to under one, while handling multiple products at once instead of a single center point.",
    "Read that number as a lab result under a closed catalog and controlled light, not as a supermarket benchmark.",
  ],
  resultHighlight: "98.78% detection accuracy",
  assumptions: [
    {
      title: "No stacking",
      text: "Items must not occlude each other. Overlap on the belt is already hard. Stacks were out of scope.",
    },
    {
      title: "Closed catalog",
      text: "Only the 70 trained classes are in play. An unknown SKU is not a graceful miss. It is outside the test.",
    },
    {
      title: "Logo facing the camera",
      text: "Training used the printed face of each pack. A blank or inverted face was not part of the evaluation.",
    },
  ] satisfies CaseStudyAssumption[],
  stack: [
    "Python",
    "OpenCV",
    "YOLOv4-tiny",
    "Darknet",
    "LabelImg",
    "Tkinter",
    "Arduino Uno",
    "NEMA 17",
    "Logitech C310",
    "HP LaserJet",
  ],
  ask: {
    title: "Questions about this system?",
    lead: "Happy to walk through the architecture, trade-offs, or limitations in detail.",
  },
  sourceHref: "https://github.com/Moneeb-Hussain",
} as const;
