export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  course: string;
  outcome: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'ananya-sharma',
    name: 'Ananya Sharma',
    role: 'Full Stack Software Engineer',
    company: 'FinStack Systems',
    course: 'Full Stack Development (MERN + Next.js + AI)',
    outcome: 'Transitioned from QA analyst to product engineering in 6 months',
    quote:
      'Before Qubrex, my projects stopped at simple CRUD tutorials. Code reviews on my Next.js server actions, Redis caching, and RAG search pipeline gave me real architectural confidence during technical rounds.',
  },
  {
    id: 'karthik-nair',
    name: 'Karthik Nair',
    role: 'Embedded Firmware Engineer',
    company: 'VoltDrive Mobility',
    course: 'Embedded Systems & IoT',
    outcome: 'Landed core IoT firmware role after hands-on FreeRTOS & STM32 labs',
    quote:
      'Writing bare-metal SPI/I2C drivers from datasheets and debugging FreeRTOS task queues on a logic analyzer made all the difference. Interviewers tested my exact understanding of TLS MQTT telemetry and interrupts.',
  },
  {
    id: 'meera-krishnan',
    name: 'Meera Krishnan',
    role: 'Product Designer',
    company: 'KlearFlow SaaS',
    course: 'UI/UX Product Design',
    outcome: 'Built 3 usability-tested case studies and joined a B2B SaaS design team',
    quote:
      'Qubrex pushed us to defend every layout decision with user research and tokenized Figma variables. My portfolio reviews shifted from discussing colors to discussing workflow efficiency.',
  },
  {
    id: 'rohan-deshmukh',
    name: 'Rohan Deshmukh',
    role: 'Growth Marketing Lead',
    company: 'PureCraft D2C',
    course: 'Digital Marketing with AI Tools',
    outcome: 'Scaled organic & lifecycle acquisition with GA4 attribution and AI workflows',
    quote:
      'Instead of vague theory, every week centered on technical SEO audits, CRM nurture automations, and GA4 conversion tracking. I walked into interviews with live Looker Studio dashboards and clear CAC metrics.',
  },
];

export const WHY_QUBREX_PILLARS = [
  {
    number: '01',
    title: 'Production-Grade Curriculum',
    description:
      'Every syllabus is engineered around what hiring managers audit today—from Next.js Server Components and LangGraph agents to MISRA-C and Figma Variables—never recycled lecture slides.',
  },
  {
    number: '02',
    title: 'Practicing Industry Mentors',
    description:
      'Learn directly from senior engineers, product designers, growth leads, and embedded architects who review your code, schematics, ad accounts, and case studies every week.',
  },
  {
    number: '03',
    title: 'Transparent Program Fees',
    description:
      'Every program shows one clear fee—an offer price of ₹36,000 (regular ₹46,000) for most courses and ₹80,000 (regular ₹1,20,000) for the flagship Forward Deployed Engineer program—covering live cohort instruction, lab reviews, capstone evaluations, and career placement preparation with zero upsell tiers.',
  },
  {
    number: '04',
    title: 'Portfolio & Placement Rigor',
    description:
      'Graduate with deployed repositories, hardware demos, usability-tested Figma systems, or audited campaign decks backed by mock technical interviews and direct hiring referrals.',
  },
];
