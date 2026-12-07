// Long-form career guides. Links inside copy use [text](/path).
import type { LandingSection } from './landingPages';

export interface Guide {
  slug: string;
  keyword: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  datePublished: string;
  dateModified: string;
  relatedCourses: string[];
  sections: LandingSection[];
}

export const GUIDES: Guide[] = [
  {
    slug: 'how-to-become-ai-engineer-india',
    keyword: 'How to become an AI engineer in India',
    title: 'How to Become an AI Engineer in India | Qubrex Guide',
    description:
      'How to become an AI engineer in India: the skills, a step-by-step learning path, portfolio projects and how to make a career switch into AI from any background.',
    h1: 'How to become an AI engineer in India',
    intro:
      'A practical guide to the skills, learning path and portfolio you need for AI engineering roles, whether you are a fresher or switching careers.',
    image: '/images/blog/guide-ai-engineer-india.jpg',
    imageAlt: 'Illustration of a learning path from code to a working AI application, for becoming an AI engineer in India',
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    relatedCourses: ['ai-python-fullstack-development', 'agentic-ai-and-llm-engineering', 'data-science-and-generative-ai'],
    sections: [
      {
        heading: 'What an AI engineer actually does',
        paragraphs: [
          'An AI engineer builds software products that use artificial intelligence. In most companies today that means working with large language models: building assistants that answer from company documents, agents that complete multi-step tasks, tools that extract structured data from invoices or emails, and features that summarise, classify or translate text inside an existing product.',
          'The job is different from a researcher who invents new models, and it overlaps with, but is not the same as, a data scientist or machine learning engineer. A data scientist spends most of their time analysing data and training models. An AI engineer spends most of their time on software: designing how the model is called, what information it receives, how its answers are checked and how the whole system behaves when real users arrive. Good AI engineers are good software engineers first.',
        ],
      },
      {
        heading: 'The skills you need',
        paragraphs: [
          'Job descriptions vary, but the same skill groups appear again and again. You do not need all of them on day one, and you should learn them roughly in this order:',
        ],
        bullets: [
          'Programming: Python is the main language for AI work, and TypeScript is common for the web layer. You need to write clean functions, handle errors and test your code.',
          'Software fundamentals: Git, APIs, databases and SQL, and enough understanding of the web to build a back end and a simple interface.',
          'Machine learning basics: what training, evaluation, overfitting and embeddings mean, even if you rarely train a model yourself.',
          'LLM application skills: prompt design, structured outputs, retrieval-augmented generation (RAG), tool calling and agents.',
          'Evaluation: measuring whether answers are accurate, grounded in sources, fast and affordable, before and after release.',
          'Deployment: Docker, a cloud platform and basic monitoring, so your work runs somewhere other than your laptop.',
        ],
      },
      {
        heading: 'A step-by-step learning path',
        paragraphs: [
          'Step 1 is to learn Python properly. Work through data structures, functions, classes and error handling, then build a few small programs that read files, call an API and store results in a database. If you can already code in another language, this step is quick.',
          'Step 2 is to build one complete web application without AI. A simple app with a login, a database and a few pages teaches you how real software fits together, and every AI product sits inside software like this.',
          'Step 3 is to learn the machine learning vocabulary. You do not need to become a statistician, but you should understand how a model is trained and evaluated, what embeddings are and why a model can be confidently wrong.',
          'Step 4 is to build LLM applications. Start with structured outputs, then add retrieval so the model answers from your documents with citations, then add tool calling so it can take actions. Keep a human approval step for anything that changes data.',
          'Step 5 is to measure and deploy. Create a small test set of questions with expected answers, score your system against it, then deploy it with Docker and add basic logging. This step is what separates a demo from a product, and it is where many self-taught learners stop too early.',
          'Step 6 is to prepare for interviews. Be ready to explain your design decisions, the trade-offs you made and what you would improve, and expect general coding and system design questions alongside AI-specific ones.',
        ],
      },
      {
        heading: 'Portfolio projects that show real skill',
        paragraphs: [
          'Recruiters see many chatbot demos. Projects stand out when they solve a specific problem and show evidence that they work. A document assistant that cites its sources and reports an accuracy score on a test set says more than a general chat interface. An agent that drafts an email and waits for approval shows you understand risk. An extraction pipeline that turns messy invoices into validated JSON shows you can make model output reliable.',
          'Deploy each project, write a short README that explains the problem, your approach and your results, and keep the code readable. Two or three strong projects are worth more than ten unfinished ones.',
        ],
      },
      {
        heading: 'Career switch to AI engineer: where you start matters',
        paragraphs: [
          'If you are already a software developer, the switch is mostly about adding LLM application, evaluation and agent skills to what you know. A focused program such as [Agentic AI & LLM Engineering](/agentic-ai-course-puducherry) suits this route, because it assumes you can code and spends its time on agents, retrieval, tool calling and evaluation.',
          'If you are a data analyst or data scientist, you already understand data and models. Your gap is usually software engineering and deployment, so practise building APIs, writing tests and shipping services.',
          'If you come from a non-IT background, or you are a fresher who has not built software before, start with programming and one complete application before touching AI. A program such as [AI + Python Fullstack Development](/ai-python-course-puducherry) follows that order, from Python basics to a deployed AI-enabled web application.',
          'If you are drawn to analysis and models as much as to software, [Data Science & Generative AI](/data-science-course-puducherry) covers statistics and machine learning before moving into Generative AI and retrieval.',
        ],
      },
      {
        heading: 'How long it takes',
        paragraphs: [
          'There is no fixed timeline, and anyone who promises a guaranteed job in a few weeks is overselling. The time depends on your starting point and how many hours you can practise each week. Structured programs at Qubrex run for four to six months because that is roughly how long it takes to cover the skills above with enough project work to build a credible portfolio. Self-study can work too, but it needs discipline and someone to review your code honestly.',
        ],
      },
      {
        heading: 'Mistakes to avoid',
        paragraphs: [
          'The most common mistake is skipping software fundamentals and going straight to prompts. The second is building demos that are never measured, so you cannot say whether they work. The third is collecting certificates instead of projects. Employers in India and elsewhere increasingly ask candidates to walk through code they wrote, so build things you can explain line by line.',
          'If you want to see how an AI application is put together before committing to a longer program, the two-hour live online [AI application development workshop](/ai-application-development-workshop) costs ₹49.',
        ],
      },
    ],
  },
  {
    slug: 'what-is-forward-deployed-engineer',
    keyword: 'What is a forward deployed engineer',
    title: 'What Is a Forward Deployed Engineer? | Qubrex Guide',
    description:
      'What is a forward deployed engineer? Learn what FDEs do day to day, the skills the role needs, how it differs from other jobs and how to prepare for it.',
    h1: 'What is a forward deployed engineer?',
    intro:
      'A plain-language guide to the forward deployed engineer role: what the job involves, the skills it needs and how to prepare for it from India.',
    image: '/images/blog/guide-forward-deployed-engineer.jpg',
    imageAlt: 'Illustration of an engineer connecting an AI system to a client’s operations, explaining the forward deployed engineer role',
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    relatedCourses: ['forward-deployed-engineer', 'agentic-ai-and-llm-engineering', 'full-stack-development-mern-nextjs-ai'],
    sections: [
      {
        heading: 'The short answer',
        paragraphs: [
          'A forward deployed engineer, often shortened to FDE, is a software engineer who works directly with a customer to make a product solve that customer’s problem. Instead of building one feature for thousands of users from inside the company, the FDE goes to where the customer is, learns how their business works, writes the code that connects the product to their systems and data, and stays involved until the solution runs reliably.',
          'The word forward comes from the idea of being deployed out to the front line, close to the customer, rather than staying back at headquarters. The title is closely associated with Palantir, which built its delivery model around engineers embedded with customers, and it has since been adopted by other software and AI companies.',
        ],
      },
      {
        heading: 'Why the role matters for AI',
        paragraphs: [
          'Modern AI models are powerful, but a model on its own does not change how a business works. Someone has to understand the workflow, find the right data, connect the model to internal systems, decide where a human must approve an action, measure whether the result is accurate and handle security and compliance. That work is different for every customer, which is exactly what forward deployed engineers do.',
          'As companies move from AI experiments to AI in daily operations, the gap between what a model can do in a demo and what it does inside a real organisation has become the main obstacle. FDEs close that gap.',
        ],
      },
      {
        heading: 'What an FDE does day to day',
        paragraphs: ['The work changes with each engagement, but a typical project moves through these stages:'],
        bullets: [
          'Discovery: interviewing the people who will use the system, understanding their current process and agreeing what success will look like.',
          'Scoping: choosing a small pilot that can show value quickly, and writing down what is in and out of scope.',
          'Building: writing integration code, data pipelines, retrieval systems or agents that connect the product to the customer’s tools and data.',
          'Evaluation: measuring accuracy, speed and cost against the success criteria agreed at the start.',
          'Deployment and handover: putting the system into production with monitoring, training the customer’s team and documenting how it works.',
        ],
      },
      {
        heading: 'How an FDE differs from other engineering roles',
        paragraphs: [
          'A product software engineer builds features for many customers and rarely meets them. An FDE builds for one customer at a time and meets them constantly. A solutions engineer or pre-sales engineer usually focuses on demonstrations and technical questions before a deal is signed; an FDE is responsible for making the solution work after it is signed. A consultant may advise on what to build; an FDE writes and ships the code.',
          'The role suits engineers who enjoy variety, are comfortable with ambiguity and like seeing the direct effect of their work on a real organisation.',
        ],
      },
      {
        heading: 'Skills a forward deployed engineer needs',
        paragraphs: ['Because FDEs work across the whole problem, the role combines technical depth with communication skills:'],
        bullets: [
          'Full-stack software engineering: APIs, databases, front ends and the ability to read unfamiliar codebases quickly.',
          'Data skills: SQL, data pipelines and cleaning messy real-world data.',
          'AI application skills: retrieval-augmented generation, tool calling, agents and evaluation.',
          'Integration and security: authentication, permissions, audit logs and working inside a customer’s security rules.',
          'Cloud deployment and monitoring, so solutions keep running after handover.',
          'Communication: running discovery interviews, explaining trade-offs to non-technical people and writing clear documentation.',
        ],
      },
      {
        heading: 'Becoming an FDE from India',
        paragraphs: [
          'Indian engineers are well placed for this role because many already work with international clients across time zones in IT services, where explaining technical work to customers is part of the job. What usually needs strengthening is hands-on AI application work and the confidence to own a problem end to end rather than complete an assigned ticket.',
          'Start by making sure your software fundamentals are solid. If they are not, a full-stack program such as [Full Stack Development (MERN + Next.js + AI)](/full-stack-development-course-puducherry) builds them. Then add AI application and agent skills; [Agentic AI & LLM Engineering](/agentic-ai-course-puducherry) covers retrieval, tool calling, MCP and evaluation. Finally, practise the delivery side: interview a real user, scope a small project, build it, measure it and present the result.',
          'Qubrex also runs a dedicated six-month [forward deployed engineer course](/forward-deployed-engineer-course-india) that combines these stages, from full-stack and data foundations through LLM applications, agents, enterprise integration and security to a client discovery and delivery capstone presented to a review panel. It expects coding basics, and the offer fee is ₹80,000 (regular ₹1,20,000).',
        ],
      },
      {
        heading: 'Is the FDE role right for you?',
        paragraphs: [
          'Ask yourself three questions. Do you enjoy talking to the people who use what you build? Are you comfortable starting a project without a clear specification? Do you like seeing a system all the way into production rather than handing it off? If the answer to all three is yes, the forward deployed engineer path is worth serious consideration.',
          'If you want to see how an AI application is put together before deciding, join the two-hour live online [AI application development workshop](/ai-application-development-workshop) for ₹49.',
        ],
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
