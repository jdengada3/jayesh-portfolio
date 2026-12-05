export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: string;
  period: string;
  duration: string;
  location: string;
  summary: string;
  highlights: string[];
  projects?: { name: string; description: string }[];
  tech: string[];
}

export interface SystemCaseStudy {
  id: string;
  title: string;
  category: "GenAI & RAG" | "Cloud & .NET" | "Healthcare" | "Document AI";
  company: string;
  impact: string;
  description: string;
  architecture: string[];
  tech: string[];
}

export interface PhilosophyPillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface PipelineStage {
  id: string;
  step: string;
  title: string;
  shortTitle: string;
  summary: string;
  components: string[];
  guardrails: string[];
  metrics: { label: string; value: string }[];
}

export const PROFILE = {
  name: "Jayesh Dengada",
  initials: "JD",
  role: "Senior AI Engineer & GenAI Architect",
  headline:
    "Senior AI Engineer | GenAI, RAG & Agentic AI | Azure OpenAI | .NET/C# | Python | Azure | 10+ Years",
  location: "Ahmedabad / Bengaluru, India",
  email: "jayesh.dengada8@gmail.com",
  phone: "+91 9998482281",
  linkedin: "https://www.linkedin.com/in/jdengada/",
  followers: "7,580+",
  experienceYears: "10+",
  targetRoles: ["GenAI Architect", "Staff AI Engineer", "Lead AI Engineer"],
  tagline:
    "Transforming Generative AI concepts into secure, observable, production-ready enterprise platforms.",
  about:
    "With 10+ years of engineering experience across enterprise architecture, full-stack .NET/Angular, cloud-native Azure systems, and applied AI, I look beyond the LLM to architect the complete AI ecosystem—from knowledge ingestion and hybrid retrieval to agent orchestration, LLM-as-a-Judge evaluation, and production observability.",
  philosophyQuote:
    "AI systems must be more than impressive demos. They must be secure by design, grounded in enterprise knowledge, measurable in quality, observable in production, and economically viable at scale.",
  stats: [
    { value: "10+", label: "Years Engineering" },
    { value: "7,580+", label: "LinkedIn Followers" },
    { value: "~70%", label: "Pipeline Perf Gain" },
    { value: "4", label: "Enterprise Domains" },
  ],
};

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    id: "genai",
    index: "01",
    title: "Production-Ready GenAI",
    subtitle: "RAG, Hybrid Search & Agentic Workflows",
    description:
      "End-to-end RAG pipelines, adaptive chunking, vector & hybrid search, embeddings, and multi-agent orchestration built with Azure OpenAI, Azure AI Foundry, Semantic Kernel, AutoGen, and Copilot Studio.",
    tags: ["Azure OpenAI", "Semantic Kernel", "AutoGen", "RAG"],
  },
  {
    id: "trustworthy",
    index: "02",
    title: "Trustworthy AI Engineering",
    subtitle: "Evaluation & Groundedness",
    description:
      "Systematic quality assurance using LLM-as-a-Judge, groundedness and relevance scoring, hallucination assessment, and continuous AI observability for regulated environments.",
    tags: ["LLM-as-a-Judge", "Groundedness", "AI Observability"],
  },
  {
    id: "enterprise",
    index: "03",
    title: "Enterprise Integration",
    subtitle: ".NET Core, APIs & Business Workflows",
    description:
      "Seamlessly embedding AI capabilities into mission-critical enterprise applications using .NET 8, C#, REST APIs, microservices, and Angular frontends.",
    tags: [".NET 8", "C#", "REST APIs", "Angular"],
  },
  {
    id: "event-driven",
    index: "04",
    title: "Event-Driven Architecture",
    subtitle: "Asynchronous & Loosely Coupled",
    description:
      "Resilient, high-throughput messaging architectures powered by Azure Service Bus, Pub/Sub patterns, topics, subscriptions, and decoupled background workers.",
    tags: ["Azure Service Bus", "Pub/Sub", "Microservices"],
  },
  {
    id: "cloud-native",
    index: "05",
    title: "Cloud-Native Delivery",
    subtitle: "Secure & Scalable Azure Platforms",
    description:
      "Production infrastructure leveraging Azure Container Apps, Azure Functions, Logic Apps, Azure AI Search, Cosmos DB, Blob Storage, and Key Vault.",
    tags: ["Azure Container Apps", "AI Search", "Cosmos DB", "Key Vault"],
  },
  {
    id: "operational",
    index: "06",
    title: "Operational Excellence",
    subtitle: "Latency, Cost & Reliability",
    description:
      "Obsessive focus on inference latency, token consumption, unit economics, distributed tracing, Application Insights monitoring, and graceful failure handling.",
    tags: ["Token Optimization", "App Insights", "Distributed Tracing"],
  },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "ingestion",
    step: "01",
    title: "Automated Knowledge Ingestion",
    shortTitle: "Ingestion",
    summary:
      "Event-driven ingestion pipelines process structured and unstructured enterprise documents (PDFs, clinical records, internal docs) with lifecycle tracking and access-control metadata.",
    components: [
      "Azure Blob Storage",
      "Azure Logic Apps",
      "Azure Functions",
      "OCR & Text Extraction",
    ],
    guardrails: [
      "RBAC & document-level ACL propagation",
      "Idempotent delta-sync & dead-letter queues",
    ],
    metrics: [
      { label: "Throughput", value: "High-Volume Async" },
      { label: "Data Formats", value: "PDF / HL7 / JSON" },
    ],
  },
  {
    id: "indexing",
    step: "02",
    title: "Chunking & Vector Indexing",
    shortTitle: "Embeddings",
    summary:
      "Domain-aware semantic chunking and embedding generation populate hybrid search indexes for fast, accurate knowledge retrieval across large-scale repositories.",
    components: [
      "Azure OpenAI Embeddings",
      "Azure AI Search",
      "Semantic Chunking",
      "Metadata Filtering",
    ],
    guardrails: [
      "Overlap & boundary preservation",
      "Tenant & role-based index filtering",
    ],
    metrics: [
      { label: "Search Mode", value: "Hybrid + Semantic" },
      { label: "Recall Focus", value: "Domain Grounded" },
    ],
  },
  {
    id: "retrieval",
    step: "03",
    title: "Hybrid Retrieval & Reranking",
    shortTitle: "Retrieval",
    summary:
      "Combines dense vector similarity, BM25 keyword precision, and semantic reranking to surface the most relevant enterprise context with minimal token bloat.",
    components: [
      "Vector + Keyword Fusion",
      "Semantic Reranker",
      "Context Compression",
      ".NET Core Web API",
    ],
    guardrails: [
      "Strict citation-source binding",
      "Pre-retrieval permission checks",
    ],
    metrics: [
      { label: "Precision", value: "Semantic Reranked" },
      { label: "Latency", value: "Sub-second Query" },
    ],
  },
  {
    id: "orchestration",
    step: "04",
    title: "Agentic Orchestration",
    shortTitle: "Agents",
    summary:
      "Multi-step reasoning, tool calling, and enterprise workflow execution orchestrated via Semantic Kernel, AutoGen, and .NET microservices.",
    components: [
      "Semantic Kernel",
      "AutoGen",
      "Azure AI Foundry",
      "Azure Service Bus",
    ],
    guardrails: [
      "Deterministic tool schemas & timeouts",
      "Human-in-the-loop escalation hooks",
    ],
    metrics: [
      { label: "Pattern", value: "Multi-Agent + Tools" },
      { label: "Integration", value: ".NET 8 + REST" },
    ],
  },
  {
    id: "evaluation",
    step: "05",
    title: "LLM-as-a-Judge & Observability",
    shortTitle: "Evaluation",
    summary:
      "Continuous evaluation of groundedness, relevance, and hallucination rates alongside token-cost telemetry and distributed tracing in production.",
    components: [
      "LLM-as-a-Judge",
      "Azure App Insights",
      "Token Cost Telemetry",
      "Distributed Tracing",
    ],
    guardrails: [
      "Automated groundedness & relevance gates",
      "Fallback routing & circuit breakers",
    ],
    metrics: [
      { label: "Quality Gate", value: "Groundedness Checked" },
      { label: "Governance", value: "Full Audit Trail" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "fnf",
    role: "Senior Software Engineer",
    company: "FNF India Private Limited",
    type: "Full-time",
    period: "Sep 2024 – Present",
    duration: "2 yrs 4 mos",
    location: "Bengaluru, Karnataka, India · Hybrid",
    summary:
      "Architected and led the implementation of an enterprise-grade Generative AI platform using Azure OpenAI, RAG, and Azure AI Search for secure, intelligent document Q&A.",
    highlights: [
      "Designed end-to-end RAG pipelines including document ingestion, chunking strategies, embedding generation, vector indexing, and response orchestration.",
      "Implemented semantic and hybrid search using embeddings within Azure AI Search across large-scale internal document repositories.",
      "Owned full-stack AI integration with scalable .NET Core Web APIs and Angular workflows.",
      "Built automated document processing pipelines with Azure Blob Storage and Azure Logic Apps for reliable unstructured dataset ingestion.",
      "Enforced enterprise readiness: access control, low-latency inference, cost optimization, and long-term maintainability.",
    ],
    tech: [
      "Azure OpenAI",
      "RAG",
      "Azure AI Search",
      "Embeddings",
      "Azure Logic Apps",
      ".NET Core",
      "Angular",
      "Azure Blob Storage",
      "SQL Server",
    ],
  },
  {
    id: "hansit",
    role: "Sr. Full Stack .NET Developer",
    company: "HansIT Serv Pvt Ltd",
    type: "Full-time",
    period: "Nov 2022 – Aug 2024",
    duration: "1 yr 10 mos",
    location: "Tirupati, Andhra Pradesh, India · Remote",
    summary:
      "Technical lead for enterprise cloud-native applications using .NET 8, Angular, and Azure microservices, owning backend, cloud, and integration architecture.",
    highlights: [
      "Architected modular microservice-based systems using .NET 8 for clean separation of concerns and horizontal scaling.",
      "Designed and integrated Azure App Services, Service Bus, Queues, Key Vault, App Insights, Cosmos DB, and Blob Storage.",
      "Implemented CI/CD pipelines and cloud observability to elevate deployment reliability and incident diagnosis.",
      "Partnered directly with stakeholders and clients to translate complex business requirements into resilient technical designs.",
    ],
    projects: [
      {
        name: "eCMS",
        description:
          "Architected a content management platform using .NET 8, Web API, MVC Core, Key Vault, and App Insights.",
      },
      {
        name: "Calpine Energy Solutions",
        description:
          "Led backend and cloud architecture for a high-throughput, event-driven energy platform using .NET 8, Angular, Service Bus, Queues, Cosmos DB, and Blob Storage.",
      },
    ],
    tech: [
      ".NET 8",
      "C#",
      "Web API",
      "Angular",
      "Azure Service Bus",
      "Cosmos DB",
      "Key Vault",
      "App Insights",
      "CI/CD",
    ],
  },
  {
    id: "healthtech",
    role: "Sr. Software Developer",
    company: "HealthTech India",
    type: "Full-time",
    period: "Jul 2019 – Nov 2022",
    duration: "3 yrs 5 mos",
    location: "Ahmedabad, Gujarat, India",
    summary:
      "Architected healthcare data processing and interoperability pipelines for large-scale clinical applications handling sensitive PHI across multiple EHR systems.",
    highlights: [
      "Designed clinical data normalization workflows using HL7, FHIR, ICD, and custom JSON schemas for seamless EHR interoperability.",
      "Built secure clinical data extraction and transformation pipelines ensuring accuracy and compliance with PHI privacy standards.",
      "Developed automated ingestion and headless-browser scraping frameworks using C#/.NET, HTML Agility Pack, and Puppeteer.",
      "Reduced manual intervention and improved patient data turnaround time through resilient workflow optimization.",
    ],
    tech: [
      ".NET 6",
      "C#",
      "Web API",
      "HL7",
      "FHIR",
      "ICD",
      "SQL Server",
      "Puppeteer",
      "HTML Agility Pack",
    ],
  },
  {
    id: "knovos",
    role: "Software Engineer",
    company: "Knovos",
    type: "Full-time",
    period: "Dec 2016 – Jul 2019",
    duration: "2 yrs 8 mos",
    location: "Gandhinagar, Gujarat, India",
    summary:
      "Modernized large-scale desktop eDiscovery software to web architecture and engineered high-throughput multithreaded OCR & document indexing pipelines.",
    highlights: [
      "Optimized document processing and text extraction pipelines, achieving up to ~70% performance improvement on native and scanned files.",
      "Led migration of a large-scale desktop application to ASP.NET web architecture for improved scalability and maintainability.",
      "Architected multithreaded processing workflows for high-throughput document ingestion, OCR extraction, and embedded content parsing.",
      "Enhanced search and indexing subsystems connecting indexers, searchers, and search-analysis components.",
    ],
    tech: [
      "C#",
      "ASP.NET",
      "WCF Services",
      "Web API",
      "SignalR",
      "Multithreading",
      "OCR",
      "SQL Server",
      "Ext JS",
    ],
  },
];

export const SYSTEM_CASE_STUDIES: SystemCaseStudy[] = [
  {
    id: "enterprise-rag",
    title: "Enterprise GenAI & RAG Platform",
    category: "GenAI & RAG",
    company: "FNF India Private Limited",
    impact: "Production-Grade Document Q&A",
    description:
      "Secure enterprise Generative AI platform enabling internal teams to query vast document repositories with grounded, cited, low-latency responses.",
    architecture: [
      "Automated ingestion via Azure Blob Storage & Logic Apps",
      "Semantic & hybrid vector indexing in Azure AI Search",
      ".NET Core Web API orchestration + Angular UI",
    ],
    tech: ["Azure OpenAI", "RAG", "Azure AI Search", ".NET Core", "Angular"],
  },
  {
    id: "calpine-energy",
    title: "Calpine Energy Solutions Platform",
    category: "Cloud & .NET",
    company: "HansIT Serv Pvt Ltd",
    impact: "High-Throughput Event-Driven Cloud",
    description:
      "Large-scale energy domain platform architected for resilient, asynchronous, event-driven workloads across distributed cloud services.",
    architecture: [
      ".NET 8 microservices & Web APIs with Angular frontend",
      "Event-driven messaging via Azure Service Bus & Queues",
      "Cosmos DB & Blob Storage persistence with App Insights",
    ],
    tech: [".NET 8", "Azure Service Bus", "Cosmos DB", "Angular", "App Insights"],
  },
  {
    id: "ecms-platform",
    title: "eCMS Enterprise Content Platform",
    category: "Cloud & .NET",
    company: "HansIT Serv Pvt Ltd",
    impact: "Secure Cloud-Native CMS",
    description:
      "Modular enterprise content management platform engineered with zero-trust secret management and end-to-end cloud observability.",
    architecture: [
      ".NET 8, Web API & MVC Core modular architecture",
      "Secret & configuration management via Azure Key Vault",
      "Automated CI/CD & telemetry via Application Insights",
    ],
    tech: [".NET 8", "MVC Core", "Azure Key Vault", "App Insights", "CI/CD"],
  },
  {
    id: "clinical-interoperability",
    title: "Clinical EHR Interoperability Engine",
    category: "Healthcare",
    company: "HealthTech India",
    impact: "HIPAA-Aware Multi-EHR Pipelines",
    description:
      "Automated clinical data normalization and extraction engine unifying structured and unstructured patient records across diverse EHR portals.",
    architecture: [
      "HL7, FHIR & ICD standard normalization pipelines",
      "Headless browser & HTML extraction with Puppeteer & C#",
      "Secure PHI processing with SQL Server & .NET 6 APIs",
    ],
    tech: [".NET 6", "HL7", "FHIR", "ICD", "Puppeteer", "SQL Server"],
  },
  {
    id: "ediscovery-ocr",
    title: "High-Throughput eDiscovery & OCR Engine",
    category: "Document AI",
    company: "Knovos",
    impact: "~70% Processing Speedup",
    description:
      "Multithreaded document intelligence and search indexing subsystem powering large-scale eDiscovery across native and scanned document corpora.",
    architecture: [
      "Multithreaded OCR & embedded text extraction pipelines",
      "Search indexer, searcher & analysis subsystem integration",
      "Desktop-to-ASP.NET web modernization with SignalR",
    ],
    tech: ["C#", "Multithreading", "OCR", "ASP.NET", "SignalR", "SQL Server"],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: "ai",
    label: "AI, GenAI & Data",
    skills: [
      "Azure OpenAI",
      "Retrieval-Augmented Generation (RAG)",
      "Azure AI Search",
      "Semantic Kernel",
      "AutoGen",
      "Azure AI Foundry",
      "Large Language Models (LLM)",
      "Embeddings",
      "Azure Cognitive Search",
      "Azure Data Lake",
      "Generative AI",
      "Artificial Intelligence (AI)",
    ],
  },
  {
    id: "cloud",
    label: "Cloud, DevOps & Architecture",
    skills: [
      "Microsoft Azure",
      "Systems Design",
      "Azure Container Apps",
      "Azure Service Bus",
      "Azure Functions & Logic Apps",
      "Azure Blob Storage",
      "Azure Cosmos DB",
      "Azure Key Vault",
      "Application Insights",
      "Kubernetes",
      "CI/CD Pipelines",
      "Git (LinkedIn Verified)",
      "GitHub",
      "Database Design",
    ],
  },
  {
    id: "fullstack",
    label: ".NET, Python & Full-Stack",
    skills: [
      "C# (LinkedIn Verified)",
      ".NET 8 / .NET Core",
      ".NET Framework (LinkedIn Verified)",
      "Python",
      "ASP.NET MVC / Web API",
      "Angular",
      "TypeScript",
      "JavaScript",
      "REST APIs",
      "Microsoft SQL Server",
      "LINQ",
      "SignalR",
      "Object-Oriented Programming (Verified)",
      "Java",
    ],
  },
  {
    id: "domain",
    label: "Domain & Leadership",
    skills: [
      "HL7 / FHIR / ICD Healthcare",
      "OCR & Document Intelligence",
      "Technical Leadership",
      "Agile Development",
      "System Architecture",
      "Problem Solving",
      "Public Speaking",
      "Management",
    ],
  },
];

export const VERIFIED_ASSESSMENTS = [
  "C#",
  ".NET Framework",
  "Git",
  "Object-Oriented Programming (OOP)",
];

export const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    field: "Computer Science",
    institution: "RK University",
    period: "2015 – 2017",
    skills: ["Problem Solving", "API Development"],
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    field: "Computer Science",
    institution: "Kamani Science College, Amreli",
    period: "2012 – 2015",
    skills: ["Problem Solving"],
  },
];
