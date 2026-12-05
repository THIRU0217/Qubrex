export type CourseCategory = 'IT & Core' | 'Design' | 'Marketing' | 'Embedded';

export interface CurriculumModule {
  moduleNumber: string;
  title: string;
  duration: string;
  topics: string[];
  deliverable: string;
}

export interface CourseProject {
  title: string;
  scope: string;
  description: string;
}

export interface Course {
  slug: string;
  title: string;
  shortTitle: string;
  category: CourseCategory;
  /** Featured on the home page and badged on its card. */
  flagship?: boolean;
  duration: string;
  fee: string;
  feeNumeric: number;
  /** Fee before the offer, shown crossed out. */
  regularFeeNumeric: number;
  format: string;
  level: string;
  summary: string;
  heroHeadline: string;
  overview: string;
  audience: string[];
  image: string;
  imageAlt: string;
  curriculum: CurriculumModule[];
  tools: string[];
  projects: CourseProject[];
  outcomes: {
    roles: string[];
    highlights: string[];
  };
  seoTitle: string;
  seoDescription: string;
}

export const HERO_IMAGE = '/images/courses/qubrex_hero_studio_1795167968294.jpg';

export const CATEGORY_IMAGES: Record<CourseCategory, string> = {
  'IT & Core': '/images/courses/track_it_core_1795167967167.jpg',
  Design: '/images/courses/track_design_1795167967273.jpg',
  Marketing: '/images/courses/track_marketing_1795167969884.jpg',
  Embedded: '/images/courses/track_embedded_1795167968890.jpg',
};

export const COURSE_CATEGORIES: ('All' | CourseCategory)[] = [
  'All',
  'IT & Core',
  'Design',
  'Marketing',
  'Embedded',
];

