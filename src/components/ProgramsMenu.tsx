// The Programs dropdown in the navbar: every program grouped into three columns
// on desktop, and an expandable list inside the mobile menu.
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Bot,
  BrainCircuit,
  ChevronRight,
  Cloud,
  Code,
  Code2,
  Coffee,
  Cpu,
  Database,
  Layers,
  Megaphone,
  Palette,
  PenTool,
  Rocket,
  Shapes,
  ShieldCheck,
  Sparkles,
  TestTube2,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { COURSES, STARTING_FEE, getCourseBySlug, type Course } from '../data/courses';

interface ProgramGroup {
  title: string;
  description: string;
  icon: LucideIcon;
  programs: { slug: string; icon: LucideIcon }[];
}

export const PROGRAM_GROUPS: ProgramGroup[] = [
  {
    title: 'AI & Data',
    description: 'Build AI products and turn data into decisions.',
    icon: Sparkles,
    programs: [
      { slug: 'forward-deployed-engineer', icon: Rocket },
      { slug: 'agentic-ai-and-llm-engineering', icon: Bot },
      { slug: 'data-science-and-generative-ai', icon: BrainCircuit },
      { slug: 'data-engineering', icon: Workflow },
      { slug: 'power-bi', icon: BarChart3 },
      { slug: 'oracle', icon: Database },
    ],
  },
  {
    title: 'Software & Cloud',
    description: 'Ship full-stack apps, secure them and run them in the cloud.',
    icon: Code,
    programs: [
      { slug: 'full-stack-development-mern-nextjs-ai', icon: Layers },
      { slug: 'ai-python-fullstack-development', icon: Code2 },
      { slug: 'ai-java-fullstack-development', icon: Coffee },
      { slug: 'cloud-computing-and-devops', icon: Cloud },
      { slug: 'cybersecurity-and-ethical-hacking', icon: ShieldCheck },
      { slug: 'software-testing-and-qa-automation', icon: TestTube2 },
    ],
  },
  {
    title: 'Design, Marketing & Embedded',
    description: 'Design products, grow brands and program hardware.',
    icon: Shapes,
    programs: [
      { slug: 'ui-ux-product-design', icon: PenTool },
      { slug: 'graphic-design-and-visual-communication', icon: Palette },
      { slug: 'digital-marketing-with-ai-tools', icon: Megaphone },
      { slug: 'embedded-systems-and-iot', icon: Cpu },
    ],
  },
];

function groupCourses(group: ProgramGroup): { course: Course; icon: LucideIcon }[] {
  return group.programs.map(({ slug, icon }) => {
    const course = getCourseBySlug(slug);
    if (!course) throw new Error(`Programs menu lists an unknown course: ${slug}`);
    return { course, icon };
  });
}

interface ProgramsMegaMenuProps {
  id: string;
  open: boolean;
  onNavigate: () => void;
}

/** Desktop dropdown. Always in the HTML (crawlable links); hidden until opened. */
export function ProgramsMegaMenu({ id, open, onNavigate }: ProgramsMegaMenuProps) {
  return (
    <div
      id={id}
      className={`absolute inset-x-0 top-full pt-2 transition-[opacity,transform,visibility] duration-150 ${
        open ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 -translate-y-1 pointer-events-none'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-h-[calc(100vh-5.5rem)] overflow-y-auto rounded-3xl bg-white border border-slate-200 shadow-[0_24px_60px_rgba(11,23,48,0.18)]">
          <div className="grid grid-cols-3 divide-x divide-slate-100">
            {PROGRAM_GROUPS.map((group) => (
              <div key={group.title} className="p-5 lg:p-7">
                <div className="pb-4 mb-2 border-b border-slate-100">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-brand-soft text-[#016FEA] mb-3">
                    <group.icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <p className="text-base font-bold text-ink">{group.title}</p>
                  <p className="mt-1 text-sm font-normal text-slate-500 leading-snug">{group.description}</p>
                </div>
                <ul>
                  {groupCourses(group).map(({ course, icon: Icon }) => (
                    <li key={course.slug}>
                      <Link
                        to={`/courses/${course.slug}`}
                        onClick={onNavigate}
                        className="group flex items-center gap-3 rounded-xl px-2 py-2 -mx-2 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016FEA]"
                      >
                        <span className="inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-xl bg-slate-50 text-slate-600 group-hover:bg-brand-soft group-hover:text-[#016FEA] transition-colors">
                          <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2 text-sm font-semibold text-slate-800 group-hover:text-[#016FEA] transition-colors">
                            {course.shortTitle}
                            {course.flagship && (
                              <span className="rounded-full bg-[#016FEA] px-2 py-0.5 text-[10px] font-semibold text-white">
                                Flagship
                              </span>
                            )}
                          </span>
                          <span className="block text-xs font-normal text-slate-500">{course.duration}</span>
                        </span>
                        <ChevronRight
                          className="hidden lg:block w-4 h-4 shrink-0 text-slate-300 group-hover:text-[#016FEA] group-hover:translate-x-0.5 transition-all"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 px-5 lg:px-7 py-4">
            <p className="text-sm font-normal text-slate-600">
              {COURSES.length} programs · live online or in person in Puducherry · fees from {STARTING_FEE}
            </p>
            <div className="flex items-center gap-5 text-sm font-semibold">
              <Link
                to="/ai-application-development-workshop"
                onClick={onNavigate}
                className="text-slate-700 hover:text-[#016FEA] transition-colors"
              >
                Try the ₹49 workshop
              </Link>
              <Link
                to="/programs"
                onClick={onNavigate}
                className="inline-flex items-center gap-1.5 text-[#016FEA] hover:text-[#0058C4] transition-colors"
              >
                View all programs
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Mobile menu: the same groups as a compact list. */
export function MobileProgramsList({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="mt-1 mb-2 ml-3 pl-3 border-l-2 border-slate-100 space-y-4 py-2">
      {PROGRAM_GROUPS.map((group) => (
        <div key={group.title}>
          <p className="px-2 mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">{group.title}</p>
          <ul>
            {groupCourses(group).map(({ course, icon: Icon }) => (
              <li key={course.slug}>
                <Link
                  to={`/courses/${course.slug}`}
                  onClick={onNavigate}
                  className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#016FEA]"
                >
                  <Icon className="w-4 h-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <span className="flex-1">{course.shortTitle}</span>
                  <span className="text-xs text-slate-400">{course.duration}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Link
        to="/programs"
        onClick={onNavigate}
        className="inline-flex items-center gap-1.5 px-2 text-sm font-semibold text-[#016FEA]"
      >
        View all programs
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
