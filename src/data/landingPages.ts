import { BATCH_FAQ, courseFaqsBySlug, FEES_FAQ, INTERNSHIP_FAQ, LIVE_FAQ, PLACEMENT_FAQ, workshopFaqs, type Faq } from './faqs';
import { COURSE_KEYWORD_PAGES } from './coursePages';

// One page per primary search keyword. Copy here is unique to each page and uses
// only facts that also appear in src/data/courses.ts and src/data/workshop.ts.

export interface LandingSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LandingPage {
  slug: string;
  keyword: string;
  /** Link text used in the footer's popular searches list. */
  footerLabel: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  /** Course whose syllabus, fee and Course schema this page describes. */
  primaryCourse?: string;
  relatedCourses: string[];
  kind?: 'workshop';
  /** Footer group. Pages without one (drafts) are not linked from the footer. */
  group?: 'course' | 'location' | 'workshop';
  /** Draft pages are prerendered but noindex and left out of the sitemap. */
  draft?: boolean;
  sections: LandingSection[];
  /** Shown on the page and published as FAQPage structured data. */
  faqs: Faq[];
}

/** URLs that would compete with an existing page forward to it instead. */
export const REDIRECTS: Record<string, string> = {
  '/llm-application-development-course-puducherry': '/ai-application-development-course-puducherry',
  '/ai-agents-course-puducherry': '/agentic-ai-course-puducherry',
  '/python-for-ai-course-puducherry': '/ai-python-course-puducherry',
};

