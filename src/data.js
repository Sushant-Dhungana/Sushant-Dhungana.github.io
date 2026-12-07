// All portfolio content lives here, taken from the CV.
export const profile = {
  name: "Sushant Dhungana",
  roles: ["Full-Stack AI Engineer", "Backend & Cloud Engineer", "AI Systems Builder", "React Native Developer"],
  location: "Kathmandu, Nepal",
  email: "sushantdhungana29@gmail.com",
  github: "https://github.com/Sushant-Dhungana",
  linkedin: "https://www.linkedin.com/in/sushant-dhungana/",
  summary:
    "I build production software across healthcare, fintech and social-media automation — from medical-report OCR and quantized LLM inference to RAG pipelines, event-driven AWS backends and mobile apps. I care about systems that stay reliable under failure: queues, retries, idempotency and recovery.",
};

export const stats = [
  { value: "4", label: "Years shipping production code" },
  { value: "3", label: "Industries: health, fintech, social" },
  { value: "15+", label: "AWS services in production" },
  { value: "MSc", label: "Data Science (in progress)" },
];

export const skills = [
  { title: "AI & Agentic Systems", items: ["LLM apps", "RAG", "Embeddings", "Vector search", "MedGemma", "EmbeddingGemma", "Amazon Textract", "LangGraph", "OpenHands"] },
  { title: "Backend & Data", items: ["Python", "FastAPI", "SQLAlchemy", "Pydantic", "PostgreSQL", "Supabase", "OpenSearch", "Async workers"] },
  { title: "Frontend & Mobile", items: ["TypeScript", "React", "Next.js", "React Native", "Expo", "Redux Toolkit", "Three.js", "R3F", "WebGPU"] },
  { title: "Cloud & DevOps", items: ["Lambda", "S3", "SQS / SNS", "EC2", "CloudFront", "WAF", "KMS", "Terraform", "Docker", "GitHub Actions"] },
  { title: "Reliability & Security", items: ["Event-driven design", "Retries & recovery", "Idempotency", "Concurrency control", "JWT", "Row-Level Security", "IAM", "Encryption"] },
];

export const experience = [
  {
    company: "Himal AI Labs",
    role: "Full-Stack AI Engineer",
    period: "Dec 2025 – Present",
    place: "Kathmandu",
    points: [
      "Built an end-to-end medical intelligence pipeline: S3 uploads → Textract OCR → SQS/SNS → Python workers → quantized MedGemma inference → vector retrieval → persisted health insights.",
      "Implemented OpenSearch vector retrieval with EmbeddingGemma embeddings for context-aware medical RAG.",
      "Developed event-driven Lambda API and worker systems with bounded concurrency, retry policies, idempotency and stale-job recovery.",
      "Secured healthcare data with Supabase JWT, Row-Level Security, AWS KMS and PHI-aware design.",
      "Defined infrastructure in Terraform and shipped Docker + GitHub Actions CI/CD with smoke tests and environment promotion.",
      "Built NepalBolcha Dispatch and its operations dashboard, cutting AWS costs with queue-based background execution.",
    ],
  },
  {
    company: "Growfore Solution",
    role: "Software Engineer",
    period: "Nov 2023 – Dec 2025",
    place: "Pokhara",
    points: [
      "Engineered enterprise web applications with React, Redux and REST APIs.",
      "Designed reusable components and modular architecture for business workflows.",
      "Contributed to code reviews, debugging and collaborative delivery.",
    ],
  },
  {
    company: "Onvirotech Pvt. Ltd.",
    role: "Software Engineer / Frontend Developer",
    period: "Oct 2022 – Nov 2023",
    place: "Kathmandu",
    points: [
      "Developed reusable frontend features and API-integrated business modules.",
      "Contributed to frontend architecture, state workflows and code maintenance.",
    ],
  },
];

export const projects = [
  {
    name: "Swasthya AI",
    tag: "AI-Powered Healthcare Platform",
    stack: ["React Native", "FastAPI", "AWS", "MedGemma", "Three.js"],
    desc: "Upload medical reports, extract structured data via OCR and get AI-assisted health insights. Includes RAG over OpenSearch and an interactive 3D anatomy module built with React Three Fiber and WebGPU.",
  },
  {
    name: "NepalBolcha Dispatch",
    tag: "Social Media Automation",
    stack: ["AWS", "Queues", "Vector Search"],
    desc: "Write one post, publish to many platforms. Queue-based async publishing with retries and recovery, tag-based image similarity search, and optimized AWS usage to cut operating cost.",
  },
  {
    name: "arthaX",
    tag: "AI-Powered Fintech Platform",
    stack: ["React Native", "FastAPI", "PostgreSQL"],
    desc: "Personal and business finance: accounting, inventory, invoices and ledgers. Row-Level Security, ledger isolation, idempotency and request deduplication keep transactions consistent on flaky networks.",
  },
  {
    name: "NepalBolcha Ops Dashboard",
    tag: "Error Logging & Observability",
    stack: ["Next.js", "TypeScript", "Supabase", "Docker"],
    desc: "Centralized error monitoring with role-based admin access, access auditing, log search and filtering, summaries and data export. Shipped as a Next.js standalone Docker build.",
  },
  {
    name: "Krishi Care",
    tag: "Plant-Disease Diagnosis",
    stack: ["Computer Vision", "ML"],
    desc: "An AI-based diagnostic tool that identifies plant diseases from images.",
  },
  {
    name: "Motorcycle Price Prediction",
    tag: "Machine Learning Web App",
    stack: ["Python", "Scikit-learn", "Flask"],
    desc: "Predicts used motorcycle prices with a Scikit-learn model served through Flask.",
  },
];

export const education = [
  { school: "Tribhuvan University, School of Mathematical Sciences", degree: "Master's in Data Science", period: "Feb 2025 – Present" },
  { school: "Gandaki College of Engineering and Science", degree: "Bachelor of Software Engineering", period: "Aug 2017 – Sept 2022" },
];

export const award = "Runner-up, Innovative Idea Workshop — for building Bhatbhatey.";
