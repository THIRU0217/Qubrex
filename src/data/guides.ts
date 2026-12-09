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
  {
    slug: 'ai-course-fees-india',
    keyword: 'AI course fees in India',
    title: 'AI Course Fees in India: What to Check | Qubrex Guide',
    description:
      'AI course fees in India explained: what a fair fee should include, questions to ask before paying, warning signs and how to compare programs.',
    h1: 'AI course fees in India: what you are really paying for',
    intro:
      'What an AI course fee should cover, the questions to ask before you pay and how to compare programs fairly, with Qubrex’s own fees stated plainly.',
    image: '/images/blog/guide-ai-course-fees-india.jpg',
    imageAlt: 'Illustration of a price tag with a rupee sign beside a checklist, for a guide to AI course fees in India',
    datePublished: '2026-12-09',
    dateModified: '2026-12-09',
    relatedCourses: ['ai-python-fullstack-development', 'agentic-ai-and-llm-engineering', 'data-science-and-generative-ai'],
    sections: [
      {
        heading: 'Why AI course fees look so different',
        paragraphs: [
          'Search for an AI course in India and you will find prices that seem unrelated to each other: free video series, short paid workshops, multi-month live programs and long, expensive courses. The numbers cannot be compared directly because the courses are not the same product. One fee may buy a set of recorded lessons, another may buy live classes with a mentor, and another may buy a full program that includes project reviews and interview preparation.',
          'The useful question is therefore not “which course is cheapest?” but “what exactly am I paying for, and will it change what I can do at the end?” A low fee that leaves you without a finished project can cost you more in the end than a higher fee that gets you to a portfolio you can show.',
        ],
      },
      {
        heading: 'What a fair AI course fee should cover',
        paragraphs: ['Whatever the price, check that these six things are included and written down before you pay:'],
        bullets: [
          'Live teaching: sessions taught by a mentor in real time, where you can ask questions, rather than only recorded videos.',
          'Hands-on projects: work you build yourself and keep, not only slides or quizzes.',
          'Feedback: a mentor who reads your code and tells you what to fix.',
          'A clear syllabus: written modules that name the tools you will use and the order you will learn them.',
          'Career preparation: portfolio reviews and mock interviews that prepare you for hiring rounds.',
          'Support when you are stuck: a way to get answers between classes.',
        ],
      },
      {
        heading: 'Questions to ask before you pay',
        paragraphs: ['A good provider will answer these directly. If the answers are vague, treat that as information.'],
        bullets: [
          'Is every class live, or are most of them recordings, and how many live hours are there in total?',
          'Who teaches, and what have they built or worked on?',
          'What will I build, and can I see examples of past student projects?',
          'Do mentors review my code, and how quickly?',
          'What is the exact duration, and how many hours a week should I plan for?',
          'What is the total cost, including taxes and any tools or exams I would have to pay for separately?',
          'Are installment plans offered, and what is the refund policy if the course turns out not to suit me?',
          'What does “placement support” mean here? Ask for specifics, such as resume reviews, mock interviews or introductions to employers.',
        ],
      },
      {
        heading: 'Warning signs in a fee offer',
        paragraphs: ['Some patterns are worth pausing over, however attractive the price looks:'],
        bullets: [
          'A guaranteed job. No honest provider can promise one, because hiring depends on you, the market and the employer.',
          'Pressure to pay today because the offer “ends tonight”.',
          'A syllabus that lists buzzwords but no tools, projects or weekly plan.',
          'A refusal to show the instructor, a sample class or a past student project.',
          'A fee far above or far below similar programs with no clear reason for the difference.',
        ],
      },
      {
        heading: 'How to compare two AI courses fairly',
        paragraphs: [
          'Put the two courses side by side and compare the same things. Divide the total fee by the number of live hours to see what each hour of teaching costs, and note how many projects you would finish. Then compare the syllabus line by line: does it cover Python, building applications with large language models, retrieval, evaluation and deployment, or does it stop at an overview? A course that costs a little more but takes you from basics to a deployed project is usually better value than one that costs less and stops halfway.',
          'Count your own time as well. Learning AI takes practice outside class, so a program that fits your routine, with morning, evening or weekend batches, is worth more than a cheaper one you cannot attend regularly.',
        ],
      },
      {
        heading: 'What Qubrex charges',
        paragraphs: [
          'Qubrex shows its fees on every course page. The offer fee is ₹36,000 (regular fee ₹46,000) for fifteen programs, and ₹80,000 (regular ₹1,20,000) for the Forward Deployed Engineer program. The fee is the same whether you attend in person in Puducherry or join the live classes online, and installment plans are available on request.',
          'For AI learners, the main options are [AI + Python Fullstack Development](/ai-python-course-puducherry), a six-month program that starts from Python basics; [Data Science & Generative AI](/data-science-course-puducherry), which covers machine learning before moving into generative AI and retrieval; and [Agentic AI & LLM Engineering](/agentic-ai-course-puducherry), a four-month program for people who can already code. The six-month [forward deployed engineer course](/forward-deployed-engineer-course-india) is for people with coding basics who want to work directly with customers.',
          'Every program includes live mentor-led classes, a reviewed deliverable at the end of each module, portfolio reviews and mock technical interviews. Qubrex does not guarantee a job; the support prepares you for hiring rounds. Because offers can change, confirm the current fee with an advisor before you enrol.',
        ],
      },
      {
        heading: 'Try before you commit',
        paragraphs: [
          'If you are unsure whether an AI course is right for you, you do not have to pay a full program fee to find out. The two-hour live online [AI application development workshop](/ai-application-development-workshop) costs ₹49 and shows how an AI application is put together, so you can judge the teaching and the topic before you decide.',
        ],
      },
    ],
  },
  {
    slug: 'full-stack-vs-data-science',
    keyword: 'Full stack vs data science',
    title: 'Full Stack vs Data Science: Which to Choose | Qubrex',
    description:
      'Full stack vs data science: what each career involves, the skills compared, which one suits you and middle paths that combine both. A plain guide for freshers.',
    h1: 'Full stack vs data science: which career should you choose?',
    intro:
      'A plain comparison of two common software career paths: what each role does, which skills it needs and how to decide which one fits you.',
    image: '/images/blog/guide-full-stack-vs-data-science.jpg',
    imageAlt: 'Illustration of a stack of application layers on one side and a data chart on the other, comparing full stack and data science careers',
    datePublished: '2026-12-09',
    dateModified: '2026-12-09',
    relatedCourses: ['full-stack-development-mern-nextjs-ai', 'data-science-and-generative-ai', 'ai-python-fullstack-development'],
    sections: [
      {
        heading: 'The short answer',
        paragraphs: [
          'Choose full stack development if you enjoy building things people can click and use, such as websites, apps and the servers behind them. Choose data science if you enjoy finding patterns in numbers, testing ideas with data and explaining what the results mean. Both are good careers, both rely on programming, and both are changing because of AI. The right choice depends mostly on the kind of work you enjoy, not on which title sounds more impressive.',
          'If you are still unsure after reading this guide, there are middle paths that combine the two, covered further down.',
        ],
      },
      {
        heading: 'What a full stack developer does',
        paragraphs: [
          'A full stack developer builds the visible part of an application (the pages, forms and buttons a user sees), the back end that processes requests, and the database that stores information. A typical day might involve building a login page in React, writing an API in Node.js, fixing a bug reported by a user and deploying a new version. The work is concrete: you can open the application and see what you built.',
          'Modern full stack work increasingly includes AI features, such as a search box that answers from company documents or an assistant that drafts replies. Those features sit inside ordinary software, which is why strong software fundamentals matter.',
        ],
      },
      {
        heading: 'What a data scientist does',
        paragraphs: [
          'A data scientist works with data to answer questions and make predictions. A typical day might involve cleaning a messy spreadsheet export, using SQL to pull records from a database, training a model to predict which customers will leave and checking whether its predictions are accurate. A large part of the job is communication: explaining to non-technical colleagues what the numbers mean and how confident you are in them.',
          'More teams now also use generative AI, so data scientists often work with language models, retrieval systems and evaluation as well as classic machine learning.',
        ],
      },
      {
        heading: 'The two paths compared',
        paragraphs: ['The differences are clearest when you look at skills, tools and the kind of output each path produces:'],
        bullets: [
          'Programming: full stack developers mostly write JavaScript or TypeScript, with Python or Java on the back end. Data scientists mostly write Python and SQL.',
          'Mathematics: full stack work needs logic and problem solving, and little advanced mathematics. Data science needs comfort with statistics, probability and basic linear algebra.',
          'Tools: full stack uses frameworks such as React, Next.js and Node.js, plus databases and Git. Data science uses libraries such as Pandas, Scikit-learn and PyTorch, usually inside notebooks.',
          'Output: full stack produces working applications. Data science produces models, analyses, dashboards and recommendations.',
          'Feedback: in full stack work you see results in the browser quickly. In data science, results can take longer, because data often has to be collected and cleaned before a model is useful.',
        ],
      },
      {
        heading: 'Which one suits you?',
        paragraphs: ['Ask yourself these questions and notice which answers come easily:'],
        bullets: [
          'Do you enjoy making something visible and interactive? That points to full stack.',
          'Do you enjoy puzzles, patterns and “why did this happen?” questions? That points to data science.',
          'Are you comfortable with statistics, or willing to learn it properly? Data science asks for it every day.',
          'Do you like seeing a finished feature at the end of every week? Full stack gives you that quickly.',
          'Do you prefer open-ended questions where the answer is uncertain? Data science is full of those.',
        ],
      },
      {
        heading: 'Roles each path leads to',
        paragraphs: [
          'Full stack study usually leads to roles such as full stack developer, front end engineer, back end engineer and AI product engineer. Data science study leads to roles such as data scientist, machine learning engineer, applied AI engineer and decision analytics specialist. Titles vary between companies and entry-level roles often overlap, so read the job description and not only the title.',
        ],
      },
      {
        heading: 'Middle paths that combine both',
        paragraphs: [
          'You do not have to treat this as a permanent either-or choice. [AI + Python Fullstack Development](/ai-python-course-puducherry) teaches Python, back-end frameworks, a React front end and AI features in one program, which suits learners who want software skills and AI together.',
          'If your interest leans toward the pipelines that supply data to analysts and models, [data engineering](/data-engineering-course-puducherry) is the related path. If you want to turn business data into reports quickly, [Power BI](/power-bi-course-puducherry) is a three-month route to dashboards and reporting roles.',
        ],
      },
      {
        heading: 'How to decide in two weeks',
        paragraphs: [
          'Instead of choosing on opinion, try both for a short time. Spend one week building a small web page with a form that saves data, and one week loading a small dataset in Python and finding three patterns in it. Note which week you looked forward to and which one frustrated you in a useful way. That answer is more reliable than any list of pros and cons.',
          'If you want a guided look first, the two-hour live online [AI application development workshop](/ai-application-development-workshop) for ₹49 shows how software and data come together in an AI application, and a Qubrex advisor can suggest a path for your background.',
        ],
      },
      {
        heading: 'Where Qubrex programs fit',
        paragraphs: [
          '[Full Stack Development (MERN + Next.js + AI)](/full-stack-development-course-puducherry) is a six-month program covering TypeScript, React, Node.js, databases and AI integration, and it starts at beginner level. [Data Science & Generative AI](/data-science-course-puducherry) is also six months and covers Python, SQL, machine learning, deep learning, generative AI and deployment.',
          'Both have an offer fee of ₹36,000 (regular ₹46,000) and run as live mentor-led classes, in person in Puducherry or online, with morning, evening and weekend batches. Placement support covers portfolio reviews and mock interviews, and Qubrex does not guarantee a job.',
        ],
      },
    ],
  },
  {
    slug: 'is-python-course-worth-it-for-freshers',
    keyword: 'Is a Python course worth it for freshers',
    title: 'Is a Python Course Worth It for Freshers? | Qubrex Guide',
    description:
      'Is a Python course worth it for freshers? What it can and cannot do, what a good course covers, projects to build and how long it takes.',
    h1: 'Is a Python course worth it for freshers?',
    intro:
      'An honest look at what a Python course can and cannot do for a fresher, what a good one should include and how to turn it into a portfolio employers take seriously.',
    image: '/images/blog/guide-python-course-freshers.jpg',
    imageAlt: 'Illustration of a code editor above a staircase leading to a career goal, for a guide on Python courses for freshers',
    datePublished: '2026-12-09',
    dateModified: '2026-12-09',
    relatedCourses: ['ai-python-fullstack-development', 'data-science-and-generative-ai', 'full-stack-development-mern-nextjs-ai'],
    sections: [
      {
        heading: 'The short answer',
        paragraphs: [
          'Yes, a Python course is worth it for most freshers, with one condition: it should be a stepping stone to projects and job skills, not the end goal. Python is a good first language because its code is readable, so you spend your time learning how to think about problems instead of fighting punctuation. It is also used for web back ends, data analysis, automation and AI, which gives you several directions to grow in.',
          'But Python alone rarely gets a fresher hired. Employers look at what you can build with it, so the value of a course depends on how far past the basics it takes you.',
        ],
      },
      {
        heading: 'Why Python suits beginners',
        paragraphs: ['Four reasons come up again and again:'],
        bullets: [
          'Readable syntax: the code looks close to plain English, so it is easier to focus on the ideas.',
          'One language, many paths: you can use it for web development, data analysis, machine learning and automation.',
          'Strong libraries: tools such as Django, FastAPI, Pandas and Scikit-learn let you build real things sooner.',
          'A direct route into AI: many AI and language-model tools offer Python libraries, so the skills carry over.',
        ],
      },
      {
        heading: 'What Python alone will not give you',
        paragraphs: ['A course that teaches only syntax leaves gaps that show up in interviews. After the basics, you also need:'],
        bullets: [
          'SQL and databases, because almost every application stores data.',
          'Git and GitHub, so you can save, share and review your work.',
          'How the web works: APIs, requests and a simple front end to show your project in a browser.',
          'Testing and debugging, which employers expect from the first week.',
          'Deployment basics, so a project runs online instead of only on your laptop.',
        ],
      },
      {
        heading: 'What a good fresher Python course covers',
        paragraphs: ['Look for a path that moves in roughly this order, with a finished piece of work at each stage:'],
        bullets: [
          'Python fundamentals: data types, functions, classes, error handling and working with files.',
          'SQL and a relational database such as PostgreSQL.',
          'A back-end framework such as Django or FastAPI, used to build a working API.',
          'A simple front end, so your project can be used by someone who does not read code.',
          'Optional AI features, such as calling a language model or searching your own documents.',
          'Git, Docker and deployment, followed by interview practice.',
        ],
      },
      {
        heading: 'How long it takes',
        paragraphs: [
          'The basics of Python take a few weeks of regular practice, but becoming job-ready takes longer because you also need databases, a framework, a finished project and interview practice. Plan on several months of consistent work, and treat any course that promises mastery or a job in a few weeks with caution. Qubrex’s Python-based programs run for six months for this reason.',
        ],
      },
      {
        heading: 'Course or self-study?',
        paragraphs: [
          'Self-study works if you are disciplined and have someone who will review your code honestly. A course helps when you want structure, a fixed schedule, mentor feedback and classmates to learn with. If you start on your own, set a weekly target and build something small every week; if you find yourself stuck for days without feedback, a mentor-led course may save you time.',
        ],
      },
      {
        heading: 'Projects that make a Python course count',
        paragraphs: ['Certificates matter less than work you can explain. Aim for two or three projects like these:'],
        bullets: [
          'A task or ticket tracker with a database, a login and a simple web interface.',
          'A small API that serves data, with tests that show it works.',
          'A data analysis of a public dataset, with clear conclusions written in plain language.',
          'A document search assistant that cites its sources, if you are learning AI.',
          'Deploy each one, and write a short README that explains the problem, your approach and what you would improve.',
        ],
      },
      {
        heading: 'Python or Java for a first language?',
        paragraphs: [
          'Freshers often ask which language to start with, and both are valid. Python is gentler to learn and leads naturally into data and AI work, while Java is common in large enterprise systems and is covered by [AI + Java Fullstack Development](/java-full-stack-course-puducherry). If you are not sure, start with the language that matches the kind of work you want to do, and remember that the second language is much easier to learn than the first.',
        ],
      },
      {
        heading: 'How Qubrex approaches it',
        paragraphs: [
          '[AI + Python Fullstack Development](/ai-python-course-puducherry) starts at beginner level and runs for six months, or 24 weeks of live classes. It moves from Python, object-oriented programming and SQL to Django and FastAPI back ends, a React and TypeScript front end, AI features such as retrieval and streaming responses, and finally Docker, cloud deployment and interview preparation. Learners build projects including an AI-assisted customer support platform and a resume and job matching engine.',
          'If you lean toward analysis and models, [Data Science & Generative AI](/data-science-course-puducherry) uses Python for statistics, machine learning and generative AI instead. The offer fee for both is ₹36,000 (regular ₹46,000), the same online and in person, with installment plans on request. Qubrex does not guarantee a job; it provides portfolio reviews and mock interviews to prepare you for hiring rounds.',
          'Want to see Python inside an AI application before you commit? The two-hour live online [AI application development workshop](/ai-application-development-workshop) costs ₹49.',
        ],
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