const BASE_PAGES: LandingPage[] = [
  {
    slug: 'ai-application-development-course-puducherry',
    keyword: 'AI application development course Puducherry',
    footerLabel: 'AI application development course in Puducherry',
    title: 'AI Application Development Course Puducherry | Qubrex',
    description:
      'AI application development course in Puducherry: build LLM apps, RAG search and AI agents in mentor-led live classes, online or in person. Enquire at Qubrex.',
    eyebrow: 'AI Programs · Puducherry',
    h1: 'AI application development course in Puducherry',
    intro:
      'Learn to build real software on top of large language models in mentor-led live classes at Qubrex Puducherry, online or in person.',
    image: '/images/courses/course_agentic_ai_1795172782391.jpg',
    imageAlt: 'AI application development course in Puducherry: workstation showing an AI agent workflow',
    relatedCourses: ['agentic-ai-and-llm-engineering', 'ai-python-fullstack-development', 'forward-deployed-engineer'],
    group: 'course',
    faqs: [
      {
        question: 'What are the AI course fees in Puducherry?',
        answer:
          'The offer fee is ₹36,000 (regular ₹46,000) for AI + Python Fullstack and Agentic AI & LLM Engineering, and ₹80,000 (regular ₹1,20,000) for the Forward Deployed Engineer program. Installment plans are available on request, and the two-hour online workshop costs ₹49.',
      },
      {
        question: 'Is this an LLM application development course?',
        answer:
          'Yes. The Qubrex AI programs teach LLM application development: structured outputs, retrieval-augmented generation, agents, evaluation and the deployment of services built around large language models.',
      },
      {
        question: 'How long do the AI programs take?',
        answer:
          'Agentic AI & LLM Engineering runs for four months. AI + Python Fullstack Development and the Forward Deployed Engineer program each run for six months.',
      },
      LIVE_FAQ,
      BATCH_FAQ,
      PLACEMENT_FAQ,
    ],
    sections: [
      {
        heading: 'What AI application development involves',
        paragraphs: [
          'AI application development is the work of turning a language model into a dependable product. Think of a support assistant that answers only from company documents, an agent that updates a record after a person approves it, or a search box that understands meaning instead of exact keywords. The model is one part of that product. The rest is careful engineering: APIs, databases, authentication, testing, deployment and monitoring.',
          'Qubrex teaches both halves together. You learn prompt design and structured outputs, and you also learn to build, secure and ship the service that wraps the model, so your work holds up when real users arrive. Because large language models sit at the centre of these products, the same training is often described as LLM application development.',
        ],
      },
      {
        heading: 'Choose the AI program that fits your starting point',
        paragraphs: ['Three Qubrex programs lead into AI application development. Each one starts from a different level of experience:'],
        bullets: [
          'AI + Python Fullstack Development (6 months) starts from Python basics and ends with a deployed AI web application, so it suits beginners and graduates.',
          'Agentic AI & LLM Engineering (4 months) is for people who already write code and want to build multi-agent systems, tool calling and MCP servers.',
          'Forward Deployed Engineer (6 months) adds enterprise integration, security and client delivery for those who want customer-facing AI engineering roles.',
        ],
      },
      {
        heading: 'Syllabus highlights across the AI track',
        paragraphs: [
          'Across these programs you work with structured outputs, retrieval-augmented generation with citations, vector search using Qdrant or pgvector, agent workflows in LangGraph and Model Context Protocol servers. Evaluation is treated as a core skill, with tools such as Ragas, DeepEval and Langfuse used to measure accuracy, cost and latency before a feature ships. Services are built with FastAPI or Next.js and packaged with Docker.',
        ],
      },
      {
        heading: 'Mentor-led live classes, online or in Puducherry',
        paragraphs: [
          'Every cohort is taught live by a mentor, not through pre-recorded videos. You can attend classes in person in Puducherry or join the same live sessions online. Reviews of your code and projects happen one to one, so feedback is specific to what you built.',
        ],
      },
      {
        heading: 'Projects, placement assistance and fees',
        paragraphs: [
          'Each program ends with capstone projects you can demonstrate, such as an operations assistant that pauses for human approval or a document workspace with semantic search. Placement assistance covers portfolio reviews and mock technical interviews; it prepares you for hiring rounds but does not guarantee a job.',
          'The offer fee is ₹36,000 (regular ₹46,000) for AI + Python Fullstack and Agentic AI, and ₹80,000 (regular ₹1,20,000) for Forward Deployed Engineer. Installment plans are available on request. If you want to try the subject first, the two-hour online workshop costs ₹49.',
        ],
      },
    ],
  },
  {
    slug: 'generative-ai-course-puducherry',
    keyword: 'Generative AI course Puducherry',
    footerLabel: 'Generative AI course in Puducherry',
    title: 'Generative AI Course Puducherry | Qubrex',
    description:
      'Generative AI course in Puducherry covering transformers, NLP, RAG systems and model evaluation, taught live online or in person over 6 months. Enquire today.',
    eyebrow: 'Generative AI · Puducherry',
    h1: 'Generative AI course in Puducherry',
    intro:
      'Understand how generative models work and build Generative AI features that can be measured, deployed and trusted, in a six-month mentor-led program.',
    image: '/images/courses/track_it_core_1795167967167.jpg',
    imageAlt: 'Generative AI course in Puducherry: workstation with model code and an architecture diagram',
    primaryCourse: 'data-science-and-generative-ai',
    relatedCourses: ['agentic-ai-and-llm-engineering', 'ai-python-fullstack-development'],
    group: 'course',
    faqs: courseFaqsBySlug('data-science-and-generative-ai', 'Generative AI course', {
      question: 'Do I need to know AI before joining the Generative AI course?',
      answer:
        'No. The course starts with Python and statistics, so the early modules are open to beginners. Transformers and retrieval come once those basics are in place.',
    }),
    sections: [
      {
        heading: 'Generative AI built on real foundations',
        paragraphs: [
          'Many short Generative AI classes jump straight to calling a chatbot API. That approach breaks down the moment an answer is wrong and you need to explain why. This program, taught as the Data Science & Generative AI cohort at Qubrex, first builds the foundations that make Generative AI understandable: Python, SQL, statistics and classical machine learning.',
          'With those foundations in place, transformer models, embeddings and retrieval stop being black boxes. You can reason about why a model hallucinated, how retrieval changed an answer and whether a change actually improved results.',
        ],
      },
      {
        heading: 'What the Generative AI modules cover',
        paragraphs: [
          'The third module moves into deep learning, NLP and transformer architectures, using PyTorch and Hugging Face, and ends with a multilingual ticket triage classifier served through FastAPI. The fourth module is dedicated to Generative AI: retrieval-augmented generation, vector databases such as Qdrant or Pinecone, frameworks such as LangChain and LlamaIndex, and quantitative evaluation of answers.',
          'The final module covers MLOps with MLflow and Docker, so your Generative AI product is deployed with monitoring rather than left in a notebook.',
        ],
      },
      {
        heading: 'Who should join',
        paragraphs: [
          'The program is designed for learners from beginner level who are ready for six months of steady work. Graduates from engineering, science and commerce backgrounds join, as do working analysts and developers who want to move into applied AI. Mentors adjust the pace through live sessions and one-to-one reviews.',
        ],
      },
      {
        heading: 'Duration, class mode and projects',
        paragraphs: [
          'The course runs for six months as a live mentor-led cohort. You can attend in person in Puducherry or join the same sessions online from anywhere. Capstone work includes a hybrid search RAG system for clinical or financial documents and an evaluation harness that scores answers before release.',
        ],
      },
      {
        heading: 'What you can show an employer',
        paragraphs: [
          'By the end of the program you have deployed work rather than a certificate alone: a classifier served through FastAPI, a retrieval system whose answers are scored by an evaluation harness and a model pipeline tracked in MLflow.',
          'This program builds data science and model understanding first, over six months. If you already code and want to focus on agents and tool calling, Agentic AI & LLM Engineering is shorter, at four months.',
        ],
      },
      {
        heading: 'Fees and placement assistance',
        paragraphs: [
          'The offer fee is ₹36,000, reduced from the regular ₹46,000, with installment options on request. Placement assistance includes portfolio reviews and mock technical interviews aimed at roles such as Applied AI or GenAI Engineer and Machine Learning Engineer. Assistance prepares you for interviews; it does not promise a job offer.',
        ],
      },
    ],
  },
  {
    slug: 'agentic-ai-course-puducherry',
    keyword: 'Agentic AI course Puducherry',
    footerLabel: 'Agentic AI course in Puducherry',
    title: 'Agentic AI Course Puducherry | Qubrex',
    description:
      'Agentic AI course in Puducherry: build multi-agent systems, tool calling and MCP servers in a 4-month live cohort, online or in person. Enquire now.',
    eyebrow: 'Agentic AI · Puducherry',
    h1: 'Agentic AI course in Puducherry',
    intro:
      'Design AI agents that plan, call tools and ask for human approval before acting, in a four-month mentor-led program for people who already write code.',
    image: '/images/courses/course_agentic_ai_1795172782391.jpg',
    imageAlt: 'Agentic AI course in Puducherry: screen showing a multi-agent workflow and tool-calling graph',
    primaryCourse: 'agentic-ai-and-llm-engineering',
    relatedCourses: ['forward-deployed-engineer', 'ai-python-fullstack-development'],
    group: 'course',
    faqs: courseFaqsBySlug('agentic-ai-and-llm-engineering', 'agentic AI course', {
      question: 'Is this an AI agents course?',
      answer:
        'Yes. Agentic AI & LLM Engineering is the Qubrex AI agents course in Puducherry. You design agents that plan, call tools through MCP servers and pause for human approval, and you learn to evaluate them before release.',
    }),
    sections: [
      {
        heading: 'Why agentic AI needs engineering discipline',
        paragraphs: [
          'An AI agent is a program that lets a language model decide which step to take next: search a knowledge base, call an API, draft an email or update a database. That freedom is powerful and risky. Without limits, an agent can loop, spend money on tokens or change data it should not touch.',
          'The Agentic AI & LLM Engineering cohort is the Qubrex AI agents course in Puducherry. It teaches the controls that make agents safe to deploy: typed outputs, approval checkpoints, sandboxed tools, tracing and automated evaluation.',
        ],
      },
      {
        heading: 'Agentic AI syllabus in four stages',
        paragraphs: ['The program is split into four modules across sixteen weeks:'],
        bullets: [
          'LLM foundations, structured outputs and prompt systems, ending with a typed extraction pipeline for invoices and reports.',
          'Advanced RAG, reranking and long-term memory, ending with a retrieval engine that cites its sources.',
          'Tool calling, MCP and stateful agent graphs in LangGraph, ending with a research and CRM action agent that waits for approval.',
          'Evaluation harnesses, observability and production serving, ending with an evaluated multi-agent product deployed with live tracing.',
        ],
      },
      {
        heading: 'Who this course is for',
        paragraphs: [
          'This is not a first programming course. It suits software developers, full-stack engineers, data scientists moving into production LLM work and technical founders. If you are new to coding, start with AI + Python Fullstack Development and move to agentic AI afterwards.',
        ],
      },
      {
        heading: 'Live classes in Puducherry or online',
        paragraphs: [
          'Sessions are taught live by mentors who build LLM workflows. You can attend in Puducherry or join the same live classes online. Your agent code is reviewed one to one, with attention to failure modes rather than demos that only work once.',
        ],
      },
      {
        heading: 'Languages, pacing and setup',
        paragraphs: [
          'You can work in Python or TypeScript; the frameworks taught in the course support both. The sixteen weeks of live classes are split into four modules, each ending with a deliverable that a mentor reviews before you move on.',
          'A laptop that runs a code editor, a browser and Docker covers most of the work, and an advisor can confirm the setup before you enrol. If you are not ready yet, the ₹49 two-hour online workshop shows how an AI application is built, or you can start with AI + Python Fullstack Development and come back to agents afterwards.',
        ],
      },
      {
        heading: 'Tools, projects, fees and placement assistance',
        paragraphs: [
          'You work with Python or TypeScript, LangGraph, the Model Context Protocol, Qdrant, FastAPI, Next.js, Langfuse, Pydantic, Redis and Docker. Projects include a multi-agent pull-request reviewer and an operations assistant with an audit log.',
          'The offer fee is ₹36,000 (regular ₹46,000), with installments on request. Placement assistance includes mock technical interviews and portfolio reviews for roles such as AI Engineer and LLM and Agent Systems Developer, without any job guarantee.',
        ],
      },
    ],
  },
  {
    slug: 'forward-deployed-engineer-course-india',
    keyword: 'Forward deployed engineer course India',
    footerLabel: 'Forward deployed engineer course in India',
    title: 'Forward Deployed Engineer Course India | Qubrex',
    description:
      'Forward deployed engineer course for learners in India: AI agents, RAG, enterprise integration and client delivery over 6 months, live online. Enquire now.',
    eyebrow: 'Flagship Program · India',
    h1: 'Forward deployed engineer course for learners across India',
    intro:
      'Train for the forward deployed engineer role: build AI solutions inside a customer’s business, from the first discovery call to a monitored deployment.',
    image: '/images/courses/course_forward_deployed_engineer.jpg',
    imageAlt: 'Forward deployed engineer course in India: engineer presenting an AI application to two clients',
    primaryCourse: 'forward-deployed-engineer',
    relatedCourses: ['agentic-ai-and-llm-engineering', 'full-stack-development-mern-nextjs-ai'],
    group: 'course',
    faqs: courseFaqsBySlug('forward-deployed-engineer', 'forward deployed engineer course', {
      question: 'Do I need coding experience for the FDE course?',
      answer:
        'Yes, coding basics are expected. If you have never programmed, start with a full-stack program such as AI + Python Fullstack Development first.',
    }),
    sections: [
      {
        heading: 'What a forward deployed engineer does',
        paragraphs: [
          'A forward deployed engineer, often shortened to FDE, works close to the customer. Instead of building one product for thousands of users, the FDE sits with a client team, understands the problem in their words, builds the solution and stays until it runs reliably in production.',
          'The role combines software engineering, data work and AI with skills that are rarely taught in technical courses: running discovery interviews, scoping a pilot, agreeing how success will be measured and explaining trade-offs to people who do not write code.',
        ],
      },
      {
        heading: 'A six-module FDE syllabus',
        paragraphs: [
          'The program runs for twenty-four weeks. It starts with full-stack and data foundations, moves through LLM applications with retrieval and evaluation, then AI agents with tool calling and MCP. The second half covers enterprise integration and security, cloud deployment with observability, and a final customer discovery and delivery capstone presented to a review panel.',
        ],
      },
      {
        heading: 'Learn from anywhere in India',
        paragraphs: [
          'Live classes are streamed online, so learners from any state can join the cohort in real time and take part in reviews. Learners near Puducherry can attend the same sessions in person. Either way, you work on the same projects and receive the same one-to-one feedback.',
        ],
      },
      {
        heading: 'Entry requirements',
        paragraphs: [
          'The course expects coding basics. Software developers, engineering and computer application graduates who already program, and data, DevOps or support engineers who want to deliver complete AI solutions are a good fit. If you have never coded, begin with a full-stack program first.',
        ],
      },
      {
        heading: 'Roles beyond the FDE title, and why the fee differs',
        paragraphs: [
          'The mix of engineering and client delivery taught here applies beyond jobs titled forward deployed engineer, including AI solutions engineer, applied AI engineer and consulting roles that deliver AI projects for customers.',
          'The fee is higher than other Qubrex programs because the program covers more ground: six modules spanning full-stack foundations, LLM applications, agents, enterprise integration and security, cloud deployment and a client capstone presented to a review panel. Morning, evening and weekend batches make it possible to study while working.',
        ],
      },
      {
        heading: 'Projects, fees and placement assistance',
        paragraphs: [
          'Capstone projects include a customer support knowledge agent with an accuracy score, an operations automation that waits for human approval and a scoped client pilot taken from interview notes to a monitored deployment.',
          'The offer fee is ₹80,000, reduced from the regular ₹1,20,000, with installment plans on request. Placement assistance prepares you for roles such as Forward Deployed Engineer, AI Solutions Engineer and Applied AI Engineer through mock interviews and portfolio reviews; it does not guarantee a job.',
        ],
      },
    ],
  },
  {
    slug: 'ai-python-course-puducherry',
    keyword: 'AI + Python course Puducherry',
    footerLabel: 'AI + Python course in Puducherry',
    title: 'AI + Python Course Puducherry | Qubrex',
    description:
      'AI + Python course in Puducherry: Python, Django, FastAPI, React and AI features in a 6-month mentor-led cohort, online or in person. Enquire now.',
    eyebrow: 'AI + Python · Puducherry',
    h1: 'AI + Python course in Puducherry',
    intro:
      'Go from Python basics to a deployed AI-enabled web application in six months, with live mentor-led classes in Puducherry or online.',
    image: '/images/courses/course_ai_python_fullstack_1795173058506.jpg',
    imageAlt: 'AI + Python course in Puducherry: developer workstation with Python and React code',
    primaryCourse: 'ai-python-fullstack-development',
    relatedCourses: ['ai-java-fullstack-development', 'agentic-ai-and-llm-engineering'],
    group: 'course',
    faqs: courseFaqsBySlug('ai-python-fullstack-development', 'AI + Python course', {
      question: 'Is this a Python for AI course?',
      answer:
        'Yes. AI + Python Fullstack Development teaches Python for AI work: you learn the language properly, then use it for semantic search, retrieval and streaming LLM features inside a full web application.',
    }),
    sections: [
      {
        heading: 'Why learn Python with AI from the start',
        paragraphs: [
          'Python is the language most AI libraries are written for, and it is also a productive language for web back ends. Learning both together means the AI features you build are not demos in a notebook. They sit inside a real application with users, logins, a database and an interface.',
          'The AI + Python Fullstack Development cohort at Qubrex follows that path. You learn Python properly first, then web frameworks, then a modern front end, and only then add AI features on top of a codebase you understand. That makes it a Python for AI course as well as a full-stack one.',
        ],
      },
      {
        heading: 'Course syllabus',
        paragraphs: ['The program has five modules over twenty-four weeks:'],
        bullets: [
          'Python engineering, object-oriented design and relational SQL, tested with pytest.',
          'Back-end architecture with Django and FastAPI, including background jobs with Celery.',
          'A React, TypeScript and Tailwind CSS front end connected to your API.',
          'Applied AI: semantic search with pgvector, retrieval and streaming LLM responses.',
          'Docker, cloud deployment and technical interview preparation.',
        ],
      },
      {
        heading: 'Who it suits',
        paragraphs: [
          'The course starts at beginner level and builds to production-ready work, so it suits final-year students and fresh graduates as well as people moving into software from other jobs. Learners who already know Java may prefer the AI + Java Fullstack program instead.',
        ],
      },
      {
        heading: 'Class format: Puducherry or online',
        paragraphs: [
          'Classes are live and mentor-led. Attend in person in Puducherry or follow the same live sessions online. Code reviews and project feedback are one to one, so mistakes are caught early instead of repeated for months.',
        ],
      },
      {
        heading: 'Starting from zero, and choosing Python or Java',
        paragraphs: [
          'You do not need to have programmed before. The first module starts with Python fundamentals and object-oriented design before moving on to web frameworks, and a laptop that can run a code editor, a browser and Docker is enough to follow along.',
          'Choose Python if you are drawn to AI and data work, since most AI libraries are written for it. Choose AI + Java Fullstack if you are aiming at enterprise Java teams; both run for six months with the same offer fee. If you want a shorter first step, the ₹49 two-hour online workshop shows how an AI application is put together.',
        ],
      },
      {
        heading: 'Projects, fees and placement assistance',
        paragraphs: [
          'Portfolio projects include an AI-assisted customer support and ticketing app, a multi-vendor commerce and analytics portal and an automated resume and job match engine.',
          'The offer fee is ₹36,000 (regular ₹46,000), with installment plans on request. Placement assistance includes mock technical interviews and portfolio reviews for roles such as Python Full Stack Developer and AI Application Engineer. It improves your preparation but is not a job guarantee.',
        ],
      },
    ],
  },
  {
    slug: 'full-stack-development-course-puducherry',
    keyword: 'Full stack development course Puducherry',
    footerLabel: 'Full stack development course in Puducherry',
    title: 'Full Stack Development Course Puducherry | Qubrex',
    description:
      'Full stack development course in Puducherry: TypeScript, React, Next.js, Node.js, MongoDB and AI features over 6 months, live online or in person. Enquire now.',
    eyebrow: 'Full Stack · Puducherry',
    h1: 'Full stack development course in Puducherry',
    intro:
      'Build complete web applications, from database schema to a deployed Next.js interface with AI features, in a six-month mentor-led cohort.',
    image: '/images/courses/course_full_stack_1795172782475.jpg',
    imageAlt: 'Full stack development course in Puducherry: workstation with React and Node.js code on two screens',
    primaryCourse: 'full-stack-development-mern-nextjs-ai',
    relatedCourses: ['ai-python-fullstack-development', 'ai-java-fullstack-development'],
    group: 'course',
    faqs: courseFaqsBySlug('full-stack-development-mern-nextjs-ai', 'full stack development course', {
      question: 'Should I learn MERN, Python or Java for full stack?',
      answer:
        'This course uses TypeScript across the whole stack with React, Next.js, Node.js and MongoDB. If you would rather pair full stack work with Python or Java, Qubrex also runs AI + Python and AI + Java Fullstack programs of the same length and fee.',
    }),
    sections: [
      {
        heading: 'What full stack development covers',
        paragraphs: [
          'A full stack developer can build every layer of a web application: the interface people click, the API that handles requests, the database that stores data and the pipeline that deploys it. Employers value this because one developer can take a feature from idea to release without waiting on several teams.',
          'The Full Stack Development (MERN + Next.js + AI) cohort at Qubrex uses TypeScript throughout, so the same language runs in the browser and on the server.',
        ],
      },
      {
        heading: 'Syllabus and duration',
        paragraphs: [
          'The course runs for twenty-four weeks in five modules. You start with modern TypeScript and UI engineering, then React architecture and state management, then back-end work with Node.js, Express, MongoDB and PostgreSQL. The fourth module covers the Next.js App Router, server rendering and automated CI/CD. The last module integrates AI features and prepares you for system design interviews.',
        ],
      },
      {
        heading: 'From beginner to production-ready',
        paragraphs: [
          'The program is designed for beginners who are willing to practise every week. Each module ends with a deliverable, such as a component library deployed online or a multi-tenant API with automated tests, so progress is visible rather than assumed.',
        ],
      },
      {
        heading: 'Live classes in Puducherry or online',
        paragraphs: [
          'All sessions are live and mentor-led. You can attend in person in Puducherry or join online. Small cohorts mean your code is reviewed one to one, which is where most real learning happens in software.',
        ],
      },
      {
        heading: 'Portfolio projects',
        paragraphs: [
          'You leave with three larger projects: a multi-tenant project and sprint workspace, a commerce and billing platform and an AI knowledge assistant for documentation. Each is deployed, so an interviewer can open it instead of reading a description.',
        ],
      },
      {
        heading: 'Where AI fits, and how much practice to plan',
        paragraphs: [
          'In the final module you add AI features, such as the documentation assistant in your portfolio, to an application you already understand. Each module ends with a deliverable, so plan time between classes to build, test and revise your work.',
        ],
      },
      {
        heading: 'Fees and placement assistance',
        paragraphs: [
          'The offer fee is ₹36,000, reduced from the regular ₹46,000, and installment plans are available on request. Placement assistance includes portfolio reviews and mock technical interviews for roles such as Full Stack Developer, Frontend Engineer and Backend Software Engineer. It strengthens your preparation; it does not guarantee employment.',
        ],
      },
    ],
  },
  {
    slug: 'data-science-course-puducherry',
    keyword: 'Data science course Puducherry',
    footerLabel: 'Data science course in Puducherry',
    title: 'Data Science Course Puducherry | Qubrex',
    description:
      'Data science course in Puducherry: Python, SQL, statistics, machine learning and MLOps in a 6-month live cohort, online or in person. Enquire today.',
    eyebrow: 'Data Science · Puducherry',
    h1: 'Data science course in Puducherry',
    intro:
      'Learn to turn raw data into predictions and decisions, from SQL and statistics to machine learning models deployed with monitoring.',
    image: '/images/courses/course_data_engineering_1795173077857.jpg',
    imageAlt: 'Data science course in Puducherry: analytics dashboard and charts on a workstation screen',
    primaryCourse: 'data-science-and-generative-ai',
    relatedCourses: ['data-engineering', 'power-bi'],
    group: 'course',
    faqs: courseFaqsBySlug('data-science-and-generative-ai', 'data science course', {
      question: 'How much mathematics do I need for data science?',
      answer:
        'The course starts at beginner level and teaches the statistics you need alongside Python and SQL. An advisor can talk through your background before you enrol.',
    }),
    sections: [
      {
        heading: 'Data science as a working skill',
        paragraphs: [
          'Data science is less about memorising algorithms and more about asking the right question of messy data. A useful data scientist can clean a dataset, explain what it shows, build a model only when a model is needed and tell a manager how confident the result is.',
          'The Data Science & Generative AI cohort at Qubrex teaches that workflow end to end. Generative AI appears later in the program, but the first half is firmly about analysis and machine learning.',
        ],
      },
      {
        heading: 'What you study, module by module',
        paragraphs: [
          'You begin with Python engineering, SQL and exploratory analysis using Pandas and NumPy, producing an automated revenue and retention analysis. Next comes supervised and unsupervised machine learning with Scikit-learn and XGBoost, including a churn and credit risk model with an explainability dashboard. Deep learning and NLP with PyTorch follow, then Generative AI and retrieval, and finally MLOps with MLflow, FastAPI and Docker.',
        ],
      },
      {
        heading: 'Who joins this course',
        paragraphs: [
          'Learners start at beginner level. Graduates in engineering, mathematics, statistics, commerce and science join, along with working analysts who want to move from spreadsheets to code. If your interest is mainly dashboards, the three-month Power BI course may suit you better; if you prefer building pipelines, look at Data Engineering.',
        ],
      },
      {
        heading: 'Online or in-person classes',
        paragraphs: [
          'The six-month cohort is taught live by mentors. Attend in person in Puducherry or join online. Notebooks and models are reviewed one to one, with attention to whether your conclusions are supported by the data.',
        ],
      },
      {
        heading: 'Choosing between data science, data engineering and Power BI',
        paragraphs: [
          'Data science focuses on analysis and models. Data Engineering, five months long, builds the pipelines that feed them, while Power BI, three months long, focuses on dashboards and reporting. All three have an offer fee of ₹36,000.',
          'Projects in this course are framed as business problems, such as churn risk and demand forecasting, so you practise explaining results as well as building models.',
        ],
      },
      {
        heading: 'Projects, fees and placement assistance',
        paragraphs: [
          'Capstone projects include a customer churn and revenue risk predictor and an automated demand forecasting service. The offer fee is ₹36,000 (regular ₹46,000), with installments on request. Placement assistance covers portfolio reviews and mock interviews for Data Scientist and Machine Learning Engineer roles, without a job guarantee.',
        ],
      },
    ],
  },
  {
    slug: 'ai-course-villupuram',
    keyword: 'AI course Villupuram',
    footerLabel: 'AI course for Villupuram learners',
    title: 'AI Course Villupuram: Online or Puducherry | Qubrex',
    description:
      'AI course for learners in Villupuram, Tindivanam and Gingee: join live online classes or attend in person at Qubrex Puducherry. Fees from ₹36,000. Enquire now.',
    eyebrow: 'For Villupuram learners',
    h1: 'AI course for learners in Villupuram',
    intro:
      'Study AI with Qubrex from Villupuram: join live classes online from home, or attend the same sessions in person at our Puducherry centre.',
    image: '/images/courses/course_ai_java_fullstack_1795173057436.jpg',
    imageAlt: 'AI course for Villupuram learners: developer workstation with code on two monitors',
    relatedCourses: ['ai-python-fullstack-development', 'data-science-and-generative-ai', 'agentic-ai-and-llm-engineering'],
    group: 'location',
    faqs: [
      {
        question: 'Do I have to travel?',
        answer:
          'Only if you choose the classroom. In-person learners come to Puducherry on class days; online learners join the same live session from home and do not need to travel at all.',
      },
      {
        question: 'Can I join while I am still in college?',
        answer:
          'Yes. AI + Python Fullstack and Data Science & Generative AI both start at beginner level. Ask an advisor about batch timings so classes fit around your lectures.',
      },
      {
        question: 'Is placement help different for online learners?',
        answer:
          'No. Portfolio reviews and mock interviews are offered to every learner in the cohort, whichever mode you choose.',
      },
      BATCH_FAQ,
      {
        question: 'What is the AI course fee for Villupuram students?',
        answer:
          'The offer fee is ₹36,000 (regular ₹46,000) for the AI programs on this page. It is the same online or in person, with installment plans on request.',
      },
    ],
    sections: [
      {
        heading: 'Two ways to study from Villupuram',
        paragraphs: [
          'Students and working professionals in Villupuram town, Tindivanam, Gingee, Vikravandi and nearby villages do not need to relocate to learn AI. Every Qubrex cohort is taught live, and the same session can be followed online or in the classroom.',
          'Online learners join from home with a laptop and a stable internet connection. Learners who prefer a classroom can attend in person in Puducherry on class days. You can discuss which option suits your college or work timetable with an advisor before you enrol. The same choice applies to IT courses such as full stack development, cloud and DevOps or software testing, not only to AI.',
        ],
      },
      {
        heading: 'AI programs to compare from Villupuram',
        paragraphs: ['Your starting point decides the right program:'],
        bullets: [
          'New to coding: AI + Python Fullstack Development, six months, from Python basics to a deployed AI web application.',
          'Interested in data and analysis: Data Science & Generative AI, six months, from statistics and machine learning to retrieval-based AI.',
          'Already a developer: Agentic AI & LLM Engineering, four months, focused on agents, tool calling and evaluation.',
        ],
      },
      {
        heading: 'What learning live looks like',
        paragraphs: [
          'Classes are mentor-led, not recorded lectures. You ask questions during the session, submit work every module and receive one-to-one reviews of your code and projects. Online learners take part in the same reviews and project demonstrations as classroom learners.',
        ],
      },
      {
        heading: 'Fees for Villupuram students',
        paragraphs: [
          'Fees are the same whether you study online or in person. The offer fee is ₹36,000 (regular ₹46,000) for these AI programs, and installment plans are available on request, which can make the fee easier to manage in final year.',
        ],
      },
      {
        heading: 'Placement assistance and next steps',
        paragraphs: [
          'Placement assistance includes portfolio reviews and mock technical interviews. It prepares you for hiring rounds at IT companies in Chennai, Bengaluru and elsewhere, or for remote roles, but it is not a job guarantee.',
          'Not sure yet? Start with the two-hour online AI application development workshop for ₹49, or call an advisor between Monday and Saturday to talk through your options.',
        ],
      },
    ],
  },
  {
    slug: 'ai-course-cuddalore',
    keyword: 'AI course Cuddalore',
    footerLabel: 'AI course for Cuddalore learners',
    title: 'AI Course Cuddalore: Online or Puducherry | Qubrex',
    description:
      'AI course for learners in Cuddalore, Panruti and Neyveli: live online classes or in-person sessions in Puducherry. Fees from ₹36,000. Enquire today.',
    eyebrow: 'For Cuddalore learners',
    h1: 'AI course for learners in Cuddalore',
    intro:
      'Learners from Cuddalore district can join Qubrex AI programs live online, or travel to Puducherry to attend the same classes in person.',
    image: '/images/courses/qubrex_hero_studio_1795167968294.jpg',
    imageAlt: 'AI course for Cuddalore learners: students working together on laptops in a studio classroom',
    relatedCourses: ['ai-python-fullstack-development', 'forward-deployed-engineer', 'data-science-and-generative-ai'],
    group: 'location',
    faqs: [
      {
        question: 'Do online learners get the same reviews and placement assistance?',
        answer:
          'Yes. Portfolio reviews and mock technical interviews are offered to every learner in the cohort, whichever mode you choose.',
      },
      {
        question: 'Can I combine online classes with visits to Puducherry?',
        answer:
          'Talk to an advisor about the next cohort; the sessions are the same live classes, so the choice of mode is about what suits your travel and timetable.',
      },
      {
        question: 'Which program is the shortest?',
        answer:
          'Agentic AI & LLM Engineering runs for four months but expects you to code already. Power BI runs for three months and suits learners who want to work with dashboards and reports.',
      },
      BATCH_FAQ,
      FEES_FAQ,
    ],
    sections: [
      {
        heading: 'Learning AI from Cuddalore district',
        paragraphs: [
          'Cuddalore, Panruti, Nellikuppam, Neyveli and Vadalur are home to many engineering, science and arts graduates who want a career in software and AI. Qubrex gives them two equal routes into the same cohort: attend live classes online from home, or come to Puducherry and learn in the classroom.',
          'Both routes use the same mentors, the same syllabus and the same project reviews, so the choice depends only on what fits your day.',
        ],
      },
      {
        heading: 'Matching a program to your background',
        paragraphs: [
          'If you studied a non-computer subject or have not coded before, AI + Python Fullstack Development is the usual starting point. It begins with Python and ends with a deployed application that uses AI features.',
          'Graduates who enjoy mathematics and analysis often choose Data Science & Generative AI. Learners who already work in IT, including those in plant, process or support roles who write scripts, may look at the Forward Deployed Engineer program, which combines AI with integration, security and client delivery. Learners who prefer IT courses outside AI can join Cloud Computing & DevOps, Software Testing & QA Automation or Data Engineering in the same way.',
        ],
      },
      {
        heading: 'Online classes that are still live',
        paragraphs: [
          'Online at Qubrex does not mean a library of videos. You join the live session, speak with the mentor, share your screen when you are stuck and present your project at review time. All you need is a laptop and a dependable internet connection.',
        ],
      },
      {
        heading: 'Fees and installments',
        paragraphs: [
          'The offer fee for AI + Python and Data Science is ₹36,000 (regular ₹46,000). The Forward Deployed Engineer program is ₹80,000 (regular ₹1,20,000). The fee is the same for online and in-person learners, and installment plans are available on request.',
        ],
      },
      {
        heading: 'Placement assistance',
        paragraphs: [
          'Each program includes portfolio reviews and mock technical interviews to prepare you for hiring rounds. Placement assistance improves your readiness but cannot promise a job. To try the subject first, book the two-hour online AI application development workshop for ₹49, or speak with an advisor about the next cohort.',
        ],
      },
    ],
  },
  {
    slug: 'ai-course-chidambaram',
    keyword: 'AI course Chidambaram',
    footerLabel: 'AI course for Chidambaram learners',
    title: 'AI Course Chidambaram: Online or Puducherry | Qubrex',
    description:
      'AI course for learners in Chidambaram and Annamalai Nagar: live online classes or in-person sessions in Puducherry, with fees from ₹36,000. Talk to an advisor.',
    eyebrow: 'For Chidambaram learners',
    h1: 'AI course for learners in Chidambaram',
    intro:
      'Students and graduates in Chidambaram can follow Qubrex AI programs live online, or attend the same mentor-led sessions in person in Puducherry.',
    image: '/images/courses/course_power_bi_1795173058723.jpg',
    imageAlt: 'AI course for Chidambaram learners: analytics dashboards on a desk monitor',
    relatedCourses: ['data-science-and-generative-ai', 'agentic-ai-and-llm-engineering', 'full-stack-development-mern-nextjs-ai'],
    group: 'location',
    faqs: [
      {
        question: 'Will classes clash with university exams?',
        answer:
          'Ask an advisor about upcoming batch timings and start dates so you can choose a cohort that fits around your semester.',
      },
      {
        question: 'Can the course help with my final-year project?',
        answer:
          'Skills such as building a data model or adding an AI feature to an application can support a project, but your college rules decide what you may submit.',
      },
      {
        question: 'I study commerce or arts. Is there a program for me?',
        answer:
          'Full Stack Development and Data Science & Generative AI both start at beginner level. Digital Marketing with AI Tools, a four-month program, is an option if you prefer marketing to programming.',
      },
      {
        question: 'Is the fee different for students?',
        answer:
          'The fee is the same for every learner, online or in person. Installment plans are available on request, and an advisor can explain the options on a call.',
      },
      BATCH_FAQ,
    ],
    sections: [
      {
        heading: 'An AI course alongside your degree',
        paragraphs: [
          'Chidambaram has a large student community, including learners at Annamalai University in Annamalai Nagar and colleges in Bhuvanagiri and Kattumannarkoil. Many want practical AI skills before they graduate, without leaving their studies.',
          'Live online classes make that possible. You attend the session in real time from your room or hostel, and you can switch to in-person classes in Puducherry later if your schedule allows.',
        ],
      },
      {
        heading: 'Programs to consider',
        paragraphs: ['Three programs suit most starting points:'],
        bullets: [
          'Data Science & Generative AI for science, mathematics and engineering students who enjoy analysis.',
          'Full Stack Development (MERN + Next.js + AI) for anyone who wants to build web products and add AI features.',
          'Agentic AI & LLM Engineering for students who already code and want to build AI agents.',
        ],
      },
      {
        heading: 'How the online cohort works',
        paragraphs: [
          'Sessions are led live by mentors. You work through exercises during class, submit a deliverable at the end of each module and receive one-to-one feedback on your code. Project demonstrations happen live, so online learners present their work in the same way as classroom learners.',
          'IT courses such as Software Testing & QA Automation and Power BI follow the same live online format. Morning, evening and weekend batches are available, so ask an advisor about timings that fit around lectures, practicals and exams.',
        ],
      },
      {
        heading: 'Fees for students',
        paragraphs: [
          'The offer fee for these three programs is ₹36,000, reduced from the regular ₹46,000. It is the same for online and in-person classes. Installment plans are available on request.',
        ],
      },
      {
        heading: 'Placement assistance and a low-cost first step',
        paragraphs: [
          'Portfolio reviews and mock technical interviews are part of every program, to help you prepare for campus and off-campus hiring. They do not guarantee a job. If you would like to see how Qubrex teaches before committing, join the two-hour online AI application development workshop for ₹49.',
        ],
      },
    ],
  },
  {
    slug: 'it-training-institute-puducherry',
    keyword: 'IT training institute Puducherry',
    footerLabel: 'IT training institute in Puducherry',
    title: 'IT Training Institute Puducherry (Pondicherry) | Qubrex',
    description:
      'Qubrex is an IT training institute in Puducherry (Pondicherry) with 16 programs in AI, full stack, data, cloud and design, online or in person. Enquire.',
    eyebrow: 'Qubrex Puducherry',
    h1: 'Qubrex, an IT training institute in Puducherry',
    intro:
      'Qubrex Puducherry, in the city many still call Pondicherry, runs mentor-led career programs in AI, software, data, cloud, testing, design, digital marketing and embedded systems.',
    image: '/images/courses/qubrex_hero_studio_1795167968294.jpg',
    imageAlt: 'IT training institute in Puducherry: Qubrex learners collaborating in a studio classroom',
    relatedCourses: ['full-stack-development-mern-nextjs-ai', 'cloud-computing-and-devops', 'software-testing-and-qa-automation'],
    group: 'location',
    faqs: [
      {
        question: 'Is Qubrex an IT training institute in Pondicherry?',
        answer:
          'Yes. Qubrex Puducherry is an IT training institute in Puducherry, which many people still call Pondicherry. It runs 16 mentor-led programs, taught live in person or online.',
      },
      INTERNSHIP_FAQ,
      FEES_FAQ,
      BATCH_FAQ,
      LIVE_FAQ,
      PLACEMENT_FAQ,
    ],
    sections: [
      {
        heading: 'How to compare IT training institutes',
        paragraphs: [
          'People searching for the best IT training institute in Puducherry, or a top institute in Pondicherry, are usually trying to answer practical questions. Is the syllabus current? Are classes live? Who reviews my work? What exactly does the fee include? Qubrex publishes those answers on every course page, so you can compare before you speak to anyone.',
        ],
      },
      {
        heading: 'Programs across four tracks',
        paragraphs: [
          'Qubrex Puducherry offers sixteen programs. The IT & Core track covers full stack development, AI + Python and AI + Java full stack, data science and Generative AI, agentic AI, the Forward Deployed Engineer program, data engineering, Power BI, Oracle, cloud computing and DevOps, cybersecurity and software testing. The other tracks cover UI/UX and graphic design, digital marketing with AI tools, and embedded systems and IoT.',
          'Programs run for three to six months, depending on the subject. Whether you search for IT courses in Pondicherry or in Puducherry, these are the same sixteen programs, taught from the same centre.',
        ],
      },
      {
        heading: 'Mentor-led live classes',
        paragraphs: [
          'Every program is taught live in a cohort. Mentors teach concepts, set a hands-on deliverable for each module and review your work one to one. Capstone projects are reviewed before you finish, so your portfolio reflects work that has been checked, not just submitted.',
        ],
      },
      {
        heading: 'In Puducherry or online',
        paragraphs: [
          'You can attend in person in Puducherry or join the same live sessions online. Learners from Cuddalore, Villupuram, Chidambaram and other nearby towns can study online and still visit Puducherry when they want to work in the classroom.',
        ],
      },
      {
        heading: 'Fees and placement assistance',
        paragraphs: [
          'Fees are shown upfront. The offer fee is ₹36,000 (regular ₹46,000) for fifteen programs and ₹80,000 (regular ₹1,20,000) for the Forward Deployed Engineer program. Installment plans are available on request.',
          'Placement assistance includes portfolio reviews, mock technical interviews and interview preparation. It prepares you for hiring rounds; it is not a promise of employment.',
        ],
      },
      {
        heading: 'Questions worth asking any institute before you enrol',
        paragraphs: [
          'Whether you choose Qubrex Puducherry or another institute, these questions help you compare offers fairly. Qubrex answers each of them on its course pages and in a call with an advisor.',
        ],
        bullets: [
          'Can I see the full syllabus, module by module, along with the tools used?',
          'Are classes taught live by a mentor, or are they recorded videos?',
          'How many projects will I build, and will they be deployed so an interviewer can open them?',
          'What does placement assistance include, and what does it not include?',
          'Is the fee written down in full, and are installment plans available?',
        ],
      },
      {
        heading: 'Visit or call Qubrex Puducherry',
        paragraphs: [
          'Admissions advisors are available Monday to Saturday, 9:30 AM to 8:00 PM IST, on 9150232601 or at info@qubrex.in. You can also book the two-hour online AI application development workshop for ₹49 to experience a live Qubrex class.',
        ],
      },
    ],
  },
  {
    slug: 'online-it-courses-placement-assistance-tamil-nadu',
    keyword: 'Online IT courses with placement assistance Tamil Nadu',
    footerLabel: 'Online IT courses with placement assistance in Tamil Nadu',
    title: 'Online IT Courses, Placement Help, Tamil Nadu | Qubrex',
    description:
      'Online IT courses with placement assistance across Tamil Nadu: live mentor-led classes in AI, full stack, data and cloud. Fees from ₹36,000. Enquire now.',
    eyebrow: 'Online · Tamil Nadu',
    h1: 'Online IT courses with placement assistance in Tamil Nadu',
    intro:
      'Join live, mentor-led Qubrex IT courses from anywhere in Tamil Nadu, with portfolio reviews and mock interviews included.',
    image: '/images/courses/course_cloud_devops_1795172781979.jpg',
    imageAlt: 'Online IT courses with placement assistance in Tamil Nadu: cloud and DevOps dashboards on a laptop',
    relatedCourses: ['full-stack-development-mern-nextjs-ai', 'data-engineering', 'cloud-computing-and-devops'],
    group: 'location',
    faqs: [
      {
        question: 'Can I join from anywhere in Tamil Nadu?',
        answer:
          'Yes. Every program is taught live online, so you can join from any district of Tamil Nadu. Learners who can travel to Puducherry can also attend the same sessions in person.',
      },
      LIVE_FAQ,
      BATCH_FAQ,
      FEES_FAQ,
      PLACEMENT_FAQ,
    ],
    sections: [
      {
        heading: 'Live online classes, not recorded videos',
        paragraphs: [
          'Many online IT courses are a set of recorded lectures and a certificate at the end. Qubrex online courses are different: you join a live cohort at a scheduled time, the mentor teaches and answers questions in real time, and your work is reviewed one to one.',
          'Because classes are online, you can join from Chennai, Tiruvannamalai, Kumbakonam, Villupuram, Cuddalore or any other district of Tamil Nadu. Anyone who can travel to Puducherry can also attend the same sessions in person.',
        ],
      },
      {
        heading: 'Courses available online',
        paragraphs: [
          'All sixteen Qubrex programs are available online. Popular choices for an IT career include Full Stack Development, AI + Python and AI + Java Fullstack, Data Engineering, Cloud Computing & DevOps, Software Testing & QA Automation and Data Science & Generative AI. Durations range from three to six months.',
        ],
      },
      {
        heading: 'What placement assistance includes',
        paragraphs: ['Placement assistance at Qubrex is practical preparation for hiring rounds:'],
        bullets: [
          'Portfolio reviews of your deployed capstone projects and code repositories.',
          'Mock technical interviews based on the skills in your program.',
          'Guidance on presenting your projects and explaining design decisions.',
        ],
      },
      {
        heading: 'What placement assistance does not include',
        paragraphs: [
          'No training provider can honestly guarantee a job, and Qubrex does not. Hiring decisions are made by employers. The aim of placement assistance is to make sure you walk into each interview with working projects and practice answering the questions you are likely to face.',
        ],
      },
      {
        heading: 'What you need to study online',
        paragraphs: [
          'A laptop that can run a code editor and a browser, a stable internet connection and a quiet place for live sessions are enough for most programs. Some cloud and embedded courses need extra setup, which an advisor explains before you enrol.',
        ],
      },
      {
        heading: 'Choosing the right online IT course',
        paragraphs: [
          'If you are new to programming, Full Stack Development, AI + Python Fullstack and AI + Java Fullstack each take six months and start at beginner level. If you prefer infrastructure and servers, Cloud Computing & DevOps runs for five months. If you enjoy finding what breaks, Software Testing & QA Automation runs for four months. If you like working with data at scale, Data Engineering runs for five months.',
          'An advisor can compare two or three options with you on a call and explain the syllabus, tools and projects for each one.',
        ],
      },
      {
        heading: 'Fees',
        paragraphs: [
          'Online fees are the same as classroom fees. The offer fee is ₹36,000 (regular ₹46,000) for most programs and ₹80,000 (regular ₹1,20,000) for the Forward Deployed Engineer program, with installment plans on request.',
        ],
      },
    ],
  },
  {
    slug: 'ai-application-development-workshop',
    keyword: 'AI application development workshop',
    footerLabel: 'AI application development workshop (₹49)',
    title: 'AI Application Development Workshop ₹49 | Qubrex',
    description:
      'Join the 2-hour live online AI application development workshop for ₹49. See how LLM apps, retrieval and AI agents are built, then ask a mentor. Register now.',
    eyebrow: 'Workshop · Live online',
    h1: 'AI application development workshop: 2 hours, live online, ₹49',
    intro:
      'A short, live online session that shows how modern AI applications are put together, taught by a Qubrex mentor for ₹49.',
    image: '/images/courses/course_agentic_ai_1795172782391.jpg',
    imageAlt: 'AI application development workshop: screen showing an AI agent workflow diagram',
    relatedCourses: ['agentic-ai-and-llm-engineering', 'ai-python-fullstack-development'],
    group: 'workshop',
    faqs: workshopFaqs(),
    kind: 'workshop',
    sections: [
      {
        heading: 'What the workshop is',
        paragraphs: [
          'The AI application development workshop is a two-hour live online session for anyone curious about how products such as AI assistants and document search tools are actually built. It costs ₹49 and runs online, so you can join from anywhere with a laptop or phone and an internet connection.',
          'It is designed as a practical introduction, not a sales talk. You will see real code and ask questions in real time.',
        ],
      },
      {
        heading: 'Planned outline',
        paragraphs: ['The session is planned around four parts:'],
        bullets: [
          'How a language model is used inside an application, and why the surrounding code matters as much as the model.',
          'A live walkthrough of a small retrieval-based assistant that answers from a set of documents and shows its sources.',
          'What changes when an assistant becomes an agent that can call tools, and why approval steps are needed.',
          'Open questions with the mentor, including how to choose a learning path.',
        ],
      },
      {
        heading: 'Who should attend',
        paragraphs: [
          'The workshop suits college students, fresh graduates, working professionals in non-IT roles and developers who have not yet built with AI. No prior AI experience is required. Some familiarity with any programming language helps you follow the code, but it is not essential to understand the ideas.',
        ],
      },
      {
        heading: 'Date, duration and format',
        paragraphs: [
          'The workshop lasts two hours and is held live online. The next date will be announced on this page. Register your interest with the form below, and an advisor will share the date and joining link with you.',
        ],
      },
      {
        heading: 'After the workshop',
        paragraphs: [
          'If you want to go further, the full programs build these skills properly. AI + Python Fullstack Development starts from Python basics, while Agentic AI & LLM Engineering is for people who already code. Both are mentor-led, run online or in person in Puducherry, and have an offer fee of ₹36,000 (regular ₹46,000).',
        ],
      },
    ],
  },
];

export const LANDING_PAGES: LandingPage[] = [...BASE_PAGES, ...COURSE_KEYWORD_PAGES];

export function getLandingPage(slug: string): LandingPage | undefined {
  return LANDING_PAGES.find((page) => page.slug === slug);
}
