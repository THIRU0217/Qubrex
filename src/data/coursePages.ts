// Keyword pages for individual courses, plus the Tamil Nadu hub. Facts come from
// src/data/courses.ts. Links inside copy use [text](/path).
import { BATCH_FAQ, courseFaqsBySlug, FEES_FAQ, LIVE_FAQ, PLACEMENT_FAQ } from './faqs';
import type { LandingPage } from './landingPages';

const IMG = '/images/courses';

export const COURSE_KEYWORD_PAGES: LandingPage[] = [
  {
    slug: 'machine-learning-course-puducherry',
    keyword: 'Machine learning course Puducherry',
    footerLabel: 'Machine learning course in Puducherry',
    title: 'Machine Learning Course Puducherry | Qubrex',
    description:
      'Machine learning course in Puducherry: regression, tree ensembles, clustering, deep learning and MLOps in a 6-month live cohort, online or in person. Enquire.',
    eyebrow: 'Machine Learning · Puducherry',
    h1: 'Machine learning course in Puducherry',
    intro:
      'Learn to build, evaluate and deploy machine learning models, from feature engineering and XGBoost to PyTorch and MLflow, in live mentor-led classes.',
    image: `${IMG}/track_it_core_1795167967167.jpg`,
    imageAlt: 'Machine learning course in Puducherry: workstation running model training code and charts',
    primaryCourse: 'data-science-and-generative-ai',
    relatedCourses: ['data-engineering', 'agentic-ai-and-llm-engineering', 'power-bi'],
    group: 'course',
    faqs: courseFaqsBySlug('data-science-and-generative-ai', 'machine learning course', {
      question: 'Is machine learning taught as a separate course?',
      answer:
        'Machine learning is taught inside the Data Science & Generative AI program, which covers classical machine learning, deep learning and MLOps alongside Python, SQL and Generative AI.',
    }),
    sections: [
      {
        heading: 'What a machine learning course should teach',
        paragraphs: [
          'Machine learning is the practice of training models that learn patterns from data and make predictions about new cases: which customers are likely to cancel, which transactions look unusual or how much stock a store will need next month. The hard part is rarely the algorithm itself. It is preparing reliable features, choosing a fair way to measure accuracy and explaining a prediction to the people who will act on it.',
          'At Qubrex, machine learning is taught inside the six-month Data Science & Generative AI program, so you learn it together with the Python, SQL and statistics that real machine learning work depends on.',
        ],
      },
      {
        heading: 'Machine learning topics in the syllabus',
        paragraphs: ['The second module is dedicated to classical machine learning:'],
        bullets: [
          'Feature engineering, regression, tree ensembles such as XGBoost and LightGBM, and support vector machines.',
          'Customer segmentation with clustering, dimensionality reduction with PCA and anomaly detection.',
          'Cross-validation, handling class imbalance and explaining predictions with SHAP values.',
        ],
      },
      {
        heading: 'From deep learning to deployment',
        paragraphs: [
          'The third module moves into deep learning with PyTorch: tensors, autograd, convolutional networks and sequence models, then tokenisation, attention and embeddings with Hugging Face. You fine-tune a classifier on a custom dataset and serve it through FastAPI.',
          'The final module covers MLOps: experiment tracking and a model registry in MLflow, Docker deployment, and monitoring for data drift and inference latency, so your models keep working after they ship.',
        ],
      },
      {
        heading: 'Who joins, and how classes run',
        paragraphs: [
          'The program starts at beginner level. Graduates in engineering, mathematics, statistics and commerce join, along with software and BI analysts moving into machine learning roles. Classes are live and mentor-led in Puducherry or online, in morning, evening and weekend batches, and each module ends with a deliverable that a mentor reviews one to one.',
        ],
      },
      {
        heading: 'Roles this course prepares you for',
        paragraphs: [
          'The course is built around four roles. A Machine Learning Engineer builds, deploys and monitors models in production. A Data Scientist analyses data and builds models to answer business questions. An Applied AI or GenAI Engineer builds products on top of language models, and a Decision Analytics Specialist turns model output into recommendations for managers. Your projects are chosen so you can discuss each of these in interviews.',
        ],
      },
      {
        heading: 'Projects and placement support',
        paragraphs: [
          'Portfolio projects include a churn and credit risk prediction engine with an explainability dashboard, a multilingual ticket triage classifier and an automated demand forecasting service with weekly retraining hooks. Placement support covers portfolio reviews and mock interviews for roles such as Machine Learning Engineer and Data Scientist, without a job guarantee. If you would rather build the pipelines that feed models, see the [data engineering course](/data-engineering-course-puducherry).',
        ],
      },
    ],
  },
  {
    slug: 'power-bi-course-puducherry',
    keyword: 'Power BI course Puducherry',
    footerLabel: 'Power BI course in Puducherry',
    title: 'Power BI Course Puducherry | Qubrex',
    description:
      'Power BI course in Puducherry: SQL, Power Query, star-schema modeling, DAX and executive dashboards in a 3-month live cohort, online or in person. Enquire now.',
    eyebrow: 'Power BI · Puducherry',
    h1: 'Power BI course in Puducherry',
    intro:
      'Go beyond drag-and-drop charts: learn the data modeling and DAX that make Power BI reports fast, accurate and trusted, in three months of live classes.',
    image: `${IMG}/course_power_bi_1795173058723.jpg`,
    imageAlt: 'Power BI course in Puducherry: executive dashboard with KPI cards and trend charts on a monitor',
    primaryCourse: 'power-bi',
    relatedCourses: ['data-engineering', 'data-science-and-generative-ai'],
    group: 'course',
    faqs: courseFaqsBySlug('power-bi', 'Power BI course', {
      question: 'Do I need to know programming for Power BI?',
      answer:
        'No. The course starts at beginner level and teaches the SQL you need from the foundations before moving on to Power Query and DAX.',
    }),
    sections: [
      {
        heading: 'Why Power BI skills need modeling, not just charts',
        paragraphs: [
          'Most people can build a chart in Power BI within an hour. Far fewer can build a report that still gives the right answer when a manager filters by region, compares this quarter with last year and drills into a single product. That reliability comes from three skills: clean data preparation, a well-designed data model and DAX measures written with a clear understanding of filter context.',
          'The Qubrex Power BI course is built around those three skills, and it treats dashboard design as the last step rather than the first.',
        ],
      },
      {
        heading: 'What the four modules cover',
        paragraphs: ['The course runs for twelve weeks in four modules:'],
        bullets: [
          'Analytical SQL and Power Query (M) for cleaning and combining data from databases, CSV files, Excel workbooks and REST APIs, including query folding and incremental refresh.',
          'Star-schema data modeling: fact and dimension tables, relationships, date tables and fixing many-to-many problems.',
          'DAX: row and filter context, CALCULATE, ranking and time intelligence such as year-on-year growth and rolling averages.',
          'Executive dashboard design, Power BI Service workspaces, scheduled refresh and Row-Level Security.',
        ],
      },
      {
        heading: 'Who the course suits',
        paragraphs: [
          'It starts at beginner level. Graduates from commerce, finance, operations and engineering join, as do Excel analysts who want automated reporting and operations or finance professionals who track KPIs for leadership. You do not need a programming background, because SQL is taught from the foundations.',
        ],
      },
      {
        heading: 'Live classes, projects and placement support',
        paragraphs: [
          'Classes are live and mentor-led in Puducherry or online, in morning, evening and weekend batches. You build three portfolio reports: an executive revenue, margin and retention suite with Row-Level Security, a supply chain and inventory tracker, and a people analytics and attrition report.',
          'The syllabus is aligned with the skill areas of the Microsoft PL-300 Data Analyst exam. Placement support includes portfolio reviews and mock interviews for roles such as Power BI Developer and Business Intelligence Analyst; it prepares you for interviews but does not guarantee a job.',
        ],
      },
      {
        heading: 'Roles this course prepares you for',
        paragraphs: [
          'The course is built around four roles: Power BI Developer, Business Intelligence Analyst, Data and Reporting Analyst, and MIS and Operations Analytics Specialist. All four turn raw business data into reports that managers trust. Developers focus more on data models and DAX, analysts on answering business questions, and MIS specialists on the operational reports that teams rely on every week.',
        ],
      },
      {
        heading: 'Fees and a natural next step',
        paragraphs: [
          'The offer fee is ₹36,000, reduced from the regular ₹46,000, with installment plans on request. If you later want to build the pipelines that feed your reports, the [data engineering course](/data-engineering-course-puducherry) is the natural next program.',
        ],
      },
    ],
  },
  {
    slug: 'java-full-stack-course-puducherry',
    keyword: 'Java full stack course Puducherry',
    footerLabel: 'Java full stack course in Puducherry',
    title: 'Java Full Stack Course Puducherry | Qubrex',
    description:
      'Java full stack course in Puducherry: Core Java 21, Spring Boot 3, Spring Security, React and Spring AI over 6 months, live online or in person. Enquire now.',
    eyebrow: 'Java Full Stack · Puducherry',
    h1: 'Java full stack course in Puducherry',
    intro:
      'Build enterprise web applications with Core Java, Spring Boot and React, and add AI features with Spring AI, in a six-month mentor-led cohort.',
    image: `${IMG}/course_ai_java_fullstack_1795173057436.jpg`,
    imageAlt: 'Java full stack course in Puducherry: Spring Boot and React code open on two monitors',
    primaryCourse: 'ai-java-fullstack-development',
    relatedCourses: ['ai-python-fullstack-development', 'full-stack-development-mern-nextjs-ai', 'cloud-computing-and-devops'],
    group: 'course',
    faqs: courseFaqsBySlug('ai-java-fullstack-development', 'Java full stack course', {
      question: 'Should I choose Java or Python for full stack?',
      answer:
        'Choose Java if you are aiming at enterprise, banking or fintech teams that run Spring Boot. Choose AI + Python Fullstack if you are more drawn to AI and data work. Both run for six months with the same offer fee.',
    }),
    sections: [
      {
        heading: 'Why Java full stack skills stay in demand',
        paragraphs: [
          'Banks, insurers, e-commerce platforms and large IT services teams run much of their software on Java and Spring Boot. These systems handle payments, records and transactions that must stay correct, secure and maintainable for years. A Java full stack developer works across that back end and the web interface on top of it.',
          'The AI + Java Fullstack Development program at Qubrex follows the stack those teams use, and adds Spring AI so you can bring language model features into enterprise applications.',
        ],
      },
      {
        heading: 'Syllabus over twenty-four weeks',
        paragraphs: ['The program is divided into five modules:'],
        bullets: [
          'Core Java 21: object-oriented design, generics, streams, lambdas, multithreading and JUnit 5 testing.',
          'Relational modeling in PostgreSQL or MySQL, JPA and Hibernate, and Spring Boot 3 REST services with Flyway migrations.',
          'Spring Security with JWT, microservice communication through an API gateway, Kafka or RabbitMQ basics and Redis caching.',
          'Spring AI with vector stores, and a React and TypeScript front end with role-based dashboards.',
          'Docker images, GitHub Actions CI, cloud deployment and Java interview preparation.',
        ],
      },
      {
        heading: 'Who should join',
        paragraphs: [
          'The course starts at beginner level and builds to enterprise-ready work. It suits engineering graduates targeting product companies and IT services, Java learners who want to move beyond console programs, and developers aiming for fintech, e-commerce or SaaS engineering teams.',
        ],
      },
      {
        heading: 'Projects you build',
        paragraphs: [
          'Your portfolio includes a banking and expense microservices suite with idempotent transactions and Kafka audit events, an AI policy and compliance assistant built with Spring AI that answers with source citations, and a hospital appointment and billing platform with role-based access.',
        ],
      },
      {
        heading: 'Roles this course prepares you for',
        paragraphs: [
          'The course prepares you for four roles: Java Full Stack Developer, Spring Boot Backend Engineer, Enterprise Software Engineer and AI-Enabled Java Developer. Backend roles focus on APIs, security and data; full stack roles add the React interface; and AI-enabled Java roles add Spring AI features such as document assistants. Interview preparation covers Java concurrency, Spring internals and data structures.',
        ],
      },
      {
        heading: 'Classes, fees and placement support',
        paragraphs: [
          'Classes are live and mentor-led in Puducherry or online, in morning, evening and weekend batches. The offer fee is ₹36,000 (regular ₹46,000), with installments on request. Placement support covers portfolio reviews and mock interviews on Java concurrency, Spring internals and data structures, for roles such as Java Full Stack Developer and Spring Boot Backend Engineer. It does not guarantee a job.',
        ],
      },
    ],
  },
  {
    slug: 'mern-stack-course-puducherry',
    keyword: 'MERN stack course Puducherry',
    footerLabel: 'MERN stack course in Puducherry',
    title: 'MERN Stack Course Puducherry | Qubrex',
    description:
      'MERN stack course in Puducherry: MongoDB, Express, React and Node.js with TypeScript, Next.js and AI features over 6 months, live online or in person. Enquire.',
    eyebrow: 'MERN Stack · Puducherry',
    h1: 'MERN stack course in Puducherry',
    intro:
      'Learn MongoDB, Express, React and Node.js the way product teams use them today, with TypeScript, Next.js and AI features, in six months of live classes.',
    image: `${IMG}/course_full_stack_1795172782475.jpg`,
    imageAlt: 'MERN stack course in Puducherry: React front end and Node.js API code side by side',
    primaryCourse: 'full-stack-development-mern-nextjs-ai',
    relatedCourses: ['ai-java-fullstack-development', 'ai-python-fullstack-development'],
    group: 'course',
    faqs: courseFaqsBySlug('full-stack-development-mern-nextjs-ai', 'MERN stack course', {
      question: 'Is this a pure MERN course?',
      answer:
        'It covers all four MERN technologies in depth, and adds TypeScript, Next.js, PostgreSQL and AI features, because modern MERN teams use them alongside MongoDB, Express, React and Node.js.',
    }),
    sections: [
      {
        heading: 'What the MERN stack is',
        paragraphs: [
          'MERN stands for MongoDB, Express, React and Node.js. Together they let you build a complete web application in one language, JavaScript, from the database query to the button a user clicks. That single-language approach is one reason MERN is popular with startups and product teams that want developers who can work across the whole application.',
          'The Qubrex Full Stack Development (MERN + Next.js + AI) program teaches the classic MERN stack with TypeScript, and adds Next.js and PostgreSQL because modern MERN teams use them alongside the original four.',
        ],
      },
      {
        heading: 'How each layer of the stack is covered',
        paragraphs: [
          'The course runs for twenty-four weeks. It starts with modern TypeScript, HTML, CSS and accessibility, then covers the stack layer by layer:',
        ],
        bullets: [
          'React 19: hooks, custom hooks, routing, form validation with Zod, data caching and component testing with Vitest.',
          'Node.js and Express: REST API design, JWT authentication, role-based access, rate limiting and structured error handling.',
          'MongoDB: document modeling and aggregation pipelines, with PostgreSQL for relational data and Redis for caching and job queues.',
          'Next.js App Router: Server Components, Server Actions, streaming server rendering, payments, file uploads and email.',
        ],
      },
      {
        heading: 'AI features and deployment',
        paragraphs: [
          'The final module adds AI to a MERN application: calling language model APIs, streaming responses, vector search with retrieval-augmented generation and structured JSON extraction with guardrails. Along the way you containerise applications with Docker and deploy them through CI/CD pipelines, so every project is live rather than local.',
        ],
      },
      {
        heading: 'Who it suits',
        paragraphs: [
          'The program starts at beginner level and builds to production-ready work. It suits final-year students and recent graduates, IT support or QA professionals moving into development, and self-taught developers who want code reviews and deployment discipline.',
        ],
      },
      {
        heading: 'Roles this course prepares you for',
        paragraphs: [
          'The course is built around four roles: Full Stack Developer, Frontend Engineer working in React and Next.js, Backend Software Engineer and AI Product Engineer. Frontend roles centre on React and Next.js, backend roles on Node.js, Express and databases, and full stack roles on both. AI Product Engineer roles add language model features to web products, which the final module and the documentation assistant project prepare you for.',
        ],
      },
      {
        heading: 'Projects, fees and placement support',
        paragraphs: [
          'You build a multi-tenant sprint workspace with React, Node.js and MongoDB, a server-rendered commerce and billing platform, and an AI knowledge assistant for documentation. Classes are live in Puducherry or online, in morning, evening and weekend batches. The offer fee is ₹36,000 (regular ₹46,000). Placement support includes portfolio reviews and mock interviews on system design and live coding, without a job guarantee.',
        ],
      },
    ],
  },
  {
    slug: 'cloud-devops-course-puducherry',
    keyword: 'Cloud and DevOps course Puducherry',
    footerLabel: 'Cloud and DevOps course in Puducherry',
    title: 'Cloud and DevOps Course Puducherry | Qubrex',
    description:
      'Cloud and DevOps course in Puducherry: Linux, AWS, Docker, Kubernetes, Terraform, CI/CD and monitoring over 5 months, live online or in person. Enquire now.',
    eyebrow: 'Cloud & DevOps · Puducherry',
    h1: 'Cloud and DevOps course in Puducherry',
    intro:
      'Learn to build, automate and monitor cloud infrastructure on AWS with Terraform, Kubernetes and GitHub Actions, in five months of live mentor-led classes.',
    image: `${IMG}/course_cloud_devops_1795172781979.jpg`,
    imageAlt: 'Cloud and DevOps course in Puducherry: infrastructure monitoring dashboards and a terminal',
    primaryCourse: 'cloud-computing-and-devops',
    relatedCourses: ['cybersecurity-and-ethical-hacking', 'full-stack-development-mern-nextjs-ai'],
    group: 'course',
    faqs: courseFaqsBySlug('cloud-computing-and-devops', 'cloud and DevOps course', {
      question: 'Do I need prior experience for cloud and DevOps?',
      answer:
        'The course is pitched at intermediate level. It suits learners who are comfortable using a computer and willing to work at the command line; an advisor can check your background before you enrol.',
    }),
    sections: [
      {
        heading: 'What cloud and DevOps engineers do',
        paragraphs: [
          'Every web application needs servers, networks, databases and a safe way to release new versions. Cloud engineers design that infrastructure on platforms such as AWS. DevOps engineers automate how code moves from a developer’s laptop into production, and how the team finds out when something breaks. In many companies the two jobs overlap, which is why Qubrex teaches them as one program.',
        ],
      },
      {
        heading: 'Five modules over twenty weeks',
        paragraphs: ['The course is organised into five modules:'],
        bullets: [
          'Linux systems, networking, Nginx, TLS and shell automation with Bash and Python.',
          'AWS architecture: VPCs, subnets, EC2 Auto Scaling, load balancers, RDS, S3, CloudFront and least-privilege IAM.',
          'Docker images, Kubernetes deployments, services, Ingress and autoscaling, and Helm charts on EKS.',
          'Terraform modules and remote state, GitHub Actions pipelines, GitOps and blue-green or canary releases.',
          'Prometheus, Grafana and Alertmanager, centralised logging and live incident simulation drills.',
        ],
      },
      {
        heading: 'Who should join',
        paragraphs: [
          'The course is pitched at intermediate level. It suits system administrators and IT support engineers moving into cloud and SRE roles, backend and full-stack developers who want to own their deployments, and engineering graduates aiming for DevOps or platform engineering. If you are new to the command line, talk to an advisor about preparation before you enrol.',
        ],
      },
      {
        heading: 'Projects and certification alignment',
        paragraphs: [
          'You build a Terraform blueprint that provisions staging and production Kubernetes clusters on AWS, a zero-downtime delivery pipeline with vulnerability scans and canary rollouts, and an observability suite that tracks latency and error budgets. The syllabus is aligned with the skill areas of the AWS Solutions Architect and Certified Kubernetes Administrator exams; the course itself does not award those certifications.',
        ],
      },
      {
        heading: 'Roles this course prepares you for',
        paragraphs: [
          'The course prepares you for four roles: DevOps Engineer, Cloud Infrastructure Engineer, Junior Site Reliability Engineer and Platform Engineer. DevOps engineers own build and release pipelines; cloud infrastructure engineers design networks, compute and storage; site reliability engineers keep production healthy through monitoring and incident response; and platform engineers build the internal tools other developers deploy on. The incident simulation drills in the final module give you practice for the operational side of these jobs.',
        ],
      },
      {
        heading: 'Classes, fees and placement support',
        paragraphs: [
          'Classes are live and mentor-led in Puducherry or online, in morning, evening and weekend batches. The offer fee is ₹36,000 (regular ₹46,000), with installments on request. Placement support includes portfolio reviews and mock cloud architecture interviews for roles such as DevOps Engineer and Cloud Infrastructure Engineer. It does not guarantee a job.',
        ],
      },
    ],
  },
  {
    slug: 'cyber-security-course-puducherry',
    keyword: 'Cyber security course Puducherry',
    footerLabel: 'Cyber security course in Puducherry',
    title: 'Cyber Security Course Puducherry | Qubrex',
    description:
      'Cyber security course in Puducherry: networking, penetration testing, OWASP security, SIEM and incident response over 5 months, online or in person. Enquire.',
    eyebrow: 'Cyber Security · Puducherry',
    h1: 'Cyber security course in Puducherry',
    intro:
      'Learn both sides of security, testing systems ethically and defending them in a security operations centre, in five months of live mentor-led lab work.',
    image: `${IMG}/course_cybersecurity_1795172782350.jpg`,
    imageAlt: 'Cyber security course in Puducherry: security analyst workstation with network traffic and alert screens',
    primaryCourse: 'cybersecurity-and-ethical-hacking',
    relatedCourses: ['cloud-computing-and-devops', 'software-testing-and-qa-automation'],
    group: 'course',
    faqs: courseFaqsBySlug('cybersecurity-and-ethical-hacking', 'cyber security course', {
      question: 'Is ethical hacking included?',
      answer:
        'Yes. Network, web and API penetration testing are core parts of the course, practised in lab environments and paired with defensive SOC skills.',
    }),
    sections: [
      {
        heading: 'Offence and defence in one program',
        paragraphs: [
          'Security teams need two kinds of skill. Penetration testers find weaknesses before attackers do, and security analysts watch systems, investigate alerts and respond when something goes wrong. The Qubrex Cybersecurity & Ethical Hacking program teaches both, so you understand how attacks work and how they are detected and stopped.',
          'Offensive techniques are practised only in lab environments, never against systems you do not have permission to test.',
        ],
      },
      {
        heading: 'What you study',
        paragraphs: ['The course runs for twenty weeks in five modules:'],
        bullets: [
          'Networking and operating system internals: packet analysis with Wireshark, Linux privileges, Windows and Active Directory, and Python and Bash scripting.',
          'Reconnaissance, scanning with Nmap, vulnerability assessment and network penetration testing.',
          'Web and API penetration testing against the OWASP Top 10 with Burp Suite, including JWT attacks and secure code fixes.',
          'Blue team work: SIEM log correlation with Splunk or Wazuh, threat hunting, phishing investigation and MITRE ATT&CK mapping.',
          'A red-versus-blue capstone, CVSS risk scoring and remediation reports.',
        ],
      },
      {
        heading: 'Who should join',
        paragraphs: [
          'The program runs from foundational to practitioner level. It suits computer science and IT graduates aiming for SOC analyst or penetration tester roles, network and system administrators moving into security, and developers who want application security skills.',
        ],
      },
      {
        heading: 'Projects and reports',
        paragraphs: [
          'Security work is judged by its reports as much as its findings. You produce a lab network assessment with remediation steps, a VAPT report on a multi-role web application, a SIEM detection playbook for brute-force and lateral movement alerts and a final incident response dossier. These documents become the core of your portfolio.',
        ],
      },
      {
        heading: 'Roles this course prepares you for',
        paragraphs: [
          'The course prepares you for four roles: SOC Analyst at Tier 1 or Tier 2, Junior Penetration Tester, Application Security Engineer and Information Security Analyst. SOC analysts monitor alerts and investigate incidents; penetration testers look for weaknesses and write them up; application security engineers help developers fix flaws in code; and information security analysts look after risk and controls across an organisation. The course ends with a certification readiness roadmap, so you know which industry certifications to consider next.',
        ],
      },
      {
        heading: 'Classes, fees and placement support',
        paragraphs: [
          'Classes are live and mentor-led in Puducherry or online, in morning, evening and weekend batches. The offer fee is ₹36,000 (regular ₹46,000), with installments on request. Placement support covers portfolio reviews and mock SOC and VAPT interviews for roles such as SOC Analyst and Junior Penetration Tester, without a job guarantee.',
        ],
      },
    ],
  },
  {
    slug: 'ui-ux-design-course-puducherry',
    keyword: 'UI UX design course Puducherry',
    footerLabel: 'UI UX design course in Puducherry',
    title: 'UI UX Design Course Puducherry | Qubrex',
    description:
      'UI UX design course in Puducherry: user research, wireframes, Figma design systems and prototyping over 5 months, live online or in person. Enquire now.',
    eyebrow: 'UI/UX Design · Puducherry',
    h1: 'UI UX design course in Puducherry',
    intro:
      'Learn to research, design and test digital products in Figma, and leave with three portfolio case studies, in five months of live studio classes.',
    image: `${IMG}/track_design_1795167967273.jpg`,
    imageAlt: 'UI UX design course in Puducherry: designer arranging app screens and components in Figma',
    primaryCourse: 'ui-ux-product-design',
    relatedCourses: ['graphic-design-and-visual-communication', 'full-stack-development-mern-nextjs-ai'],
    group: 'course',
    faqs: courseFaqsBySlug('ui-ux-product-design', 'UI UX design course', {
      question: 'Do I need to know how to draw?',
      answer:
        'No. UI UX design relies on research, layout and clear thinking more than drawing. The course starts at beginner level and teaches the visual craft you need in Figma.',
    }),
    sections: [
      {
        heading: 'UI, UX and product design',
        paragraphs: [
          'UX design is about understanding what people need and shaping a product so they can do it easily. UI design is the visual layer: layout, typography, colour and components. Product designers combine the two and work closely with engineers and product managers. Employers increasingly look for designers who can show research and reasoning, not only attractive screens.',
          'The Qubrex UI/UX Product Design program is taught as a live studio cohort, so you design, present and receive critique in every module.',
        ],
      },
      {
        heading: 'Five studio modules',
        paragraphs: ['The course runs for twenty weeks:'],
        bullets: [
          'Design thinking and user research: interviews, affinity mapping, journey maps, information architecture and card sorting.',
          'Wireframing and visual craft: 8-point grids, responsive breakpoints, type scales, colour systems and WCAG contrast.',
          'Figma design systems: Auto Layout, component variants, and design tokens with Figma Variables in light and dark modes.',
          'Prototyping, moderated usability testing and developer handoff with Dev Mode specs.',
          'Case study writing, whiteboard design challenges and a published portfolio site.',
        ],
      },
      {
        heading: 'Who it suits',
        paragraphs: [
          'The program starts at beginner level. It suits people moving into design from graphic design, engineering or non-tech fields, junior UI designers who want stronger research and design system skills, and front-end developers who want to understand visual craft and product thinking.',
        ],
      },
      {
        heading: 'Tools and portfolio',
        paragraphs: [
          'You work mainly in Figma and FigJam, with Framer for interactive work, Maze or UsabilityHub for testing and Lottie for motion. By the end you have three end-to-end case studies, each showing the problem, your research, the trade-offs you made and the tested result.',
        ],
      },
      {
        heading: 'Roles this course prepares you for',
        paragraphs: [
          'The course prepares you for four roles: UI/UX Designer, Product Designer, Design Systems Designer, and UX Researcher and Interaction Designer. UI/UX designers own screens and flows; product designers also shape what gets built and why; design systems designers maintain the shared components and tokens that keep a product consistent; and UX researchers run the interviews and usability tests that guide decisions. The portfolio defence in the final module is practice for the case study presentations most design interviews include.',
        ],
      },
      {
        heading: 'Classes, fees and placement support',
        paragraphs: [
          'Studio sessions are live in Puducherry or online, in morning, evening and weekend batches. The offer fee is ₹36,000 (regular ₹46,000), with installments on request. Placement support includes portfolio reviews and design interview drills for roles such as UI/UX Designer and Product Designer. It prepares you for interviews; it does not guarantee a job.',
        ],
      },
    ],
  },
  {
    slug: 'digital-marketing-ai-course-puducherry',
    keyword: 'Digital marketing with AI course Puducherry',
    footerLabel: 'Digital marketing with AI course in Puducherry',
    title: 'Digital Marketing with AI Course Puducherry | Qubrex',
    description:
      'Digital marketing with AI course in Puducherry: SEO, content, email automation, GA4 and AI-assisted campaigns over 4 months, live online or in person. Enquire.',
    eyebrow: 'Digital Marketing · Puducherry',
    h1: 'Digital marketing with AI course in Puducherry',
    intro:
      'Learn SEO, content, lifecycle email and analytics, and use AI tools to work faster without losing quality, in four months of live campaign classes.',
    image: `${IMG}/track_marketing_1795167969884.jpg`,
    imageAlt: 'Digital marketing with AI course in Puducherry: campaign analytics and content calendar on a laptop',
    primaryCourse: 'digital-marketing-with-ai-tools',
    relatedCourses: ['ui-ux-product-design', 'graphic-design-and-visual-communication'],
    group: 'course',
    faqs: courseFaqsBySlug('digital-marketing-with-ai-tools', 'digital marketing with AI course', {
      question: 'Which AI tools does the course use?',
      answer:
        'You use AI assistants such as ChatGPT, Claude and Gemini for research and drafting, alongside automation tools such as Zapier or Make, always with a human review step before anything is published.',
    }),
    sections: [
      {
        heading: 'Marketing skills, accelerated by AI',
        paragraphs: [
          'AI tools can draft copy, summarise research and suggest campaign ideas in seconds. What they cannot do is decide who your customer is, which message will persuade them or whether a campaign actually made money. Marketers who combine that judgement with AI-assisted execution can produce more work, faster, without publishing generic content.',
          'The Qubrex Digital Marketing with AI Tools program teaches the strategy first and then shows where AI fits into each stage of the funnel.',
        ],
      },
      {
        heading: 'Four modules over sixteen weeks',
        paragraphs: ['The course is organised into four modules:'],
        bullets: [
          'Strategy and funnel design: ideal customer profiles, positioning, landing pages and AI-assisted audience research.',
          'Technical SEO and content: keyword clustering, search intent, schema markup, Core Web Vitals and human-reviewed AI content pipelines.',
          'Social distribution, lifecycle email in HubSpot or Mailchimp, lead scoring and automations with Zapier or Make.',
          'GA4 event tracking, Tag Manager, UTM governance, paid amplification and Looker Studio reporting.',
        ],
      },
      {
        heading: 'Who it suits',
        paragraphs: [
          'The program starts at beginner level. It suits graduates and career switchers entering digital marketing, founders and small-business owners building their own acquisition channels, and content writers who want to manage a full funnel.',
        ],
      },
      {
        heading: 'Projects on a live brand',
        paragraphs: [
          'Coursework is applied to a live brand: you produce a go-to-market and funnel blueprint, a technical SEO audit with a 90-day content plan, an automated five-stage email nurture workflow and a Looker Studio growth dashboard. Tools include Google Analytics 4, Search Console, Ahrefs or SEMrush, HubSpot and AI assistants.',
        ],
      },
      {
        heading: 'Roles this course prepares you for',
        paragraphs: [
          'The course prepares you for four roles: Digital Marketing Specialist, SEO and Content Growth Strategist, Marketing Automation Associate and Junior Growth Marketing Manager. Specialists run campaigns across channels; SEO and content strategists plan and grow organic traffic; automation associates build the email and CRM workflows that nurture leads; and growth marketers connect all of these to revenue through analytics. Because coursework runs on a live brand, you finish with real results to discuss. The same skills apply if you want to grow your own business without an agency.',
        ],
      },
      {
        heading: 'Classes, fees and placement support',
        paragraphs: [
          'Classes are live in Puducherry or online, in morning, evening and weekend batches. The offer fee is ₹36,000 (regular ₹46,000), with installments on request. Placement support covers portfolio reviews and interview preparation for agency and in-house roles such as Digital Marketing Specialist and SEO and Content Growth Strategist, without a job guarantee.',
        ],
      },
    ],
  },
  {
    slug: 'embedded-systems-iot-course-puducherry',
    keyword: 'Embedded systems and IoT course Puducherry',
    footerLabel: 'Embedded systems and IoT course in Puducherry',
    title: 'Embedded Systems and IoT Course Puducherry | Qubrex',
    description:
      'Embedded systems and IoT course in Puducherry: Embedded C, STM32, ESP32, FreeRTOS and MQTT in a 5-month hardware lab cohort, online or in person. Enquire now.',
    eyebrow: 'Embedded & IoT · Puducherry',
    h1: 'Embedded systems and IoT course in Puducherry',
    intro:
      'Program microcontrollers from bare metal to FreeRTOS and connect them securely to the cloud, in five months of live hardware lab classes.',
    image: `${IMG}/track_embedded_1795167968890.jpg`,
    imageAlt: 'Embedded systems and IoT course in Puducherry: microcontroller boards, sensors and a logic analyzer on a lab bench',
    primaryCourse: 'embedded-systems-and-iot',
    relatedCourses: ['cloud-computing-and-devops', 'software-testing-and-qa-automation'],
    group: 'course',
    faqs: courseFaqsBySlug('embedded-systems-and-iot', 'embedded systems and IoT course', {
      question: 'Can I learn embedded systems online?',
      answer:
        'Yes, the live classes can be joined online. Because the course is run as a hardware lab cohort, ask an advisor how the lab work is arranged for online learners before you enrol.',
    }),
    sections: [
      {
        heading: 'Where embedded systems and IoT meet',
        paragraphs: [
          'Embedded systems are the small computers inside products such as appliances, vehicles, medical devices and factory equipment. The Internet of Things connects those devices to networks and cloud services, so their data can be monitored and acted on. Engineers who can work across the microcontroller, the firmware and the cloud connection are valuable to product companies because few people are comfortable at every level.',
        ],
      },
      {
        heading: 'Hardware lab syllabus',
        paragraphs: ['The course runs for twenty weeks as a hardware lab cohort:'],
        bullets: [
          'Electronics essentials and Embedded C: schematics, pointers, bit manipulation, memory-mapped I/O, startup code and bare-metal GPIO and timer drivers.',
          'Serial buses and sensors: UART, I2C, SPI, ADC and PWM, with drivers written from datasheets and debugged on a logic analyzer.',
          'FreeRTOS: task scheduling, queues, mutexes, semaphores, interrupt handling and low-power modes.',
          'IoT connectivity on ESP32: Wi-Fi and BLE, MQTT with TLS mutual authentication and over-the-air firmware updates with rollback.',
          'Hardware and software integration testing, and a live capstone demonstration.',
        ],
      },
      {
        heading: 'Who should join',
        paragraphs: [
          'The program starts at beginner level. It suits ECE, EEE, EIE and mechatronics graduates aiming for core embedded companies, software engineers moving into firmware and edge devices, and hardware makers who want formal bare-metal, RTOS and IoT security skills.',
        ],
      },
      {
        heading: 'Learning hardware in person or online',
        paragraphs: [
          'Embedded work is hands-on, so the course is run as a hardware lab cohort using STM32 and ESP32 boards, a logic analyzer and an oscilloscope. You can attend in person in Puducherry or join the live classes online; if you plan to join online, ask an advisor how the lab work is arranged before you enrol.',
        ],
      },
      {
        heading: 'Roles this course prepares you for',
        paragraphs: [
          'The course prepares you for four roles: Embedded Firmware Engineer, IoT Systems Engineer, Embedded Application Engineer and Edge Hardware Verification Engineer. Firmware engineers write the low-level code that runs on microcontrollers; IoT systems engineers connect devices to networks and cloud services; embedded application engineers build features on top of an RTOS; and verification engineers test that hardware and firmware behave correctly together. The capstone is a live hardware demonstration reviewed with firmware leads.',
        ],
      },
      {
        heading: 'Projects, fees and placement support',
        paragraphs: [
          'Projects include a bare-metal interrupt-driven sensor sampler, a multi-sensor driver suite, multi-task FreeRTOS firmware and a TLS-secured IoT telemetry node with over-the-air updates. Morning, evening and weekend batches are available. The offer fee is ₹36,000 (regular ₹46,000), with installments on request. Placement support includes portfolio reviews and Embedded C, memory and RTOS interview drills for roles such as Embedded Firmware Engineer and IoT Systems Engineer, without a job guarantee.',
        ],
      },
    ],
  },
  {
    slug: 'software-testing-course-puducherry',
    keyword: 'Software testing course Puducherry',
    footerLabel: 'Software testing course in Puducherry',
    title: 'Software Testing Course Puducherry | Qubrex',
    description:
      'Software testing course in Puducherry: manual QA, API testing, Selenium, Playwright, JMeter and CI pipelines over 4 months, live online or in person. Enquire.',
    eyebrow: 'Software Testing · Puducherry',
    h1: 'Software testing course in Puducherry',
    intro:
      'Learn manual testing and automation together, from test plans and bug reports to Selenium, Playwright and API suites in CI, in four months of live classes.',
    image: `${IMG}/course_software_testing_1795174898503.jpg`,
    imageAlt: 'Software testing course in Puducherry: automated test runs and a bug tracker on a developer screen',
    primaryCourse: 'software-testing-and-qa-automation',
    relatedCourses: ['full-stack-development-mern-nextjs-ai', 'ai-java-fullstack-development', 'cloud-computing-and-devops'],
    group: 'course',
    faqs: courseFaqsBySlug('software-testing-and-qa-automation', 'software testing course', {
      question: 'Do I need coding experience for software testing?',
      answer:
        'No. The course starts with manual testing and teaches the Java and TypeScript you need for automation inside the program.',
    }),
    sections: [
      {
        heading: 'From tester to SDET',
        paragraphs: [
          'Software testing has changed. Teams still need people who think carefully about how a feature can fail, but they also want those people to write automation code that runs on every release. That combined role is often called a Software Development Engineer in Test, or SDET.',
          'The Qubrex Software Testing & QA Automation course teaches both halves: the judgement of a good manual tester and the coding skills of an automation engineer.',
        ],
      },
      {
        heading: 'Four modules over sixteen weeks',
        paragraphs: ['The syllabus is split into four modules:'],
        bullets: [
          'Manual testing and QA strategy: SDLC and STLC, boundary value analysis, test plans, traceability matrices, Jira bug reports and SQL checks.',
          'API testing with Postman and Newman, and automated REST suites in Java with REST Assured and TestNG.',
          'Web automation with Selenium WebDriver and the Page Object Model, parallel runs, Cucumber basics and Allure reports.',
          'Playwright in TypeScript, load testing with Apache JMeter and running test suites as GitHub Actions CI gates.',
        ],
      },
      {
        heading: 'Who it suits',
        paragraphs: [
          'The course starts at beginner level. It suits graduates from computer science, IT and non-CS backgrounds, manual testers who want to move into Selenium, Playwright and API automation, and engineers who want to own quality gates in agile teams. The Core Java needed for Selenium is taught inside the course.',
        ],
      },
      {
        heading: 'Portfolio work',
        paragraphs: [
          'You build a complete test plan and bug-tracking dossier for an e-commerce application, an automated API regression suite covering more than 50 endpoints, a Selenium hybrid framework in Java and a CI-integrated Playwright suite with a JMeter load test report.',
        ],
      },
      {
        heading: 'Roles this course prepares you for',
        paragraphs: [
          'The course prepares you for four roles: QA Automation Engineer, Software Development Engineer in Test, Manual and API Test Engineer, and Performance and Quality Assurance Analyst. Automation engineers build and maintain test frameworks; SDETs write test code alongside developers; manual and API testers design test cases and validate back-end behaviour; and performance analysts measure how systems behave under load. The course also introduces Cypress, so you recognise the main web automation tools named in job descriptions.',
        ],
      },
      {
        heading: 'Classes, fees and placement support',
        paragraphs: [
          'Classes are live in Puducherry or online, in morning, evening and weekend batches. The offer fee is ₹36,000 (regular ₹46,000), with installments on request. Placement support includes portfolio reviews and SDET mock interviews for roles such as QA Automation Engineer and Manual and API Test Engineer. It does not guarantee a job.',
        ],
      },
    ],
  },
  {
    slug: 'data-engineering-course-puducherry',
    keyword: 'Data engineering course Puducherry',
    footerLabel: 'Data engineering course in Puducherry',
    title: 'Data Engineering Course Puducherry | Qubrex',
    description:
      'Data engineering course in Puducherry: advanced SQL, PySpark, Airflow, dbt, Kafka and Snowflake over 5 months, live online or in person. Enquire about batches.',
    eyebrow: 'Data Engineering · Puducherry',
    h1: 'Data engineering course in Puducherry',
    intro:
      'Learn to build the batch and streaming pipelines that dashboards and AI models depend on, with SQL, Spark, Airflow, dbt and Kafka, in five months of live classes.',
    image: `${IMG}/course_data_engineering_1795173077857.jpg`,
    imageAlt: 'Data engineering course in Puducherry: data pipeline graph and warehouse tables on a monitor',
    primaryCourse: 'data-engineering',
    relatedCourses: ['data-science-and-generative-ai', 'power-bi', 'cloud-computing-and-devops'],
    group: 'course',
    faqs: courseFaqsBySlug('data-engineering', 'data engineering course', {
      question: 'What is the difference between data engineering and data science?',
      answer:
        'Data engineers build and maintain the pipelines that collect, clean and store data. Data scientists use that data to analyse problems and build models. Qubrex teaches them as separate programs: Data Engineering and Data Science & Generative AI.',
    }),
    sections: [
      {
        heading: 'What data engineers build',
        paragraphs: [
          'Before a dashboard can show this month’s sales or a model can predict churn, someone has to collect the data, clean it, store it in a sensible structure and keep it flowing every day. That is the job of a data engineer. When pipelines break, reports go wrong and AI systems learn from bad data, which is why companies value engineers whose pipelines are tested and observable.',
        ],
      },
      {
        heading: 'Five modules over twenty weeks',
        paragraphs: ['The course is organised into five modules:'],
        bullets: [
          'Advanced SQL with window functions and CTEs, dimensional modeling with slowly changing dimensions, and Python ingestion into Parquet.',
          'Apache Spark and PySpark: partitions, joins, skew handling, Delta Lake and Bronze, Silver and Gold medallion layers.',
          'Apache Airflow DAGs and dbt models with data quality tests, lineage and CI checks.',
          'Kafka streaming with Spark Structured Streaming, and cloud warehousing on Snowflake or Redshift with S3.',
          'Data contracts, Great Expectations quality gates, PII masking and a lakehouse capstone.',
        ],
      },
      {
        heading: 'Who should join',
        paragraphs: [
          'The course runs from foundational to platform-ready level. It suits graduates and SQL or BI analysts moving into data engineering, Python and backend developers moving into big data platforms, and IT professionals who want to build modern ETL and ELT pipelines on the cloud.',
        ],
      },
      {
        heading: 'Projects',
        paragraphs: [
          'You build an API-to-Parquet ingestion layer with a dimensional warehouse schema, a PySpark medallion pipeline, an Airflow-orchestrated dbt warehouse with automated tests and a real-time clickstream pipeline from Kafka into Snowflake, ending with a batch and streaming lakehouse capstone.',
        ],
      },
      {
        heading: 'Roles this course prepares you for',
        paragraphs: [
          'The course prepares you for four roles: Data Engineer, Analytics Engineer, ETL and Cloud Data Pipeline Developer, and Big Data Engineer working with PySpark. Data engineers build and run pipelines end to end; analytics engineers model and test warehouse data with dbt and SQL; pipeline developers move data reliably between systems; and big data engineers work with distributed processing at scale. Tools covered include Snowflake, AWS S3 and Glue, Delta Lake, PostgreSQL and Docker, and you finish with a portfolio walkthrough with practising data engineers.',
        ],
      },
      {
        heading: 'Classes, fees and placement support',
        paragraphs: [
          'Classes are live in Puducherry or online, in morning, evening and weekend batches. The offer fee is ₹36,000 (regular ₹46,000), with installments on request. Placement support includes portfolio reviews and mock interviews on SQL optimisation, PySpark debugging and pipeline architecture, for roles such as Data Engineer and Analytics Engineer, without a job guarantee.',
        ],
      },
    ],
  },
  {
    // Draft: Qubrex has no standalone RAG course yet. Noindex, out of the sitemap and
    // footer until one is confirmed. Replace [FEE] and [DURATION] when it is.
    slug: 'rag-course-puducherry',
    keyword: 'RAG course Puducherry',
    footerLabel: 'RAG course in Puducherry',
    title: 'RAG Course Puducherry | Qubrex',
    description:
      'RAG course in Puducherry: learn retrieval-augmented generation, vector search, reranking and answer evaluation in live mentor-led classes, online or in person.',
    eyebrow: 'RAG · Puducherry',
    h1: 'RAG course in Puducherry',
    intro:
      'Learn how to make language models answer from your own documents, with citations, using retrieval-augmented generation.',
    image: `${IMG}/course_agentic_ai_1795172782391.jpg`,
    imageAlt: 'RAG course in Puducherry: retrieval pipeline diagram connecting documents to a language model',
    relatedCourses: ['agentic-ai-and-llm-engineering', 'data-science-and-generative-ai'],
    draft: true,
    faqs: [
      {
        question: 'What is the RAG course fee in Puducherry?',
        answer:
          '[FEE]. A standalone RAG course has not been confirmed yet. RAG is currently taught inside Agentic AI & LLM Engineering and Data Science & Generative AI, each with an offer fee of ₹36,000.',
      },
      {
        question: 'How long is the RAG course?',
        answer: '[DURATION]. The duration will be published when the standalone course is confirmed.',
      },
      LIVE_FAQ,
      BATCH_FAQ,
      PLACEMENT_FAQ,
    ],
    sections: [
      {
        heading: 'What retrieval-augmented generation is',
        paragraphs: [
          'Retrieval-augmented generation, usually shortened to RAG, is a way of making a language model answer from your own documents. Instead of relying only on what the model learned during training, the application first searches a knowledge base for relevant passages, passes them to the model and asks it to answer with citations. Done well, RAG reduces made-up answers and lets a company keep its information current without retraining a model.',
        ],
      },
      {
        heading: 'What a RAG course needs to cover',
        paragraphs: [
          'Building RAG that works in production involves more than connecting a model to a database. A complete course covers:',
        ],
        bullets: [
          'Chunking documents so that each passage carries enough context.',
          'Embeddings and vector databases such as Qdrant, Pinecone or pgvector.',
          'Hybrid search that combines keyword and semantic retrieval, plus reranking.',
          'Answer grounding and citation checks against the source passages.',
          'Evaluation with tools such as Ragas and DeepEval, so quality is measured before release.',
        ],
      },
      {
        heading: 'Where Qubrex teaches RAG today',
        paragraphs: [
          'Qubrex does not yet run RAG as a standalone course. It is taught in depth inside two programs. Agentic AI & LLM Engineering dedicates its second module to advanced RAG, reranking and long-term memory, ending with a retrieval engine that cites its sources. Data Science & Generative AI covers chunking, hybrid retrieval, vector databases and hallucination benchmarking in its fourth module, ending with a policy assistant scored by an evaluation harness.',
        ],
      },
      {
        heading: 'Who RAG skills suit',
        paragraphs: [
          'RAG is useful for software developers adding AI search to products, data scientists moving into Generative AI and analysts who work with large document collections in areas such as finance, healthcare or policy.',
        ],
      },
      {
        heading: 'How RAG differs from fine-tuning',
        paragraphs: [
          'RAG and fine-tuning solve different problems. Fine-tuning changes how a model behaves by training it further on examples, which suits tone, format or specialised classification. RAG leaves the model unchanged and gives it the right information at the moment it answers, which suits facts that change often or must be traced to a source. RAG is often the first choice when answers must be traceable, because updating a document collection is cheaper than retraining a model.',
        ],
      },
      {
        heading: 'Format, fee and next steps',
        paragraphs: [
          'The fee, duration and start date of a standalone RAG course are still to be confirmed. Until then, the two programs above are taught live in Puducherry or online, with an offer fee of ₹36,000 each. The ₹49 two-hour online workshop also includes a live walkthrough of a small retrieval-based assistant.',
        ],
      },
    ],
  },
  {
    slug: 'courses-tamil-nadu',
    keyword: 'AI and IT courses Tamil Nadu',
    footerLabel: 'AI and IT courses across Tamil Nadu',
    title: 'AI and IT Courses Across Tamil Nadu, Online | Qubrex',
    description:
      'Join Qubrex AI and IT courses live online from anywhere in Tamil Nadu, including Chennai and Tiruvannamalai, with placement support. Fees from ₹36,000. Enquire.',
    eyebrow: 'Tamil Nadu · Online',
    h1: 'AI and IT courses across Tamil Nadu',
    intro:
      'Qubrex courses are taught live online, so learners anywhere in Tamil Nadu can join the same mentor-led classes as students in Puducherry.',
    image: `${IMG}/qubrex_hero_studio_1795167968294.jpg`,
    imageAlt: 'AI and IT courses across Tamil Nadu: learners collaborating on laptops in a bright studio',
    relatedCourses: ['ai-python-fullstack-development', 'data-science-and-generative-ai', 'full-stack-development-mern-nextjs-ai'],
    group: 'location',
    faqs: [
      {
        question: 'Which towns in Tamil Nadu can join Qubrex classes?',
        answer:
          'Learners anywhere in Tamil Nadu can join the live classes online, including Chennai, Tiruvannamalai, Kallakurichi, Mayiladuthurai and Nagapattinam. Learners who can travel to Puducherry can also attend in person.',
      },
      {
        question: 'Is there a job-oriented AI course I can take online from Tamil Nadu?',
        answer:
          'Yes. AI + Python Fullstack Development, Data Science & Generative AI, Agentic AI & LLM Engineering and the Forward Deployed Engineer program are all taught live online, with portfolio projects and placement support aimed at specific job roles.',
      },
      BATCH_FAQ,
      FEES_FAQ,
      PLACEMENT_FAQ,
    ],
    sections: [
      {
        heading: 'One live classroom for the whole state',
        paragraphs: [
          'Qubrex is based in Puducherry, but its classes are not limited to people who can travel there. Every program is taught live, and the same session can be joined online. A learner in a district town gets the same mentor, the same syllabus and the same project reviews as a learner sitting in the classroom.',
          'This page explains how online study works across Tamil Nadu and which towns have their own pages with local details.',
        ],
      },
      {
        heading: 'Towns with their own pages',
        paragraphs: [
          'Villupuram, Cuddalore and Chidambaram are close enough to Puducherry that learners can choose between online classes and travelling for in-person sessions. Each has its own page:',
        ],
        bullets: [
          '[Villupuram, Tindivanam and Gingee](/ai-course-villupuram): online, or in person in Puducherry.',
          '[Cuddalore, Panruti, Neyveli and Nellikuppam](/ai-course-cuddalore): online, or in person in Puducherry.',
          '[Chidambaram and Annamalai Nagar](/ai-course-chidambaram): online, or in person in Puducherry.',
        ],
      },
      {
        heading: 'Other towns: online classes available',
        paragraphs: ['Learners in these towns join through live online classes:'],
        bullets: [
          'Chennai: online classes available.',
          'Tiruvannamalai: online classes available.',
          'Kallakurichi: online classes available.',
          'Mayiladuthurai: online classes available.',
          'Nagapattinam: online classes available.',
        ],
      },
      {
        heading: 'Job-oriented AI courses you can take online',
        paragraphs: [
          'If you want a job-oriented AI course in Tamil Nadu without relocating, four programs are built around specific roles. [AI + Python Fullstack Development](/ai-python-course-puducherry) starts from Python basics and suits freshers. [Data Science & Generative AI](/data-science-course-puducherry) leads towards data scientist and applied AI roles. [Agentic AI & LLM Engineering](/agentic-ai-course-puducherry) is for people who already code. The [Forward Deployed Engineer program](/forward-deployed-engineer-course-india) combines AI engineering with client delivery. Each includes portfolio projects and placement support, without a job guarantee.',
        ],
      },
      {
        heading: 'What you need to study online',
        paragraphs: [
          'A laptop, a stable internet connection and a quiet place to join live sessions are enough for most programs. Morning, evening and weekend batches make it easier to fit classes around college or work.',
          'Online fees are the same as classroom fees: ₹36,000 (regular ₹46,000) for most programs and ₹80,000 (regular ₹1,20,000) for the Forward Deployed Engineer program, with installment plans on request. For details of what placement support includes, see [online IT courses with placement assistance](/online-it-courses-placement-assistance-tamil-nadu).',
        ],
      },
    ],
  },
];
