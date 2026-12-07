// Industry news summaries for the blog. Each item is written in Qubrex's own words
// from the linked source; check the source before adding or changing an item.
export interface NewsItem {
  id: string;
  /** Date of the event or report, YYYY-MM-DD. */
  date: string;
  title: string;
  source: string;
  url: string;
  summary: string;
  takeaway: string;
  /** Unique illustration for this item, 1200×630, in public/images/blog. */
  image: string;
  imageAlt: string;
}

export const NEWS_UPDATED = '2026-12-07';

export const NEWS: NewsItem[] = [
  {
    id: 'openai-revenue-dec-2026',
    image: '/images/blog/openai-revenue-dec-2026.jpg',
    imageAlt: 'Illustration of glowing revenue bars and a rising curve over a circuit board, for a report on AI company revenue',
    date: '2026-12-04',
    title: 'OpenAI’s annualized revenue reported at about $50 billion',
    source: 'TechCrunch',
    url: 'https://techcrunch.com/2026/12/04/openais-annualized-revenue-reportedly-hovers-at-50b',
    summary:
      'TechCrunch, citing sources who spoke to The Wall Street Journal, reported that OpenAI reached about $50 billion in annualized revenue by the end of November 2026, largely unchanged from two months earlier. OpenAI did not immediately respond to a request for comment.',
    takeaway:
      'AI companies are increasingly judged on business results, not only on model launches. That is why Qubrex programs focus on building AI features that solve a real business problem.',
  },
  {
    id: 'anthropic-ipo-nov-2026',
    image: '/images/blog/anthropic-ipo-nov-2026.jpg',
    imageAlt: 'Illustration of trading screens with an upward market line and a neural network pattern, for an AI company going public',
    date: '2026-11-20',
    title: 'Anthropic completes its initial public offering',
    source: 'Anthropic',
    url: 'https://www.anthropic.com/news/announcements',
    summary:
      'Anthropic, the company behind Claude, announced that it priced its initial public offering on 18 November 2026 and announced the closing of the offering on 20 November 2026, according to its announcements page.',
    takeaway:
      'AI model developers are now large public companies, and the products built on their models are a growing part of the software industry.',
  },
  {
    id: 'claude-meetings-nov-2026',
    image: '/images/blog/claude-meetings-nov-2026.jpg',
    imageAlt: 'Illustration of a laptop video meeting with an AI assistant panel drafting notes beside the call',
    date: '2026-11-10',
    title: 'Anthropic launches Claude Meetings for workplace calls',
    source: 'TechCrunch',
    url: 'https://techcrunch.com/2026/11/10/anthropic-launches-claude-meetings-to-turn-workplace-discussions-into-plans-and-tasks/',
    summary:
      'Anthropic announced Claude Meetings, which joins video calls as a visible participant and works on tasks while people talk. TechCrunch reports it works with Google Meet at launch and is in beta on Team and Enterprise plans, alongside Claude Whiteboards and Claude Sheets in beta on paid plans.',
    takeaway:
      'AI assistants are moving from chat windows into everyday workflows. Building that kind of product needs integration, permissions and security skills, which our agentic AI and FDE programs cover.',
  },
  {
    id: 'claude-models-nov-2026',
    image: '/images/blog/claude-models-nov-2026.jpg',
    imageAlt: 'Illustration of layered translucent panels with streams of light, representing new large language models',
    date: '2026-11-09',
    title: 'Anthropic introduces Claude Fable 5.2 and Claude Mythos 5.2',
    source: 'Anthropic',
    url: 'https://www.anthropic.com/news/announcements',
    summary:
      'Anthropic announced two new Claude models, Claude Fable 5.2 and Claude Mythos 5.2, which it describes as its most capable models for daunting technical work.',
    takeaway:
      'Models change every few months. Skills such as evaluation, retrieval and safe tool use stay useful across model versions, so they are central to the Qubrex AI syllabus.',
  },
  {
    id: 'india-it-ai-jan-2026',
    image: '/images/blog/india-it-ai-jan-2026.jpg',
    imageAlt: 'Illustration of a team network connected to a central AI hub, representing AI across Indian IT operations',
    date: '2026-01-15',
    title: 'Indian IT companies use AI in a large share of core operations',
    source: 'CNBC',
    url: 'https://www.cnbc.com/2026/01/15/cnbcs-inside-india-newsletter-ai-is-taking-over-core-operations-of-indian-it-companies.html',
    summary:
      'CNBC reported on a Nasscom and Indeed study, based on a survey of 120 HR heads, which found that more than a third of India’s IT companies use AI for 40% of their core operations, and that 97% expect work to be done by human and AI teams by 2027. CNBC also reported that TCS told analysts it had 217,000 employees with higher-order AI skills.',
    takeaway:
      'AI skills are becoming part of everyday IT work in India, not a separate specialism, which is why AI work is built into the Qubrex full stack, data and AI programs.',
  },
];