export const COURSES: Course[] = [
  {
    slug: 'forward-deployed-engineer',
    title: 'Forward Deployed Engineer (FDE)',
    shortTitle: 'Forward Deployed Engineer',
    category: 'IT & Core',
    flagship: true,
    duration: '6 Months',
    fee: '₹80,000',
    feeNumeric: 80000,
    regularFeeNumeric: 120000,
    format: 'Live Mentor-Led Cohort',
    level: 'Coding Basics Required',
    summary:
      'Learn to build, integrate and ship AI solutions inside real businesses: LLM apps, agents, enterprise data, cloud deployment and client delivery.',
    heroHeadline: 'Turn AI models into working solutions inside a customer’s business.',
    overview:
      'A Forward Deployed Engineer works close to the customer: understanding the business problem, building the solution and getting it running in production. Over six months you combine full-stack and data engineering with LLM applications, agent workflows, enterprise integration, security, cloud deployment and the communication skills needed to scope and present a solution.',
    audience: [
      'Software developers who want to move into customer-facing AI engineering roles',
      'Engineering and computer application students or graduates who already know programming basics',
      'Data, DevOps and support engineers who want to build and deploy complete AI solutions',
    ],
    image: '/images/courses/course_forward_deployed_engineer.jpg',
    imageAlt: 'Engineer showing an AI application on a laptop to two business clients',
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Full Stack & Data Foundations for Field Engineering',
        duration: 'Weeks 1–4',
        topics: [
          'Python and TypeScript services, REST APIs and authentication basics',
          'SQL, data modeling and cleaning messy real-world data',
          'Git, Linux and Docker workflows for fast, repeatable delivery',
        ],
        deliverable: 'Internal operations tool with an API, database and web interface',
      },
      {
        moduleNumber: '02',
        title: 'LLM Applications, Retrieval & Evaluation',
        duration: 'Weeks 5–8',
        topics: [
          'Model APIs, structured outputs and prompt design',
          'Retrieval-augmented generation over business documents with citations',
          'Test sets and automated checks for accuracy, cost and latency',
        ],
        deliverable: 'Document question-answering assistant with a measured evaluation report',
      },
      {
        moduleNumber: '03',
        title: 'AI Agents, Tool Calling & MCP',
        duration: 'Weeks 9–12',
        topics: [
          'Function calling, multi-step agent workflows and human approval steps',
          'Building Model Context Protocol (MCP) servers for business systems',
          'Guardrails, retries and safe handling of actions that change data',
        ],
        deliverable: 'Agent that completes a business workflow with approval checkpoints',
      },
      {
        moduleNumber: '04',
        title: 'Enterprise Integration, Pipelines & Security',
        duration: 'Weeks 13–16',
        topics: [
          'Connecting CRMs, spreadsheets, databases and third-party APIs',
          'Scheduled and event-driven data pipelines',
          'Single sign-on, role-based access, personal data handling and prompt injection defence',
        ],
        deliverable: 'Secure integration syncing business data into an AI application',
      },
      {
        moduleNumber: '05',
        title: 'Cloud Deployment, Observability & Reliability',
        duration: 'Weeks 17–20',
        topics: [
          'Containers, CI/CD pipelines and cloud deployment',
          'Logging, tracing, alerting and token cost monitoring',
          'Debugging production incidents and writing handover runbooks',
        ],
        deliverable: 'Deployed application with monitoring dashboard and runbook',
      },
      {
        moduleNumber: '06',
        title: 'Customer Discovery, Solution Design & Delivery Capstone',
        duration: 'Weeks 21–24',
        topics: [
          'Running discovery interviews and writing a clear problem statement',
          'Scoping a pilot, estimating effort and agreeing success measures',
          'Demonstrating, defending and handing over a solution to stakeholders',
        ],
        deliverable: 'End-to-end pilot presented to a review panel with a solution document',
      },
    ],
    tools: [
      'Python',
      'TypeScript',
      'SQL / PostgreSQL',
      'FastAPI',
      'Next.js',
      'Gemini & OpenAI SDKs',
      'LangGraph',
      'MCP (Model Context Protocol)',
      'Qdrant',
      'Docker',
      'GitHub Actions',
      'Langfuse',
    ],
    projects: [
      {
        title: 'Customer Support Knowledge Agent',
        scope: 'RAG + Evaluation + Web App',
        description:
          'Assistant answering from company documents with citations, escalation to a person and a tracked accuracy score.',
      },
      {
        title: 'Operations Automation with Approvals',
        scope: 'Agents + MCP + Business APIs',
        description:
          'Workflow that reads requests, updates records and waits for human approval before any sensitive change.',
      },
      {
        title: 'Client Pilot Deployment',
        scope: 'Discovery + Cloud + Handover',
        description:
          'A scoped business problem taken from interview notes to a deployed, monitored solution with documentation.',
      },
    ],
    outcomes: {
      roles: [
        'Forward Deployed Engineer',
        'AI Solutions Engineer',
        'Applied AI Engineer',
        'Customer Solutions Engineer',
      ],
      highlights: [
        'Portfolio showing complete solutions, from business problem to deployment',
        'Practice explaining technical decisions to non-technical stakeholders',
        'Hands-on experience with evaluation, security and monitoring of AI systems',
      ],
    },
    seoTitle: 'Forward Deployed Engineer (FDE) Course | Qubrex',
    seoDescription:
      '6-month Forward Deployed Engineer (FDE) course covering AI agents, RAG, enterprise integration, cloud deployment and client delivery for ₹80,000.',
  },
  {
    slug: 'full-stack-development-mern-nextjs-ai',
    title: 'Full Stack Development (MERN + Next.js + AI)',
    shortTitle: 'Full Stack Development',
    category: 'IT & Core',
    duration: '6 Months',
    fee: '₹36,000',
    feeNumeric: 36000,
    regularFeeNumeric: 46000,
    format: 'Live Mentor-Led Cohort',
    level: 'Beginner to Production-Ready',
    summary:
      'Build scalable full-stack web applications with TypeScript, React, Next.js, Node.js, MongoDB, and integrated LLM workflows.',
    heroHeadline: 'Ship production web platforms from database schema to AI-enabled Next.js interfaces.',
    overview:
      'Designed for aspiring software engineers who want end-to-end architectural fluency. Over six structured months, you move from JavaScript and TypeScript fundamentals into distributed REST/GraphQL APIs, Next.js server rendering, PostgreSQL and MongoDB modeling, cloud deployment, and practical AI integration.',
    audience: [
      'Final-year students and recent graduates targeting product software roles',
      'Working IT professionals transitioning from support or QA into full-stack engineering',
      'Self-taught developers seeking production architecture, code reviews, and deployment discipline',
    ],
    image: '/images/courses/course_full_stack_1795172782475.jpg',
    imageAlt: 'Full-stack software engineering desk with React, TypeScript, and database schema diagram',
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Modern TypeScript, Browser Runtime & UI Engineering',
        duration: 'Weeks 1–5',
        topics: [
          'JavaScript execution model, asynchronous patterns, and strict TypeScript',
          'Semantic HTML5, responsive CSS Grid/Flexbox, and Tailwind CSS architecture',
          'Accessibility standards, keyboard navigation, and Core Web Vitals optimization',
        ],
        deliverable: 'Interactive responsive component library deployed on Vercel',
      },
      {
        moduleNumber: '02',
        title: 'React 19 Architecture & State Management',
        duration: 'Weeks 6–10',
        topics: [
          'Hooks lifecycle, custom hooks, optimistic UI updates, and error boundaries',
          'Client routing, form validation schemas with Zod, and data caching patterns',
          'Testing components with Vitest and React Testing Library',
        ],
        deliverable: 'Multi-view SaaS analytics client with real-time filtering',
      },
      {
        moduleNumber: '03',
        title: 'Backend Engineering with Node.js, Express & Databases',
        duration: 'Weeks 11–15',
        topics: [
          'REST API design, JWT authentication, RBAC middleware, and rate limiting',
          'MongoDB aggregation pipelines alongside relational modeling with PostgreSQL',
          'Redis caching, background job queues, and structured API error handling',
        ],
        deliverable: 'Multi-tenant authenticated API server with automated integration tests',
      },
      {
        moduleNumber: '04',
        title: 'Next.js App Router & Full-Stack Production Systems',
        duration: 'Weeks 16–20',
        topics: [
          'Server Components, Server Actions, streaming SSR, and edge caching',
          'Payment gateway integration, file uploads, and transactional email pipelines',
          'Docker containerization, CI/CD pipelines, and cloud deployment',
        ],
        deliverable: 'Full-stack marketplace platform with SSR and automated CI/CD',
      },
      {
        moduleNumber: '05',
        title: 'Applied AI Integration & System Design Prep',
        duration: 'Weeks 21–24',
        topics: [
          'Integrating LLM APIs, streaming responses, and vector search with RAG',
          'Structured JSON extraction, prompt guardrails, and token cost optimization',
          'DSA problem-solving patterns, system design interviews, and portfolio reviews',
        ],
        deliverable: 'AI-augmented SaaS capstone reviewed by senior industry engineers',
      },
    ],
    tools: [
      'TypeScript',
      'React',
      'Next.js',
      'Node.js',
      'Express',
      'MongoDB',
      'PostgreSQL',
      'Tailwind CSS',
      'Docker',
      'Git & GitHub Actions',
      'Redis',
      'Gemini / OpenAI SDKs',
    ],
    projects: [
      {
        title: 'Multi-Tenant Project & Sprint Workspace',
        scope: 'React + Node.js + MongoDB',
        description:
          'Role-based engineering workspace with real-time task updates, audit logs, and automated sprint velocity metrics.',
      },
      {
        title: 'High-Speed Commerce & Billing Platform',
        scope: 'Next.js App Router + PostgreSQL',
        description:
          'Server-rendered storefront featuring instant faceted search, webhook-verified checkout, and admin inventory analytics.',
      },
      {
        title: 'AI Knowledge Assistant for Documentation',
        scope: 'Next.js + Vector Embeddings + Streaming',
        description:
          'Retrieval-augmented workspace allowing teams to index PDF/Markdown docs and query cited answers with sub-second streaming.',
      },
    ],
    outcomes: {
      roles: [
        'Full Stack Developer',
        'Frontend Engineer (React / Next.js)',
        'Backend Software Engineer',
        'AI Product Engineer',
      ],
      highlights: [
        'Three deployed production repositories with architecture docs and live demos',
        'Weekly 1-on-1 code reviews enforcing clean modular TypeScript standards',
        'Dedicated mock technical interviews covering system design and live coding',
      ],
    },
    seoTitle: 'Full Stack Development (MERN + Next.js) Course | Qubrex',
    seoDescription:
      '6-month mentor-led Full Stack Development course covering MERN, Next.js, TypeScript and AI integration. Build 3 production projects for ₹36,000.',
  },
  {
    slug: 'data-science-and-generative-ai',
    title: 'Data Science & Generative AI',
    shortTitle: 'Data Science & GenAI',
    category: 'IT & Core',
    duration: '6 Months',
    fee: '₹36,000',
    feeNumeric: 36000,
    regularFeeNumeric: 46000,
    format: 'Live Mentor-Led Cohort',
    level: 'Beginner to Applied Practitioner',
    summary:
      'Master Python, statistical modeling, classical ML, deep learning, and enterprise Generative AI pipelines from raw data to deployment.',
    heroHeadline: 'Turn raw enterprise datasets into predictive models and deployed Generative AI systems.',
    overview:
      'This six-month curriculum bridges foundational statistical reasoning with modern Generative AI engineering. You learn exploratory data engineering with SQL and Python, build and evaluate supervised/unsupervised ML models, train neural networks in PyTorch, and deploy RAG and fine-tuned LLM workflows into production APIs.',
    audience: [
      'Graduates in engineering, mathematics, statistics, or commerce building a data career',
      'Software and BI analysts moving into machine learning and applied AI roles',
      'Professionals seeking hands-on model evaluation and MLOps deployment rigor',
    ],
    image: CATEGORY_IMAGES['IT & Core'],
    imageAlt: 'Data science and neural network engineering environment',
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Python Engineering, SQL & Exploratory Analytics',
        duration: 'Weeks 1–5',
        topics: [
          'Python data structures, NumPy vectorization, and Pandas transformation pipelines',
          'Advanced SQL window functions, CTEs, and analytical query optimization',
          'Statistical distributions, hypothesis testing, and A/B experiment design',
        ],
        deliverable: 'Automated revenue and cohort retention analysis notebook',
      },
      {
        moduleNumber: '02',
        title: 'Supervised & Unsupervised Machine Learning',
        duration: 'Weeks 6–10',
        topics: [
          'Feature engineering, regression, tree ensembles (XGBoost, LightGBM), and SVM',
          'Customer segmentation, clustering, PCA, and anomaly detection systems',
          'Cross-validation, class imbalance handling, and SHAP model explainability',
        ],
        deliverable: 'Credit risk and churn prediction engine with explainability dashboard',
      },
      {
        moduleNumber: '03',
        title: 'Deep Learning, NLP & Transformer Architectures',
        duration: 'Weeks 11–15',
        topics: [
          'PyTorch tensors, autograd, CNNs, and sequence modeling fundamentals',
          'Tokenization, attention mechanisms, embeddings, and Hugging Face pipelines',
          'Fine-tuning domain classifiers and sequence models on custom datasets',
        ],
        deliverable: 'Multilingual ticket triage classifier served via FastAPI',
      },
      {
        moduleNumber: '04',
        title: 'Generative AI, RAG Systems & Model Evaluation',
        duration: 'Weeks 16–20',
        topics: [
          'Document chunking strategies, hybrid dense/sparse retrieval, and vector databases',
          'Prompt engineering patterns, structured outputs, and LoRA/PEFT fine-tuning',
          'Automated hallucination benchmarking, groundedness metrics, and guardrails',
        ],
        deliverable: 'Enterprise policy RAG assistant with quantitative evaluation harness',
      },
      {
        moduleNumber: '05',
        title: 'MLOps, FastAPI Serving & Career Readiness',
        duration: 'Weeks 21–24',
        topics: [
          'Experiment tracking with MLflow, model registries, and Docker deployment',
          'Monitoring data drift, inference latency, and API cost controls',
          'Case study presentations, SQL/ML whiteboard drills, and portfolio curation',
        ],
        deliverable: 'End-to-end deployed ML + GenAI product with live monitoring metrics',
      },
    ],
    tools: [
      'Python',
      'SQL',
      'Pandas & NumPy',
      'Scikit-learn',
      'XGBoost',
      'PyTorch',
      'Hugging Face',
      'LangChain / LlamaIndex',
      'Qdrant / Pinecone',
      'FastAPI',
      'MLflow',
      'Docker',
    ],
    projects: [
      {
        title: 'Customer Churn & Revenue Risk Predictor',
        scope: 'XGBoost + SHAP + FastAPI',
        description:
          'End-to-end tabular ML pipeline predicting enterprise subscription churn with feature attribution reports.',
      },
      {
        title: 'Hybrid Search Clinical / Financial RAG System',
        scope: 'Embeddings + Vector DB + Reranking',
        description:
          'Document intelligence engine combining BM25 and dense vectors with citation verification and evaluation scores.',
      },
      {
        title: 'Automated Demand Forecasting Service',
        scope: 'Time-Series Modeling + MLflow',
        description:
          'Multi-horizon inventory forecasting service packaged in Docker with automated weekly retraining hooks.',
      },
    ],
    outcomes: {
      roles: [
        'Data Scientist',
        'Applied AI / GenAI Engineer',
        'Machine Learning Engineer',
        'Decision Analytics Specialist',
      ],
      highlights: [
        'Portfolio of reproducible notebooks, FastAPI microservices, and evaluation benchmarks',
        'Strong command of both tabular ML (XGBoost/SQL) and modern LLM/RAG systems',
        'Mock case-study rounds modeled on product company hiring loops',
      ],
    },
    seoTitle: 'Data Science & Generative AI Course | Qubrex',
    seoDescription:
      '6-month Data Science & Generative AI course covering Python, SQL, machine learning, PyTorch and RAG. Build and deploy AI systems for ₹36,000.',
  },
  {
    slug: 'cloud-computing-and-devops',
    title: 'Cloud Computing & DevOps',
    shortTitle: 'Cloud & DevOps',
    category: 'IT & Core',
    duration: '5 Months',
    fee: '₹36,000',
    feeNumeric: 36000,
    regularFeeNumeric: 46000,
    format: 'Live Mentor-Led Cohort',
    level: 'Intermediate & Career Track',
    summary:
      'Architect resilient AWS infrastructure, automate deployments with Terraform and GitHub Actions, and orchestrate containers in Kubernetes.',
    heroHeadline: 'Engineer resilient cloud infrastructure, zero-downtime pipelines, and observable clusters.',
    overview:
      'Modern engineering teams rely on automated, repeatable infrastructure. Over five intensive months, you master Linux internals, networking, AWS core services, Infrastructure as Code with Terraform, Docker, Kubernetes orchestration, CI/CD automation, and production observability using Prometheus and Grafana.',
    audience: [
      'System administrators and IT support engineers transitioning into Cloud & SRE roles',
      'Backend and full-stack developers aiming to own production infrastructure and CI/CD',
      'Engineering graduates targeting DevOps, Platform Engineering, and Cloud Support paths',
    ],
    image: '/images/courses/course_cloud_devops_1795172781979.jpg',
    imageAlt: 'Cloud infrastructure and DevOps workstation showing Kubernetes topology and CI/CD pipeline',
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Linux Systems, Networking & Shell Automation',
        duration: 'Weeks 1–4',
        topics: [
          'Linux processes, systemd services, file permissions, and kernel tuning',
          'TCP/IP, DNS, TLS/SSL termination, reverse proxies (Nginx), and VPC routing',
          'Bash scripting and Python automation utilities for operational tasks',
        ],
        deliverable: 'Hardened multi-tier Linux web stack behind Nginx TLS proxy',
      },
      {
        moduleNumber: '02',
        title: 'AWS Cloud Architecture & IAM Security',
        duration: 'Weeks 5–8',
        topics: [
          'VPC design, public/private subnets, NAT gateways, and security groups',
          'EC2 Auto Scaling, Application Load Balancers, RDS, S3, and CloudFront',
          'Least-privilege IAM policies, Secrets Manager, and cloud cost governance',
        ],
        deliverable: 'Highly available multi-AZ AWS architecture for a production web app',
      },
      {
        moduleNumber: '03',
        title: 'Containers, Docker & Kubernetes Orchestration',
        duration: 'Weeks 9–13',
        topics: [
          'Multi-stage Dockerfiles, image security scanning, and container networking',
          'Kubernetes pods, deployments, services, Ingress controllers, and HPA',
          'Helm charts, ConfigMaps/Secrets, and stateful workloads on EKS',
        ],
        deliverable: 'Microservices application running on managed Kubernetes with autoscaling',
      },
      {
        moduleNumber: '04',
        title: 'Infrastructure as Code & CI/CD Pipelines',
        duration: 'Weeks 14–17',
        topics: [
          'Terraform modules, remote state locking, and multi-environment provisioning',
          'GitHub Actions pipelines: build, test, SAST, container push, and GitOps',
          'Blue-green and canary deployment strategies with automated rollbacks',
        ],
        deliverable: 'Zero-touch Terraform + GitHub Actions deployment pipeline',
      },
      {
        moduleNumber: '05',
        title: 'Observability, SRE Incident Response & Prep',
        duration: 'Weeks 18–20',
        topics: [
          'Prometheus metrics scraping, Grafana dashboards, and Alertmanager rules',
          'Centralized logging pipelines and distributed tracing basics',
          'Live incident simulation drills and cloud architecture interview prep',
        ],
        deliverable: 'Full observability stack with SLO alerts and runbook documentation',
      },
    ],
    tools: [
      'AWS',
      'Linux',
      'Terraform',
      'Docker',
      'Kubernetes',
      'Helm',
      'GitHub Actions',
      'Ansible',
      'Nginx',
      'Prometheus',
      'Grafana',
      'GitOps / ArgoCD',
    ],
    projects: [
      {
        title: 'Multi-Environment AWS VPC & EKS Blueprint',
        scope: 'Terraform + AWS + Kubernetes',
        description:
          'Modular Infrastructure-as-Code repository provisioning staging and production clusters with isolated networking.',
      },
      {
        title: 'Automated Zero-Downtime CI/CD Platform',
        scope: 'GitHub Actions + Docker + ArgoCD',
        description:
          'End-to-end delivery pipeline running unit tests, vulnerability scans, and automated canary rollouts.',
      },
      {
        title: 'Production Observability & Alerting Suite',
        scope: 'Prometheus + Grafana + Loki',
        description:
          'Real-time cluster telemetry dashboards tracking latency, error budgets, and pod resource saturation.',
      },
    ],
    outcomes: {
      roles: [
        'DevOps Engineer',
        'Cloud Infrastructure Engineer',
        'Site Reliability Engineer (Junior)',
        'Platform Engineer',
      ],
      highlights: [
        'Hands-on Terraform and Kubernetes repositories ready for live technical demos',
        'Practical alignment with AWS Solutions Architect and CKA skill domains',
        'Simulated production outage debugging sessions with senior SRE mentors',
      ],
    },
    seoTitle: 'Cloud Computing & DevOps (AWS, K8s) Course | Qubrex',
    seoDescription:
      '5-month Cloud Computing & DevOps course covering AWS, Linux, Docker, Kubernetes, Terraform and CI/CD pipelines with mentor-led labs for ₹36,000.',
  },
  {
    slug: 'cybersecurity-and-ethical-hacking',
    title: 'Cybersecurity & Ethical Hacking',
    shortTitle: 'Cybersecurity',
    category: 'IT & Core',
    duration: '5 Months',
    fee: '₹36,000',
    feeNumeric: 36000,
    regularFeeNumeric: 46000,
    format: 'Live Mentor-Led Cohort',
    level: 'Foundational to Practitioner',
    summary:
      'Learn network defense, penetration testing, OWASP web/API exploitation, SIEM threat hunting, and vulnerability reporting.',
    heroHeadline: 'Identify vulnerabilities, simulate real-world attacks ethically, and defend modern infrastructure.',
    overview:
      'Built around defensive and offensive security workflows used in real Security Operations Centers and AppSec teams. Across five months, you master networking protocols, Linux/Windows internals, web and API penetration testing (OWASP Top 10), Active Directory security, SIEM log investigation, and executive vulnerability reporting.',
    audience: [
      'Computer science and IT graduates pursuing SOC Analyst or Penetration Tester careers',
      'Network and system administrators moving into information security',
      'Software developers looking to build deep offensive and defensive AppSec expertise',
    ],
    image: '/images/courses/course_cybersecurity_1795172782350.jpg',
    imageAlt: 'Cybersecurity auditing workstation displaying packet inspection and vulnerability matrix',
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Networking Internals, OS Security & Scripting',
        duration: 'Weeks 1–4',
        topics: [
          'Packet analysis with Wireshark, TCP/IP handshakes, DNS, and firewall rules',
          'Linux privilege boundaries, Windows Registry, and Active Directory architecture',
          'Python & Bash scripting for reconnaissance and log parsing automation',
        ],
        deliverable: 'Automated network port and service enumeration toolkit in Python',
      },
      {
        moduleNumber: '02',
        title: 'Reconnaissance, Scanning & Network Pentesting',
        duration: 'Weeks 5–8',
        topics: [
          'OSINT workflows, attack surface mapping, and Nmap NSE scripting',
          'Vulnerability assessment, exploit verification, and pivoting techniques',
          'Hardening SSH, SMB, and internal corporate network segments',
        ],
        deliverable: 'Full internal lab network assessment report with remediation steps',
      },
      {
        moduleNumber: '03',
        title: 'Web Application & API Penetration Testing',
        duration: 'Weeks 9–13',
        topics: [
          'OWASP Top 10: SQLi, XSS, SSRF, IDOR, CSRF, and authentication bypasses',
          'Mastering Burp Suite Pro workflows, JWT attacks, and REST/GraphQL testing',
          'Writing secure code patches alongside proof-of-concept exploits',
        ],
        deliverable: 'Comprehensive VAPT report on a multi-role enterprise web application',
      },
      {
        moduleNumber: '04',
        title: 'Blue Team Operations, SIEM & Incident Response',
        duration: 'Weeks 14–17',
        topics: [
          'Log correlation, detection rules, and threat hunting with Splunk / Wazuh',
          'Malware triage basics, phishing investigation, and MITRE ATT&CK mapping',
          'Cloud IAM misconfiguration auditing across AWS environments',
        ],
        deliverable: 'SIEM detection playbook for brute-force and lateral movement alerts',
      },
      {
        moduleNumber: '05',
        title: 'Capstone Red-vs-Blue Lab & Interview Prep',
        duration: 'Weeks 18–20',
        topics: [
          'End-to-end simulated enterprise engagement (recon to executive readout)',
          'CVSS risk scoring and stakeholder-ready remediation briefs',
          'Mock SOC and VAPT interviews plus certification readiness roadmap',
        ],
        deliverable: 'Executive VAPT & Incident Response portfolio dossier',
      },
    ],
    tools: [
      'Kali Linux',
      'Burp Suite',
      'Wireshark',
      'Nmap',
      'Metasploit',
      'OWASP ZAP',
      'Wazuh / Splunk',
      'Python',
      'BloodHound',
      'Nuclei',
      'MITRE ATT&CK',
      'Linux IPTables',
    ],
    projects: [
      {
        title: 'Enterprise Web & API VAPT Audit',
        scope: 'Burp Suite + OWASP Testing Guide',
        description:
          'Full black-box and grey-box penetration test uncovering authorization flaws, injection vectors, and CVSS-ranked fixes.',
      },
      {
        title: 'SOC Threat Detection & SIEM Lab',
        scope: 'Wazuh + Sysmon + MITRE ATT&CK',
        description:
          'Configured telemetry pipeline capturing endpoint and web logs with custom correlation alerts for anomalous behavior.',
      },
      {
        title: 'Automated Surface Reconnaissance Scanner',
        scope: 'Python + DNS + TLS Inspection',
        description:
          'CLI tool mapping subdomains, open ports, expired certificates, and security header posture.',
      },
    ],
    outcomes: {
      roles: [
        'SOC Analyst (Tier 1 / Tier 2)',
        'Junior Penetration Tester (VAPT)',
        'Application Security Engineer',
        'Information Security Analyst',
      ],
      highlights: [
        'Redacted professional VAPT and incident reports demonstrating real audit rigor',
        'Balanced mastery of both offensive testing and defensive SIEM triage',
        'Scenario-based technical interviews led by practicing security engineers',
      ],
    },
    seoTitle: 'Cybersecurity & Ethical Hacking Course | Qubrex',
    seoDescription:
      '5-month Cybersecurity & Ethical Hacking course covering network security, VAPT, OWASP web and API testing and SIEM operations at Qubrex for ₹36,000.',
  },
  {
    slug: 'agentic-ai-and-llm-engineering',
    title: 'Agentic AI & LLM Engineering',
    shortTitle: 'Agentic AI & LLMs',
    category: 'IT & Core',
    duration: '4 Months',
    fee: '₹36,000',
    feeNumeric: 36000,
    regularFeeNumeric: 46000,
    format: 'Live Mentor-Led Cohort',
    level: 'Software & AI Builders',
    summary:
      'Design autonomous multi-agent workflows, tool-calling systems, MCP integrations, evaluation harnesses, and production LLM backends.',
    heroHeadline: 'Architect reliable multi-agent AI systems with tool use, memory, and deterministic guardrails.',
    overview:
      'Move well beyond basic chat wrappers. In four focused months, you engineer production-grade LLM applications: function calling, stateful multi-agent orchestration (LangGraph), Model Context Protocol (MCP) servers, semantic caching, hybrid RAG, latency/cost optimization, and automated LLM-as-a-judge evaluation suites.',
    audience: [
      'Software developers and full-stack engineers building AI-native software products',
      'Data scientists and ML engineers transitioning into production LLM & agent systems',
      'Technical founders and tech leads shipping reliable enterprise AI automation',
    ],
    image: '/images/courses/course_agentic_ai_1795172782391.jpg',
    imageAlt: 'AI engineer workstation displaying multi-agent workflow orchestration and tool-calling graph',
    curriculum: [
      {
        moduleNumber: '01',
        title: 'LLM Foundations, Structured Outputs & Prompt Systems',
        duration: 'Weeks 1–3',
        topics: [
          'Token economics, context window management, and model routing strategies',
          'Deterministic JSON schemas, Pydantic/Zod validation, and retry recovery',
          'Prompt versioning, system instruction design, and safety filters',
        ],
        deliverable: 'Typed extraction pipeline processing unstructured invoices and reports',
      },
      {
        moduleNumber: '02',
        title: 'Advanced RAG, Reranking & Long-Term Memory',
        duration: 'Weeks 4–7',
        topics: [
          'Semantic chunking, contextual retrieval, and cross-encoder reranking',
          'GraphRAG and episodic/semantic memory stores for multi-turn agents',
          'Groundedness verification and citation alignment against source chunks',
        ],
        deliverable: 'High-precision domain retrieval engine with citation provenance',
      },
      {
        moduleNumber: '03',
        title: 'Tool Calling, MCP & Stateful Agent Graphs',
        duration: 'Weeks 8–12',
        topics: [
          'Function calling protocols, sandboxing, and human-in-the-loop approvals',
          'Building cyclic agent workflows and supervisor patterns with LangGraph',
          'Creating custom Model Context Protocol (MCP) servers for enterprise APIs',
        ],
        deliverable: 'Autonomous research and CRM action agent with approval checkpoints',
      },
      {
        moduleNumber: '04',
        title: 'Evaluation Harnesses, Observability & Production Serving',
        duration: 'Weeks 13–16',
        topics: [
          'Offline eval datasets, trajectory grading, and regression CI gates',
          'Tracing agent latency, token spend, and failure modes with Langfuse/Phoenix',
          'Deploying streaming FastAPI/Next.js agent backends with fallback models',
        ],
        deliverable: 'Evaluated multi-agent product deployed with live trace telemetry',
      },
    ],
    tools: [
      'Python / TypeScript',
      'Gemini & OpenAI SDKs',
      'LangGraph',
      'MCP (Model Context Protocol)',
      'Qdrant',
      'FastAPI',
      'Next.js',
      'Langfuse',
      'Pydantic',
      'Ragas / DeepEval',
      'Redis',
      'Docker',
    ],
    projects: [
      {
        title: 'Multi-Agent Software Triage & PR Reviewer',
        scope: 'LangGraph + MCP + GitHub API',
        description:
          'Coordinated planner, code-reader, and verification agents triaging repository issues and drafting grounded patches.',
      },
      {
        title: 'Enterprise Operations Assistant with Human Approval',
        scope: 'Tool Calling + Postgres + Audit Log',
        description:
          'Stateful assistant querying databases, drafting emails, and pausing on sensitive writes for explicit user confirmation.',
      },
      {
        title: 'Automated LLM Evaluation & Regression Suite',
        scope: 'DeepEval + Langfuse + CI Pipeline',
        description:
          'Benchmarking harness scoring 200+ edge-case prompts on faithfulness, latency, and schema compliance before release.',
      },
    ],
    outcomes: {
      roles: [
        'AI Engineer',
        'LLM & Agent Systems Developer',
        'Applied Generative AI Engineer',
        'AI Solutions Architect',
      ],
      highlights: [
        'Deep engineering mastery of agent reliability, evals, and MCP tool integrations',
        'Live deployed agent architectures with measurable latency and accuracy metrics',
        'Direct mentorship from engineers shipping production LLM workflows',
      ],
    },
    seoTitle: 'Agentic AI & LLM Engineering Course | Qubrex',
    seoDescription:
      '4-month Agentic AI & LLM Engineering course on multi-agent systems, RAG pipelines, MCP servers and LLM evaluation, led by mentors, for ₹36,000.',
  },
  {
    slug: 'ai-python-fullstack-development',
    title: 'AI + Python Fullstack Development',
    shortTitle: 'AI + Python Fullstack',
    category: 'IT & Core',
    duration: '6 Months',
    fee: '₹36,000',
    feeNumeric: 36000,
    regularFeeNumeric: 46000,
    format: 'Live Mentor-Led Cohort',
    level: 'Beginner to Production-Ready',
    summary:
      'Build AI-enabled full-stack web applications using Python, Django, FastAPI, PostgreSQL, React, and production LLM streaming pipelines.',
    heroHeadline: 'Engineer scalable Python backends, modern React interfaces, and integrated AI workflows.',
    overview:
      'Designed for builders who want Python as their primary full-stack and AI language. Over six months, you progress from core Python engineering and relational databases into Django REST & async FastAPI microservices, modern React + TypeScript frontends, RAG/LLM integration, Docker containerization, and cloud deployment.',
    audience: [
      'Graduates and career switchers preferring Python for backend, web, and AI development',
      'Data analysts and Python scripters transitioning into full-stack AI product engineering',
      'Engineers building SaaS platforms powered by FastAPI and LLM APIs',
    ],
    image: '/images/courses/course_ai_python_fullstack_1795173058506.jpg',
    imageAlt: 'AI and Python full-stack developer desk showing FastAPI backend code, React dashboard, and LLM streaming',
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Python Engineering, OOP & Relational SQL',
        duration: 'Weeks 1–5',
        topics: [
          'Clean Python 3.12, typing hints, virtual environments, and pytest testing',
          'PostgreSQL schema design, indexing, joins, transactions, and SQLAlchemy ORM',
          'Git workflows, modular packaging, and REST architectural principles',
        ],
        deliverable: 'Typed CLI & PostgreSQL inventory engine with 90%+ pytest coverage',
      },
      {
        moduleNumber: '02',
        title: 'Django & FastAPI Backend Architecture',
        duration: 'Weeks 6–10',
        topics: [
          'Django ORM, admin customization, migrations, and Django REST Framework',
          'High-concurrency async APIs with FastAPI, Pydantic v2 validation, and OpenAPI docs',
          'JWT authentication, role-based access control, Celery background tasks, and Redis',
        ],
        deliverable: 'Authenticated multi-tenant FastAPI + Celery backend service',
      },
      {
        moduleNumber: '03',
        title: 'Modern Frontend with React, TypeScript & Tailwind CSS',
        duration: 'Weeks 11–15',
        topics: [
          'TypeScript fundamentals, responsive Tailwind layouts, and accessible UI states',
          'React hooks, client routing, TanStack Query caching, and form validation',
          'Consuming paginated REST endpoints, WebSockets, and Server-Sent Events (SSE)',
        ],
        deliverable: 'Interactive React + TypeScript SaaS portal wired to FastAPI',
      },
      {
        moduleNumber: '04',
        title: 'Applied AI, RAG Search & Streaming LLM Features',
        duration: 'Weeks 16–20',
        topics: [
          'Integrating Gemini & OpenAI SDKs inside FastAPI with SSE token streaming',
          'pgvector embeddings, document ingestion pipelines, and structured JSON outputs',
          'Prompt versioning, rate limiting, and token-cost observability',
        ],
        deliverable: 'AI document workspace with pgvector semantic search and live streaming',
      },
      {
        moduleNumber: '05',
        title: 'Docker, Cloud Deployment & Technical Interview Prep',
        duration: 'Weeks 21–24',
        topics: [
          'Docker Compose multi-container stacks, Nginx reverse proxy, and CI/CD actions',
          'Production logging, environment secrets, and database backup automation',
          'Python DSA patterns, backend system design, and live portfolio reviews',
        ],
        deliverable: 'Production-deployed AI + Python full-stack capstone application',
      },
    ],
    tools: [
      'Python',
      'FastAPI',
      'Django',
      'React',
      'TypeScript',
      'PostgreSQL',
      'pgvector',
      'Redis',
      'Celery',
      'Tailwind CSS',
      'Docker',
      'Gemini / OpenAI SDKs',
    ],
    projects: [
      {
        title: 'AI-Assisted Customer Support & Ticketing SaaS',
        scope: 'FastAPI + pgvector + React',
        description:
          'Full-stack helpdesk triaging tickets via LLM classification, drafting cited replies from knowledge base docs, and streaming responses.',
      },
      {
        title: 'Multi-Vendor Commerce & Analytics Portal',
        scope: 'Django + PostgreSQL + Celery',
        description:
          'Role-based merchant platform processing orders, background PDF invoices, and real-time revenue dashboards.',
      },
      {
        title: 'Automated Resume & Job Match Engine',
        scope: 'Python + Structured Outputs + TypeScript UI',
        description:
          'Semantic candidate-to-role scoring tool extracting structured skills and generating tailored feedback.',
      },
    ],
    outcomes: {
      roles: [
        'Python Full Stack Developer',
        'AI Application Engineer (Python)',
        'Backend Engineer (FastAPI / Django)',
        'Software Development Engineer',
      ],
      highlights: [
        'Mastery of both Django monoliths and async FastAPI AI microservices',
        'Production React + TypeScript frontend fluency paired with Python APIs',
        'Deployed pgvector + LLM repositories reviewed by senior engineers',
      ],
    },
    seoTitle: 'AI + Python Fullstack Development Course | Qubrex',
    seoDescription:
      '6-month AI + Python Fullstack Development course covering Python, FastAPI, Django, React, PostgreSQL and LLM integration at Qubrex for ₹36,000.',
  },
  {
    slug: 'ai-java-fullstack-development',
    title: 'AI + Java Fullstack Development',
    shortTitle: 'AI + Java Fullstack',
    category: 'IT & Core',
    duration: '6 Months',
    fee: '₹36,000',
    feeNumeric: 36000,
    regularFeeNumeric: 46000,
    format: 'Live Mentor-Led Cohort',
    level: 'Beginner to Enterprise-Ready',
    summary:
      'Build enterprise microservices and web apps with Core Java, Spring Boot, Spring AI, Hibernate, React, and cloud-ready relational architecture.',
    heroHeadline: 'Architect enterprise-grade Spring Boot microservices, React frontends, and Spring AI workflows.',
    overview:
      'Enterprise software organizations run on Java and Spring Boot. Over six comprehensive months, you master Core Java (Java 17/21), OOP & collections, SQL/Hibernate ORM, Spring Boot 3 REST microservices, Spring Security (JWT/OAuth2), Spring AI for enterprise LLM workflows, and modern React + TypeScript frontends.',
    audience: [
      'Engineering graduates targeting product companies and enterprise IT software roles',
      'Java learners ready to move beyond console programs into Spring Boot microservices & AI',
      'Developers aiming for stable, high-scale fintech, e-commerce, and SaaS engineering teams',
    ],
    image: '/images/courses/course_ai_java_fullstack_1795173057436.jpg',
    imageAlt: 'Enterprise Java and AI full-stack workstation displaying Spring Boot microservices and web dashboard',
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Core Java 21, OOP Design & Data Structures',
        duration: 'Weeks 1–5',
        topics: [
          'OOP principles, interfaces, generics, Streams API, Lambdas, and Optional',
          'Exception handling, multithreading, ExecutorService, and JVM memory basics',
          'Core data structures, JUnit 5 unit testing, and Maven/Gradle build tooling',
        ],
        deliverable: 'Concurrent Java order-matching engine with full JUnit 5 test suite',
      },
      {
        moduleNumber: '02',
        title: 'Databases, Hibernate ORM & Spring Boot 3',
        duration: 'Weeks 6–10',
        topics: [
          'Relational modeling in PostgreSQL/MySQL, JPA/Hibernate entity mappings, and N+1 tuning',
          'Spring IoC container, dependency injection, REST controllers, and DTO validation',
          'Global exception handling, Swagger/OpenAPI docs, and Flyway schema migrations',
        ],
        deliverable: 'Production-structured Spring Boot REST service with Flyway migrations',
      },
      {
        moduleNumber: '03',
        title: 'Spring Security, Microservices & Messaging',
        duration: 'Weeks 11–15',
        topics: [
          'Spring Security 6, stateless JWT authentication, and role-based authorization',
          'Microservice communication with OpenFeign, API Gateway, and Kafka/RabbitMQ basics',
          'Redis caching, Actuator health metrics, and distributed logging',
        ],
        deliverable: 'Secured multi-service fintech ledger & notification architecture',
      },
      {
        moduleNumber: '04',
        title: 'Spring AI & Modern React + TypeScript Frontend',
        duration: 'Weeks 16–20',
        topics: [
          'Integrating LLM providers, prompt templates, and vector stores via Spring AI',
          'Building enterprise React + TypeScript UIs with Tailwind CSS and clean state flows',
          'Role-based dashboards, tables, form validation, and streaming AI responses',
        ],
        deliverable: 'Enterprise React portal integrated with Spring AI document assistant',
      },
      {
        moduleNumber: '05',
        title: 'Docker, Cloud CI/CD & Enterprise Interview Prep',
        duration: 'Weeks 21–24',
        topics: [
          'Packaging Spring Boot JARs into multi-stage Docker images and GitHub Actions CI',
          'Deploying full-stack Java + React + PostgreSQL stacks to cloud environments',
          'Java concurrency, Spring internals, and DSA technical interview simulations',
        ],
        deliverable: 'Containerized AI + Java full-stack enterprise capstone project',
      },
    ],
    tools: [
      'Java 21',
      'Spring Boot 3',
      'Spring Security',
      'Spring AI',
      'Hibernate / JPA',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Apache Kafka',
      'Redis',
      'Docker',
      'JUnit 5 & Maven',
    ],
    projects: [
      {
        title: 'Enterprise Banking & Expense Microservices Suite',
        scope: 'Spring Boot + Spring Security + PostgreSQL',
        description:
          'Multi-service ledger system enforcing idempotent transactions, JWT RBAC, and Kafka audit events.',
      },
      {
        title: 'AI Policy & Compliance Assistant with Spring AI',
        scope: 'Spring AI + Vector Store + React',
        description:
          'Internal enterprise knowledge portal enabling employees to query policy documents with source citations.',
      },
      {
        title: 'Hospital & Appointment Operations Platform',
        scope: 'Spring Boot + Hibernate + TypeScript UI',
        description:
          'Role-based clinical scheduling and billing system with automated email notifications and reporting.',
      },
    ],
    outcomes: {
      roles: [
        'Java Full Stack Developer',
        'Spring Boot Backend Engineer',
        'Enterprise Software Engineer',
        'AI-Enabled Java Developer',
      ],
      highlights: [
        'Deep command of Spring Boot 3, JPA tuning, Spring Security, and Spring AI',
        'Clean React + TypeScript frontend delivery alongside robust Java APIs',
        'Targeted prep for enterprise product and banking/fintech Java hiring loops',
      ],
    },
    seoTitle: 'AI + Java Fullstack Development Course | Qubrex',
    seoDescription:
      '6-month AI + Java Fullstack Development course covering Core Java, Spring Boot, Spring AI, Hibernate, React and microservices at Qubrex for ₹36,000.',
  },
  {
    slug: 'data-engineering',
    title: 'Data Engineering',
    shortTitle: 'Data Engineering',
    category: 'IT & Core',
    duration: '5 Months',
    fee: '₹36,000',
    feeNumeric: 36000,
    regularFeeNumeric: 46000,
    format: 'Live Mentor-Led Cohort',
    level: 'Foundational to Data Platform Ready',
    summary:
      'Design scalable batch and streaming data pipelines using Python, advanced SQL, Apache Spark, Kafka, Airflow, dbt, and cloud warehouses.',
    heroHeadline: 'Build reliable lakehouse pipelines, streaming ingestion, and analytics-ready data warehouses.',
    overview:
      'Every AI model and executive dashboard depends on trustworthy data infrastructure. Over five structured months, you master distributed data modeling (Kimball & Medallion architecture), Python & PySpark transformations, Apache Kafka streaming, workflow orchestration with Apache Airflow, transformation testing with dbt, and cloud warehousing on Snowflake/BigQuery.',
    audience: [
      'Graduates and SQL/BI analysts moving into high-demand Data Engineering roles',
      'Python and backend developers transitioning into big data and lakehouse platforms',
      'IT professionals looking to architect modern ETL/ELT pipelines on cloud infrastructure',
    ],
    image: '/images/courses/course_data_engineering_1795173077857.jpg',
    imageAlt: 'Data engineering workstation showing ETL pipeline DAGs, PySpark batch flow, and SQL warehouse queries',
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Advanced SQL, Data Modeling & Python for Data',
        duration: 'Weeks 1–4',
        topics: [
          'Analytical SQL: window functions, recursive CTEs, partitioning, and query plans',
          'Dimensional modeling: star schemas, slowly changing dimensions (SCD Type 1/2)',
          'Python ingestion scripts, API pagination, Parquet/Avro formats, and schema validation',
        ],
        deliverable: 'Automated API-to-Parquet ingestion layer & dimensional warehouse schema',
      },
      {
        moduleNumber: '02',
        title: 'Distributed Processing with Apache Spark & PySpark',
        duration: 'Weeks 5–8',
        topics: [
          'Spark execution model: partitions, shuffles, broadcast joins, and Catalyst optimizer',
          'PySpark DataFrames, UDFs, skew handling, and Delta Lake ACID tables',
          'Designing Bronze, Silver, and Gold Medallion lakehouse layers',
        ],
        deliverable: 'PySpark Medallion pipeline processing multi-gigabyte e-commerce logs',
      },
      {
        moduleNumber: '03',
        title: 'Orchestration with Airflow & Transformations with dbt',
        duration: 'Weeks 9–12',
        topics: [
          'Building idempotent, retry-safe DAGs, sensors, and task groups in Apache Airflow',
          'Modular SQL transformations, incremental models, and data quality tests in dbt',
          'Data lineage, SLA alerting, and CI checks for warehouse pull requests',
        ],
        deliverable: 'Airflow-orchestrated dbt warehouse pipeline with automated quality tests',
      },
      {
        moduleNumber: '04',
        title: 'Real-Time Streaming with Kafka & Cloud Warehouses',
        duration: 'Weeks 13–17',
        topics: [
          'Apache Kafka topics, partitions, consumer groups, and Spark Structured Streaming',
          'Cloud warehousing in Snowflake / AWS Redshift & S3 data lake storage',
          'Clustering keys, micro-partitions, and warehouse compute cost optimization',
        ],
        deliverable: 'Real-time clickstream & fraud-event Kafka-to-Snowflake pipeline',
      },
      {
        moduleNumber: '05',
        title: 'Data Governance, Capstone & Interview Prep',
        duration: 'Weeks 18–20',
        topics: [
          'Data contracts, Great Expectations quality gates, and PII masking workflows',
          'SQL optimization, PySpark scenario debugging, and pipeline architecture interviews',
          'End-to-end portfolio walkthrough with practicing Staff Data Engineers',
        ],
        deliverable: 'Production-grade batch + streaming lakehouse capstone platform',
      },
    ],
    tools: [
      'Python',
      'SQL',
      'Apache Spark / PySpark',
      'Apache Airflow',
      'Apache Kafka',
      'dbt',
      'Snowflake',
      'AWS S3 / Glue',
      'Delta Lake',
      'PostgreSQL',
      'Docker',
      'Great Expectations',
    ],
    projects: [
      {
        title: 'Medallion Lakehouse for Retail Clickstream',
        scope: 'PySpark + Delta Lake + Airflow',
        description:
          'Automated daily and hourly ETL transforming raw JSON event streams into SCD Type 2 customer & revenue marts.',
      },
      {
        title: 'Real-Time Payments & Fraud Event Pipeline',
        scope: 'Kafka + Spark Structured Streaming + Snowflake',
        description:
          'Sub-minute streaming ingestion computing rolling transaction velocity alerts into cloud warehouse tables.',
      },
      {
        title: 'Tested Analytics Warehouse with dbt & CI',
        scope: 'dbt + Snowflake + GitHub Actions',
        description:
          'Version-controlled SQL transformation layer enforcing uniqueness, freshness, and referential integrity tests.',
      },
    ],
    outcomes: {
      roles: [
        'Data Engineer',
        'Analytics Engineer (dbt / SQL)',
        'ETL / Cloud Data Pipeline Developer',
        'Big Data Engineer (PySpark)',
      ],
      highlights: [
        'Hands-on fluency across batch (Spark/dbt) and streaming (Kafka) data stacks',
        'Strong architectural command of Medallion & Kimball dimensional modeling',
        'Scenario-driven SQL, PySpark, and pipeline design interview preparation',
      ],
    },
    seoTitle: 'Data Engineering (Spark, Airflow, Kafka) Course | Qubrex',
    seoDescription:
      '5-month Data Engineering course covering Python, SQL, PySpark, Airflow, Kafka, dbt and Snowflake with mentor-led pipeline projects for ₹36,000.',
  },
  {
    slug: 'power-bi',
    title: 'Power BI',
    shortTitle: 'Power BI',
    category: 'IT & Core',
    duration: '3 Months',
    fee: '₹36,000',
    feeNumeric: 36000,
    regularFeeNumeric: 46000,
    format: 'Live Mentor-Led Cohort',
    level: 'Beginner to BI Analyst',
    summary:
      'Master Power Query ETL, star-schema data modeling, advanced DAX formulas, Row-Level Security, and executive Power BI dashboards.',
    heroHeadline: 'Transform complex business datasets into fast, decision-grade Power BI dashboards.',
    overview:
      'Built for aspiring business intelligence analysts who want deep modeling rigor rather than superficial drag-and-drop charts. Over three focused months, you master SQL querying, Power Query (M language) data cleaning, Kimball star-schema modeling, advanced DAX time intelligence and evaluation context, UI/UX dashboard design, and Power BI Service governance.',
    audience: [
      'Graduates from commerce, finance, operations, or engineering entering BI & Analytics',
      'Excel analysts upgrading into automated, scalable Power BI reporting ecosystems',
      'Operations and finance professionals delivering executive KPI tracking',
    ],
    image: '/images/courses/course_power_bi_1795173058723.jpg',
    imageAlt: 'Power BI analytics workspace displaying executive KPI dashboard and star-schema data model',
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Business Analytics SQL & Power Query (M) ETL',
        duration: 'Weeks 1–3',
        topics: [
          'Analytical SQL foundations: joins, aggregations, CASE logic, and views',
          'Connecting Power BI to SQL databases, CSVs, Excel workbooks, and REST APIs',
          'Power Query transformations, M formulas, query folding, and incremental refresh',
        ],
        deliverable: 'Automated multi-source data cleaning and query-folded ETL workbook',
      },
      {
        moduleNumber: '02',
        title: 'Star-Schema Data Modeling & Relationships',
        duration: 'Weeks 4–6',
        topics: [
          'Fact vs dimension tables, cardinality, cross-filter direction, and date tables',
          'Resolving many-to-many bottlenecks, role-playing dimensions, and snowflake flattening',
          'VertiPaq storage engine concepts for fast, lightweight PBIX models',
        ],
        deliverable: 'Normalized-to-star-schema enterprise sales and inventory data model',
      },
      {
        moduleNumber: '03',
        title: 'DAX Mastery: Context, CALCULATE & Time Intelligence',
        duration: 'Weeks 7–9',
        topics: [
          'Row context vs filter context, context transition, and iterator functions (SUMX)',
          'CALCULATE modifiers (ALL, ALLEXCEPT, KEEPFILTERS) and dynamic ranking',
          'YoY/MoM growth, rolling 12-month averages, fiscal calendars, and cohort DAX',
        ],
        deliverable: 'Financial & SaaS KPI DAX measure library with dynamic scenario slicers',
      },
      {
        moduleNumber: '04',
        title: 'Executive Dashboard Craft, Service & Interview Prep',
        duration: 'Weeks 10–12',
        topics: [
          'Visual hierarchy, accessible color contrast, drill-through pages, and custom tooltips',
          'Power BI Service workspaces, scheduled gateways, and Row-Level Security (RLS)',
          'Case study portfolio presentations and live BI analyst technical interviews',
        ],
        deliverable: 'Three executive-ready interactive Power BI reports published to Service',
      },
    ],
    tools: [
      'Microsoft Power BI Desktop',
      'Power BI Service',
      'DAX',
      'Power Query (M)',
      'SQL',
      'Excel / Power Pivot',
      'DAX Studio',
      'Tabular Editor (Basics)',
    ],
    projects: [
      {
        title: 'Executive Revenue, Margin & Retention Suite',
        scope: 'Star Schema + Time-Intelligence DAX + RLS',
        description:
          'Multi-page CFO & regional leadership dashboard featuring YoY variance decomposition and territory-level RLS.',
      },
      {
        title: 'Supply Chain & Inventory Bottleneck Tracker',
        scope: 'Power Query ETL + SLA Metrics',
        description:
          'Automated logistics monitor tracking vendor lead times, stockout risk, and fulfillment efficiency.',
      },
      {
        title: 'People Analytics & Attrition Insights Report',
        scope: 'HR Data Model + Drill-Through Profiles',
        description:
          'Departmental headcount, hiring velocity, and tenure retention dashboard with interactive cohort filters.',
      },
    ],
    outcomes: {
      roles: [
        'Power BI Developer',
        'Business Intelligence Analyst',
        'Data & Reporting Analyst',
        'MIS & Operations Analytics Specialist',
      ],
      highlights: [
        'True command of DAX filter context and star-schema modeling (top interview blockers)',
        'Portfolio of crisp, executive-grade dashboards built with clean visual restraint',
        'Practical alignment with Microsoft PL-300 Data Analyst skill domains',
      ],
    },
    seoTitle: 'Power BI (DAX & Dashboards) Course | Qubrex',
    seoDescription:
      '3-month Power BI course covering SQL, Power Query M, star-schema modeling, advanced DAX and executive dashboards, mentor-led at Qubrex for ₹36,000.',
  },
  {
    slug: 'oracle',
    title: 'Oracle',
    shortTitle: 'Oracle SQL & DBA',
    category: 'IT & Core',
    duration: '4 Months',
    fee: '₹36,000',
    feeNumeric: 36000,
    regularFeeNumeric: 46000,
    format: 'Live Mentor-Led Cohort',
    level: 'Beginner to Oracle Specialist',
    summary:
      'Master Oracle SQL, PL/SQL programming, stored procedures, performance tuning, backup/recovery (RMAN), and Oracle Database administration.',
    heroHeadline: 'Master Oracle SQL, PL/SQL engineering, query tuning, and enterprise database administration.',
    overview:
      'Oracle powers mission-critical banking, telecom, ERP, and enterprise applications worldwide. Over four comprehensive months, you build deep proficiency across Oracle SQL, procedural PL/SQL packages and triggers, execution plan tuning, Oracle Multitenant (CDB/PDB) architecture, tablespace storage, RMAN backup/recovery, and Data Guard fundamentals.',
    audience: [
      'Engineering and computer science graduates targeting enterprise banking, ERP, and IT roles',
      'SQL developers looking to master PL/SQL programming and query performance tuning',
      'System support engineers transitioning into Oracle Database Administrator (DBA) tracks',
    ],
    image: '/images/courses/course_oracle_db_1795173059908.jpg',
    imageAlt: 'Oracle database engineering workstation displaying ER schema diagram, SQL execution plan, and tablespace metrics',
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Oracle SQL Mastery & Relational Architecture',
        duration: 'Weeks 1–4',
        topics: [
          'Oracle data types, constraints, complex joins, subqueries, and analytic window functions',
          'MERGE statements, hierarchical queries, sequences, views, and materialized views',
          'Data normalization (1NF–3NF) and enterprise ER schema design',
        ],
        deliverable: 'Normalized banking & order-processing Oracle schema with analytical reports',
      },
      {
        moduleNumber: '02',
        title: 'PL/SQL Programming, Packages & Triggers',
        duration: 'Weeks 5–8',
        topics: [
          'PL/SQL blocks, explicit cursors, records, collections, and BULK COLLECT / FORALL',
          'Stored procedures, functions, modular packages, and exception handling',
          'Row/statement triggers, autonomous transactions, and audit trail automation',
        ],
        deliverable: 'Batch settlement & automated audit PL/SQL package suite',
      },
      {
        moduleNumber: '03',
        title: 'Oracle Architecture, Storage & User Security',
        duration: 'Weeks 9–12',
        topics: [
          'SGA/PGA memory structures, background processes, redo logs, and undo segments',
          'CDB/PDB multitenant management, tablespaces, datafiles, and ASM basics',
          'Users, roles, profiles, privileges, and Data Pump (expdp/impdp) migrations',
        ],
        deliverable: 'Configured Oracle PDB environment with automated tablespace & Data Pump scripts',
      },
      {
        moduleNumber: '04',
        title: 'SQL Performance Tuning, RMAN & Interview Prep',
        duration: 'Weeks 13–16',
        topics: [
          'Reading EXPLAIN PLAN, B-Tree vs Bitmap indexes, partitioning, and AWR/ASH reports',
          'RMAN full/incremental backups, point-in-time recovery (PITR), and Data Guard overview',
          'Oracle SQL, PL/SQL, and DBA scenario troubleshooting mock interviews',
        ],
        deliverable: 'SQL tuning benchmark report and verified RMAN disaster-recovery drill',
      },
    ],
    tools: [
      'Oracle Database 19c / 21c',
      'Oracle SQL Developer',
      'SQL*Plus',
      'PL/SQL',
      'RMAN',
      'Data Pump (expdp / impdp)',
      'AWR & EXPLAIN PLAN',
      'Linux Shell Scripting',
    ],
    projects: [
      {
        title: 'Core Banking Settlement PL/SQL Engine',
        scope: 'PL/SQL Packages + Triggers + Bulk Processing',
        description:
          'High-throughput ledger reconciliation suite processing daily batch settlements with rollback-safe audit logging.',
      },
      {
        title: 'SQL Performance Tuning & Partitioning Audit',
        scope: 'EXPLAIN PLAN + Indexing + Table Partitioning',
        description:
          'Refactored slow multi-million-row reporting queries reducing execution latency by over 80%.',
      },
      {
        title: 'Oracle RMAN Backup & Point-in-Time Recovery Lab',
        scope: 'CDB/PDB + RMAN + Data Pump',
        description:
          'Simulated production corruption and executed verified tablespace and point-in-time database recovery.',
      },
    ],
    outcomes: {
      roles: [
        'Oracle PL/SQL Developer',
        'Oracle Database Administrator (Junior DBA)',
        'Enterprise SQL & Database Engineer',
        'ERP / Financial Systems Support Engineer',
      ],
      highlights: [
        'Balanced mastery of both PL/SQL application engineering and core DBA operations',
        'Hands-on query execution plan reading and RMAN disaster recovery drills',
        'Targeted interview preparation for enterprise banking, consulting, and ERP teams',
      ],
    },
    seoTitle: 'Oracle SQL, PL/SQL & DBA Course | Qubrex',
    seoDescription:
      '4-month Oracle SQL, PL/SQL & DBA course covering performance tuning, CDB/PDB architecture and RMAN backup and recovery at Qubrex for ₹36,000.',
  },
  {
    slug: 'software-testing-and-qa-automation',
    title: 'Software Testing & QA Automation',
    shortTitle: 'Software Testing & QA',
    category: 'IT & Core',
    duration: '4 Months',
    fee: '₹36,000',
    feeNumeric: 36000,
    regularFeeNumeric: 46000,
    format: 'Live Mentor-Led Cohort',
    level: 'Beginner to SDET Ready',
    summary:
      'Master manual QA fundamentals, API testing with Postman, UI automation with Selenium & Playwright, performance testing, and CI test pipelines.',
    heroHeadline: 'Engineer reliable automated test suites across web UIs, REST APIs, and CI/CD pipelines.',
    overview:
      'Modern engineering teams hire Software Development Engineers in Test (SDETs) who combine sharp manual QA judgment with reliable automation code. Over four hands-on months, you master SDLC/STLC, test design techniques, SQL data validation, API automation with Postman & REST Assured, cross-browser UI frameworks in Selenium (Java) and Playwright (TypeScript), performance testing with JMeter, and GitHub Actions CI reporting.',
    audience: [
      'Graduates from CS, IT, or non-CS backgrounds entering high-demand QA & SDET careers',
      'Manual testers transitioning into Selenium, Playwright, and API test automation',
      'Engineers aiming to own quality gates and automated regression suites in agile teams',
    ],
    image: '/images/courses/course_software_testing_1795174898503.jpg',
    imageAlt: 'Software QA automation workstation showing Playwright and Selenium test pass matrix and API assertions',
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Manual Testing, QA Strategy & SQL Validation',
        duration: 'Weeks 1–3',
        topics: [
          'SDLC, STLC, Agile sprints, boundary value analysis, and equivalence partitioning',
          'Writing crisp test plans, traceability matrices, and reproducible Jira bug reports',
          'SQL verification queries to validate backend database state after UI actions',
        ],
        deliverable: 'Complete test plan, RTM, and bug-tracking dossier for an e-commerce app',
      },
      {
        moduleNumber: '02',
        title: 'API Testing & Contract Automation (Postman + REST Assured)',
        duration: 'Weeks 4–7',
        topics: [
          'HTTP methods, status codes, headers, OAuth/JWT tokens, and JSON Schema assertions',
          'Postman collections, Newman CLI runners, and data-driven environment variables',
          'Automated REST API test suites using Java + REST Assured + TestNG',
        ],
        deliverable: 'Automated 50+ endpoint API regression suite running via CLI',
      },
      {
        moduleNumber: '03',
        title: 'Web Automation with Selenium WebDriver & Page Object Model',
        duration: 'Weeks 8–11',
        topics: [
          'Core Java for QA, robust CSS/XPath locators, explicit waits, and dynamic DOM handling',
          'Page Object Model (POM) architecture, TestNG parallel runs, and Cucumber BDD basics',
          'Cross-browser grid execution, screenshots on failure, and Extent/Allure reporting',
        ],
        deliverable: 'Maintainable Selenium + POM hybrid automation framework in Java',
      },
      {
        moduleNumber: '04',
        title: 'Modern Playwright, JMeter Load Testing & CI/CD',
        duration: 'Weeks 12–16',
        topics: [
          'Fast, flake-free E2E testing in Playwright (TypeScript) with network mocking & traces',
          'Performance and load benchmarking (throughput, p95 latency) with Apache JMeter',
          'Integrating test suites into GitHub Actions CI gates and SDET mock interviews',
        ],
        deliverable: 'CI-integrated Playwright E2E suite + JMeter load test benchmark report',
      },
    ],
    tools: [
      'Selenium WebDriver',
      'Playwright',
      'Cypress',
      'Postman',
      'REST Assured',
      'Apache JMeter',
      'Java & TypeScript',
      'TestNG / JUnit 5',
      'SQL',
      'Git & GitHub Actions',
      'Jira',
      'Allure Reports',
    ],
    projects: [
      {
        title: 'Hybrid E-Commerce Selenium + POM Framework',
        scope: 'Java + Selenium + TestNG + Allure',
        description:
          'Data-driven checkout and inventory test suite running parallel cross-browser checks with trace logs.',
      },
      {
        title: 'Playwright Full-Stack E2E & Network Mock Suite',
        scope: 'Playwright + TypeScript + GitHub Actions',
        description:
          'Zero-flake UI + API hybrid regression suite blocking broken pull requests automatically on CI.',
      },
      {
        title: 'Banking API & Load Stress Benchmark',
        scope: 'Postman + Newman + Apache JMeter',
        description:
          'Automated authentication and ledger API contract tests paired with 1,000-concurrent-user load profiles.',
      },
    ],
    outcomes: {
      roles: [
        'QA Automation Engineer',
        'Software Development Engineer in Test (SDET)',
        'Manual & API Test Engineer',
        'Performance & Quality Assurance Analyst',
      ],
      highlights: [
        'Dual fluency across enterprise Selenium (Java) and modern Playwright (TypeScript)',
        'End-to-end API, UI, database SQL, and JMeter performance verification skills',
        'CI-connected GitHub automation repositories ready for live hiring demos',
      ],
    },
    seoTitle: 'Software Testing & QA Automation Course | Qubrex',
    seoDescription:
      '4-month Software Testing & QA Automation course covering manual QA, Selenium, Playwright, Postman, JMeter and CI/CD tools at Qubrex for ₹36,000.',
  },
  {
    slug: 'ui-ux-product-design',
    title: 'UI/UX Product Design',
    shortTitle: 'UI/UX Product Design',
    category: 'Design',
    duration: '5 Months',
    fee: '₹36,000',
    feeNumeric: 36000,
    regularFeeNumeric: 46000,
    format: 'Live Studio Cohort',
    level: 'Beginner to Product Designer',
    summary:
      'Master user research, information architecture, Figma design systems, interactive prototyping, and developer handoff for digital products.',
    heroHeadline: 'Design intuitive software interfaces backed by user research, systems thinking, and sharp craft.',
    overview:
      'Product design goes far beyond visual polish. Over five studio-led months, you learn qualitative and quantitative UX research, user flows, wireframing, typographic and spatial hierarchy, variable-driven Figma design systems, micro-interaction prototyping, accessibility compliance, and engineering handoff.',
    audience: [
      'Aspiring designers transitioning from graphic design, engineering, or non-tech fields',
      'Junior UI designers seeking deeper UX research, product strategy, and design systems rigor',
      'Frontend developers wanting systematic visual craft and product thinking',
    ],
    image: CATEGORY_IMAGES['Design'],
    imageAlt: 'UI/UX product design studio workstation with wireframe grids and stylus',
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Design Thinking, User Research & Problem Framing',
        duration: 'Weeks 1–4',
        topics: [
          'User interviews, contextual inquiry, affinity mapping, and journey maps',
          'Competitive teardowns, problem statements, and product KPI alignment',
          'Information architecture, card sorting, and task-flow optimization',
        ],
        deliverable: 'UX research synthesis deck and validated user flow architecture',
      },
      {
        moduleNumber: '02',
        title: 'Wireframing, Spatial Grids & Visual Craft',
        duration: 'Weeks 5–8',
        topics: [
          'Low-to-mid fidelity wireframing and rapid concept validation',
          '8pt spatial grids, responsive breakpoints, and typographic scale math',
          'Color systems, WCAG AA/AAA contrast compliance, and iconography precision',
        ],
        deliverable: 'Responsive web and mobile wireframe system across 3 breakpoints',
      },
      {
        moduleNumber: '03',
        title: 'Figma Design Systems, Tokens & Component Architecture',
        duration: 'Weeks 9–13',
        topics: [
          'Auto Layout mastery, component properties, variants, and slot patterns',
          'Design tokens (color, spacing, elevation) with Figma Variables & light/dark modes',
          'Documenting usage rules, empty states, error states, and edge cases',
        ],
        deliverable: 'Multi-theme Figma component library with tokenized documentation',
      },
      {
        moduleNumber: '04',
        title: 'Prototyping, Usability Testing & Developer Handoff',
        duration: 'Weeks 14–17',
        topics: [
          'Interactive micro-transitions, conditional flows, and Smart Animate',
          'Moderated usability testing, task completion metrics, and iteration loops',
          'Dev Mode specs, redlines, CSS token export, and engineer collaboration',
        ],
        deliverable: 'Usability-tested interactive prototype with iteration report',
      },
      {
        moduleNumber: '05',
        title: 'Case Study Storytelling & Portfolio Defense',
        duration: 'Weeks 18–20',
        topics: [
          'Structuring outcome-driven UX case studies (problem, tradeoffs, impact)',
          'Whiteboard design challenges and app critique interview drills',
          'Publishing a custom portfolio site and live review with design leads',
        ],
        deliverable: 'Three end-to-end case studies presented in a personal design portfolio',
      },
    ],
    tools: [
      'Figma',
      'FigJam',
      'Figma Variables & Tokens',
      'Framer',
      'Maze / UsabilityHub',
      'Notion',
      'Lottie',
      'WCAG Contrast Tools',
    ],
    projects: [
      {
        title: 'B2B SaaS Analytics & Workflow Platform',
        scope: 'Web App + Tokenized Design System',
        description:
          'Complex data-dense dashboard redesigned from user interviews to an accessible component library.',
      },
      {
        title: 'Consumer Fintech Onboarding & Payments App',
        scope: 'iOS / Android Mobile Flows + Prototype',
        description:
          'Streamlined KYC and bill-split experience validated across 12 moderated usability test sessions.',
      },
      {
        title: 'Responsive EdTech Learning Portal',
        scope: 'Research + Architecture + Handoff',
        description:
          'End-to-end course discovery and progress tracker built with full responsive specs for engineering.',
      },
    ],
    outcomes: {
      roles: [
        'UI/UX Designer',
        'Product Designer',
        'Design Systems Designer',
        'UX Researcher & Interaction Designer',
      ],
      highlights: [
        'Three deep, research-backed case studies ready for hiring manager scrutiny',
        'Fluency in Figma Variables, component architecture, and engineering handoff',
        'Simulated whiteboard challenges and portfolio critique sessions',
      ],
    },
    seoTitle: 'UI/UX Product Design Course | Qubrex',
    seoDescription:
      '5-month UI/UX Product Design course covering user research, Figma design systems, prototyping and portfolio building, at Qubrex for ₹36,000.',
  },
  {
    slug: 'graphic-design-and-visual-communication',
    title: 'Graphic Design & Visual Communication',
    shortTitle: 'Graphic Design',
    category: 'Design',
    duration: '4 Months',
    fee: '₹36,000',
    feeNumeric: 36000,
    regularFeeNumeric: 46000,
    format: 'Live Studio Cohort',
    level: 'Beginner to Studio-Ready',
    summary:
      'Master brand identity systems, editorial typography, packaging, digital campaign creatives, and print production workflows.',
    heroHeadline: 'Craft distinctive brand identities, editorial layouts, and high-impact visual systems.',
    overview:
      'This four-month studio program grounds you in timeless visual communication principles alongside modern Adobe Creative Cloud and digital brand workflows. You learn grid theory, expressive typography, logo construction, brand guidelines, packaging dielines, motion graphics essentials, and commercial print preparation.',
    audience: [
      'Creative beginners building a commercial career in branding and visual design',
      'Social media creators and marketers wanting formal typography and layout mastery',
      'Freelancers aiming to deliver complete, agency-grade brand identity packages',
    ],
    image: '/images/courses/course_graphic_design_1795172782410.jpg',
    imageAlt: 'Graphic design studio desk with typography specimen, Pantone swatches, packaging prototype, and vector logo grid',
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Visual Foundations, Composition & Color Theory',
        duration: 'Weeks 1–4',
        topics: [
          'Gestalt principles, visual hierarchy, negative space, and balance',
          'Color psychology, Pantone/CMYK vs RGB color management, and contrast',
          'Vector illustration precision and bezier mastery in Adobe Illustrator',
        ],
        deliverable: 'Geometric icon series and poster grid composition collection',
      },
      {
        moduleNumber: '02',
        title: 'Editorial Typography & Multi-Page Layout',
        duration: 'Weeks 5–8',
        topics: [
          'Typeface anatomy, pairing systems, kerning, tracking, and baseline grids',
          'Swiss modular grids for magazines, pitch decks, and brand lookbooks',
          'Print layout, bleeds, margins, and prepress packaging in Adobe InDesign',
        ],
        deliverable: '16-page editorial brand book and print-ready specification PDF',
      },
      {
        moduleNumber: '03',
        title: 'Brand Identity Systems & Packaging Design',
        duration: 'Weeks 9–12',
        topics: [
          'Brand strategy briefs, logomark construction, and responsive lockups',
          'Packaging dielines, label typography, and realistic 3D product mockups',
          'Photo retouching, compositing, and campaign key visuals in Photoshop',
        ],
        deliverable: 'Complete brand identity & packaging system for a D2C consumer brand',
      },
      {
        moduleNumber: '04',
        title: 'Digital Campaigns, Motion Essentials & Portfolio',
        duration: 'Weeks 13–16',
        topics: [
          'Social campaign systems, performance ad creatives, and web hero visuals',
          'Basic kinetic typography and brand reveal reels in After Effects / Figma',
          'Client pitching, pricing retainers, and Behance/portfolio presentation',
        ],
        deliverable: 'Curated Behance & web portfolio with 4 commercial-grade projects',
      },
    ],
    tools: [
      'Adobe Illustrator',
      'Adobe Photoshop',
      'Adobe InDesign',
      'Figma',
      'After Effects (Basics)',
      'Adobe Firefly',
      'Behance',
    ],
    projects: [
      {
        title: 'Full Brand Identity & Style Guide',
        scope: 'Logo System + Typography + Brand Book',
        description:
          'Original corporate identity featuring primary/secondary marks, grid rules, stationery, and digital guidelines.',
      },
      {
        title: 'Consumer Packaging & Retail Collateral',
        scope: 'Dieline + 3D Mockup + Prepress PDF',
        description:
          'Print-ready packaging suite for a specialty food or skincare brand with CMYK spot-color specs.',
      },
      {
        title: 'Multi-Channel Launch Campaign Kit',
        scope: 'Key Visuals + Editorial Spreads + Social',
        description:
          'Cohesive visual campaign spanning outdoor billboards, magazine spreads, and digital ad sets.',
      },
    ],
    outcomes: {
      roles: [
        'Graphic Designer',
        'Brand Identity Designer',
        'Visual Communication Specialist',
        'Creative Studio Designer',
      ],
      highlights: [
        'Agency-ready portfolio covering identity, print, packaging, and digital campaigns',
        'Critique-driven studio sessions sharpening typographic and spatial judgment',
        'Commercial workflow readiness from client brief to print-vendor handoff',
      ],
    },
    seoTitle: 'Graphic Design & Visual Communication Course | Qubrex',
    seoDescription:
      '4-month Graphic Design & Visual Communication course covering Illustrator, Photoshop, InDesign, branding, typography and packaging for ₹36,000.',
  },
  {
    slug: 'digital-marketing-with-ai-tools',
    title: 'Digital Marketing with AI Tools',
    shortTitle: 'Digital Marketing + AI',
    category: 'Marketing',
    duration: '4 Months',
    fee: '₹36,000',
    feeNumeric: 36000,
    regularFeeNumeric: 46000,
    format: 'Live Campaign Cohort',
    level: 'Beginner to Growth Strategist',
    summary:
      'Execute full-funnel SEO, content engines, social growth, marketing automation, and AI-accelerated campaign workflows.',
    heroHeadline: 'Build compounding organic acquisition, email retention, and AI-powered content engines.',
    overview:
      'Modern marketers combine strategic customer insight with AI-augmented execution speed. Over four months, you learn technical and on-page SEO, search intent modeling, AI-assisted copy and creative production, CRM/email lifecycle automation, GA4 analytics, and cross-channel campaign attribution.',
    audience: [
      'Graduates and career switchers entering digital growth and brand marketing',
      'Founders and small-business operators building in-house acquisition channels',
      'Content writers and coordinators stepping up into full-funnel marketing leadership',
    ],
    image: CATEGORY_IMAGES['Marketing'],
    imageAlt: 'Digital marketing analytics workspace displaying conversion growth trends',
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Digital Strategy, Buyer Psychology & Funnel Architecture',
        duration: 'Weeks 1–3',
        topics: [
          'ICP mapping, positioning statements, and messaging frameworks',
          'Full-funnel conversion architecture (TOFU, MOFU, BOFU) and landing pages',
          'AI workflows for audience research and competitor intelligence',
        ],
        deliverable: 'Go-to-market positioning and funnel blueprint for a live brand',
      },
      {
        moduleNumber: '02',
        title: 'Technical SEO, Content Engines & AI Search Readiness',
        duration: 'Weeks 4–7',
        topics: [
          'Keyword clustering, topical authority maps, and search intent analysis',
          'Technical SEO audits: crawlability, schema markup (JSON-LD), Core Web Vitals',
          'Human-in-the-loop AI editorial pipelines for high-ranking long-form content',
        ],
        deliverable: 'Complete technical SEO audit and 90-day content roadmap',
      },
      {
        moduleNumber: '03',
        title: 'Social Distribution, Email Lifecycle & Marketing Automation',
        duration: 'Weeks 8–12',
        topics: [
          'B2B LinkedIn & short-form video distribution systems',
          'Lifecycle email sequences, segmentation, and lead scoring in HubSpot/Mailchimp',
          'Zapier/Make AI automations connecting lead forms, CRMs, and reporting',
        ],
        deliverable: 'Automated 5-stage email nurture and CRM workflow',
      },
      {
        moduleNumber: '04',
        title: 'GA4 Attribution, Paid Intro & Executive Reporting',
        duration: 'Weeks 13–16',
        topics: [
          'Google Analytics 4 event tracking, Tag Manager, and UTM governance',
          'Integrating Meta/Google paid amplification with organic campaigns',
          'Looker Studio KPI dashboards and agency/in-house interview prep',
        ],
        deliverable: 'Live Looker Studio growth dashboard and full GTM case study',
      },
    ],
    tools: [
      'Google Analytics 4',
      'Google Tag Manager',
      'Search Console',
      'Ahrefs / SEMrush',
      'HubSpot',
      'Looker Studio',
      'Make / Zapier',
      'ChatGPT / Claude / Gemini',
      'Meta Business Suite',
    ],
    projects: [
      {
        title: 'End-to-End SEO & Schema Overhaul',
        scope: 'SEMrush + Search Console + JSON-LD',
        description:
          'Audited site architecture, resolved crawl bottlenecks, and built a search-intent content cluster.',
      },
      {
        title: 'AI-Automated Lead Capture & CRM Nurture',
        scope: 'HubSpot + Make + GA4 Events',
        description:
          'Automated multi-touch onboarding flow tracking conversion milestones from landing page to booked call.',
      },
      {
        title: '90-Day Omnichannel Growth Strategy Deck',
        scope: 'Positioning + Channels + Budget Allocation',
        description:
          'Boardroom-ready acquisition plan with CAC targets, content cadence, and Looker Studio KPI tracking.',
      },
    ],
    outcomes: {
      roles: [
        'Digital Marketing Specialist',
        'SEO & Content Growth Strategist',
        'Marketing Automation Associate',
        'Growth Marketing Manager (Junior)',
      ],
      highlights: [
        'Hands-on mastery of GA4, Tag Manager, technical SEO, and CRM automation',
        'Practical AI toolkits that triple research and campaign execution velocity',
        'Portfolio of audited campaigns and live reporting dashboards',
      ],
    },
    seoTitle: 'Digital Marketing with AI Tools Course | Qubrex',
    seoDescription:
      '4-month Digital Marketing with AI Tools course covering SEO, GA4, CRM automation, content systems and live campaign work at Qubrex for ₹36,000.',
  },
  {
    slug: 'embedded-systems-and-iot',
    title: 'Embedded Systems & IoT',
    shortTitle: 'Embedded & IoT',
    category: 'Embedded',
    duration: '5 Months',
    fee: '₹36,000',
    feeNumeric: 36000,
    regularFeeNumeric: 46000,
    format: 'Live Hardware Lab Cohort',
    level: 'Beginner to Firmware Engineer',
    summary:
      'Build connected hardware devices from bare-metal microcontroller firmware and RTOS tasks to MQTT cloud telemetry pipelines.',
    heroHeadline: 'Engineer connected hardware from register-level firmware to real-time IoT cloud telemetry.',
    overview:
      'Bridge silicon and cloud software across five hands-on months. You start with electronics fundamentals, C programming, and peripheral protocols (UART, SPI, I2C), advance to FreeRTOS multitasking on ARM Cortex-M and ESP32 platforms, and ship secure Wi-Fi/BLE/MQTT IoT nodes connected to live cloud dashboards.',
    audience: [
      'ECE, EEE, EIE, and Mechatronics graduates targeting core embedded product companies',
      'Software engineers looking to transition into firmware and edge-device engineering',
      'Hardware makers formalizing bare-metal, RTOS, and IoT security skills',
    ],
    image: CATEGORY_IMAGES['Embedded'],
    imageAlt: 'Embedded electronics hardware bench with microcontroller PCB and oscilloscope',
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Electronics Essentials, Embedded C & Memory Model',
        duration: 'Weeks 1–4',
        topics: [
          'Schematics reading, power rails, pull-ups, and multimeter/logic-analyzer debugging',
          'Pointers, bitwise manipulation, volatile, memory-mapped I/O, and linker scripts',
          'Startup code, vector tables, and bare-metal GPIO/Timer drivers',
        ],
        deliverable: 'Bare-metal interrupt-driven sensor sampler without vendor HAL bloat',
      },
      {
        moduleNumber: '02',
        title: 'Serial Buses, Sensors & Peripheral Drivers',
        duration: 'Weeks 5–8',
        topics: [
          'UART, I2C, SPI, ADC/DAC, and PWM motor/actuator control',
          'Writing reusable device drivers from component datasheets',
          'Debugging signal timing and bus arbitration on a digital logic analyzer',
        ],
        deliverable: 'Multi-sensor acquisition board driver suite (IMU + Environmental + OLED)',
      },
      {
        moduleNumber: '03',
        title: 'Real-Time Operating Systems (FreeRTOS)',
        duration: 'Weeks 9–12',
        topics: [
          'Task scheduling, priorities, queues, mutexes, semaphores, and event groups',
          'Interrupt-to-task deferred processing and deadlock/priority inversion prevention',
          'Low-power sleep modes and battery budget optimization for edge nodes',
        ],
        deliverable: 'Multi-task FreeRTOS firmware managing sampling, UI, and logging concurrently',
      },
      {
        moduleNumber: '04',
        title: 'IoT Connectivity, MQTT, BLE & OTA Security',
        duration: 'Weeks 13–17',
        topics: [
          'Wi-Fi/BLE stacks on ESP32, TLS mutual authentication, and MQTT brokers',
          'Over-The-Air (OTA) firmware updates with rollback verification',
          'Time-series telemetry ingestion and real-time cloud web dashboard',
        ],
        deliverable: 'End-to-end TLS-secured IoT telemetry node with OTA updates',
      },
      {
        moduleNumber: '05',
        title: 'Capstone Integration & Core Embedded Interviews',
        duration: 'Weeks 18–20',
        topics: [
          'Hardware-software integration testing and PCB design checklist review',
          'Embedded C pointer/memory/RTOS whiteboard interview drills',
          'Live hardware demonstration and portfolio review with firmware leads',
        ],
        deliverable: 'Production-style IoT edge gateway and telemetry system demonstration',
      },
    ],
    tools: [
      'Embedded C',
      'ARM Cortex-M (STM32)',
      'ESP32',
      'FreeRTOS',
      'STM32CubeIDE / ESP-IDF',
      'MQTT / Mosquitto',
      'BLE & Wi-Fi',
      'Logic Analyzer (Saleae)',
      'Oscilloscope',
      'Git',
    ],
    projects: [
      {
        title: 'Industrial Cold-Chain Telemetry Node',
        scope: 'ESP32 + FreeRTOS + MQTT over TLS',
        description:
          'Battery-optimized edge sensor sampling temperature/humidity via I2C, buffering offline, and syncing via TLS.',
      },
      {
        title: 'Bare-Metal STM32 Driver & CLI Framework',
        scope: 'STM32 + Register-Level C + UART/SPI',
        description:
          'Zero-HAL peripheral driver library with DMA-backed UART diagnostics shell.',
      },
      {
        title: 'Secure OTA Firmware Update Pipeline',
        scope: 'Dual-Partition Bootloader + Signed Images',
        description:
          'Resilient edge update architecture verifying cryptographic signatures and rolling back on boot failure.',
      },
    ],
    outcomes: {
      roles: [
        'Embedded Firmware Engineer',
        'IoT Systems Engineer',
        'Embedded Application Engineer',
        'Edge Hardware Verification Engineer',
      ],
      highlights: [
        'Datasheet-first driver development rather than copy-pasting Arduino sketches',
        'Real oscilloscope and logic-analyzer debugging fluency',
        'Deep preparation for core semiconductor and IoT product interviews',
      ],
    },
    seoTitle: 'Embedded Systems & IoT Course | Qubrex',
    seoDescription:
      '5-month Embedded Systems & IoT course covering Embedded C, STM32, ESP32, FreeRTOS and MQTT cloud pipelines in hardware labs at Qubrex for ₹36,000.',
  },
];

/** The lowest program fee, quoted as the starting price across the site. */
export const STARTING_FEE = '₹36,000';

/** Regular price and saving. The percentage is rounded down so it is never overstated. */
export function getOffer(course: Course) {
  return {
    regularFee: `₹${course.regularFeeNumeric.toLocaleString('en-IN')}`,
    percentOff: Math.floor((1 - course.feeNumeric / course.regularFeeNumeric) * 100),
  };
}

export const MAX_PERCENT_OFF = Math.max(...COURSES.map((course) => getOffer(course).percentOff));

export function getCourseBySlug(slug: string): Course | undefined {
  return COURSES.find((course) => course.slug === slug);
}

export function getRelatedCourses(currentCourse: Course, limit = 3): Course[] {
  const sameCategory = COURSES.filter(
    (c) => c.category === currentCourse.category && c.slug !== currentCourse.slug
  );
  const others = COURSES.filter(
    (c) => c.category !== currentCourse.category && c.slug !== currentCourse.slug
  );
  return [...sameCategory, ...others].slice(0, limit);
}
