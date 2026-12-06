import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Cloud, Code2, Compass, GitBranch,
  Layers3, Linkedin, Mail, Menu, Network, ShieldCheck, Smartphone, Terminal, Workflow, X,
} from 'lucide-react';
import SuperAgent from './agent/SuperAgent';

const email = 'contact.elimarath@gmail.com';
const linkedin = 'https://www.linkedin.com/in/omar-el-imarath-943537194/';
const gitlab = 'https://gitlab.com/contactelimarath';

const categories = [
  { label: 'All Projects', icon: Layers3 },
  { label: 'Security & VPN', icon: ShieldCheck },
  { label: 'Web & Systems', icon: Code2 },
  { label: 'Cloud Solutions', icon: Cloud },
  { label: 'Open Source', icon: Network },
];

type Project = {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  platform: string;
  focus: string;
  status: string;
  tags: string[];
  visual: 'vpn' | 'systems';
  overview: string;
  architecture: string;
  security: string;
};

const projects: Project[] = [
  {
    id: 'oei-vpn',
    category: 'Security & VPN',
    title: 'OEI-VPN',
    subtitle: 'Privacy. Freedom. Control.',
    description: 'An Android privacy and VPN architecture project focused on user control, secure connectivity and a lightweight application experience.',
    platform: 'Android',
    focus: 'Privacy & VPN architecture',
    status: 'In Development',
    tags: ['Android', 'Kotlin', 'WireGuard'],
    visual: 'vpn',
    overview: 'OEI-VPN is a developing Android project exploring a clear, privacy-focused VPN experience. Its scope includes the application interface, connection lifecycle and integration with an established VPN protocol.',
    architecture: 'The planned architecture separates the Android application interface from the secure tunnel layer and external VPN infrastructure. Implementation details remain subject to repository and release verification.',
    security: 'Security priorities include established protocol use, clear connection state, user-controlled activation and transparent handling of network permissions. No independent security certification is claimed.',
  },
  {
    id: 'digital-systems',
    category: 'Web & Systems',
    title: 'DIGITAL SYSTEMS',
    subtitle: 'Build. Scale. Improve.',
    description: 'A working area for web platforms, software interfaces and dependable digital infrastructure.',
    platform: 'Web & Cloud',
    focus: 'Web systems and infrastructure',
    status: 'Ongoing development',
    tags: ['React', 'TypeScript', 'Cloudflare'],
    visual: 'systems',
    overview: 'Digital Systems is the project area for website architecture, application interfaces and the supporting infrastructure used by the Digital Headquarters.',
    architecture: 'The current website uses a React and Vite front end with existing Cloudflare deployment infrastructure. Individual integrations are documented only when verified.',
    security: 'Development priorities include maintainable structure, responsible data handling, access control and careful verification before production changes.',
  },
];

const values = [
  ['01', 'INTEGRITY', 'Keep words, decisions and actions consistent.'],
  ['02', 'DISCIPLINE', 'Apply structure, consistency and accountability.'],
  ['03', 'KNOWLEDGE', 'Learn, question, verify and improve.'],
  ['04', 'SELF-COMMAND', 'Take responsibility for personal direction and decisions.'],
  ['05', 'INDEPENDENCE', 'Build the ability to think and act on sound information.'],
  ['06', 'RESPECT', 'Treat people with dignity and professionalism.'],
  ['07', 'INNOVATION', 'Develop practical ideas into useful solutions.'],
  ['08', 'RESPONSIBILITY', 'Own obligations, decisions and outcomes.'],
  ['09', 'PERSEVERANCE', 'Learn from setbacks and continue meaningful work.'],
  ['10', 'SERVICE', 'Use knowledge and capability to create constructive value.'],
];

const commitments = [
  'Continuous learning and intellectual development',
  'Personal accountability and ethical conduct',
  'Responsible use of technology and information',
  'Transparency about progress, limitations and outcomes',
  'Development of practical capabilities',
  'Protection of project integrity and confidential information',
  'Continuous improvement through evidence and review',
  'Building sustainable digital initiatives',
];

/**
 * Scroll reveal built on IntersectionObserver — no animation dependency, and it
 * respects the site's reduced-motion rules through CSS alone.
 */
function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    // Anything already on screen when it mounts (anchor jumps, restored
    // scroll positions) should simply be there — no entrance animation.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={nodeRef}
      className={'reveal ' + (visible ? 'is-visible ' : '') + className}
      style={{ '--reveal-delay': delay + 's' } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

function Chapter({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-7 flex items-center gap-4">
      <span className="font-mono text-[10px] tracking-[.2em] text-[#c7a76b]">{index}</span>
      <span className="h-px flex-1 bg-white/12" />
      <span className="font-mono text-[10px] tracking-[.24em] text-[#8b867c]">{title}</span>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const nav = [
    ['HOME', '#home'],
    ['BIOGRAPHY', '#biography'],
    ['DIRECTION', '#direction'],
    ['VALUES', '#values'],
    ['STUDIO', '#studio'],
    ['AGENT DESK', '#agent'],
    ['CONTACT', '#contact'],
  ];
  const navFull = [
    ['HOME', '#home'],
    ['BIOGRAPHY', '#biography'],
    ['VISION', '#vision'],
    ['MISSION', '#mission'],
    ['CORE VALUES', '#values'],
    ['COMMITMENTS', '#commitments'],
    ['DIGITAL STUDIO', '#studio'],
    ['OEI SOLUTIONS', '#solutions'],
    ['AGENT DESK', '#agent'],
    ['KNOWLEDGE', '#knowledge'],
    ['CONTACT', '#contact'],
  ];

  const openAgent = () => {
    setMenuOpen(false);
    document.getElementById('agent')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => window.dispatchEvent(new CustomEvent('agent:focus')), 700);
  };

  // Reading-progress hairline along the top of the header.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/12 bg-[#08090a]/92 backdrop-blur-xl">
      <div ref={progressRef} className="h-px origin-left scale-x-0 bg-[#c7a76b]" aria-hidden="true" />
      <div className="flex min-h-[64px] items-center justify-between gap-3 px-5 sm:px-8 xl:px-12">
        <a href="#home" className="shrink-0 font-serif text-[15px] tracking-[.015em] text-[#f4f1e9] sm:text-[21px] xl:text-[24px]">
          OMARELIMARATH
        </a>
        <nav aria-label="Main navigation" className="hidden h-[64px] items-center gap-1 xl:flex">
          {nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="flex h-full items-center border-b-2 border-transparent px-2 font-mono text-[9px] tracking-[.14em] text-[#cfccc4] transition hover:border-[#c7a76b] hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openAgent}
            className="inline-flex items-center gap-2 border border-[#c7a76b]/70 px-2.5 py-2 font-mono text-[9px] tracking-[.14em] text-[#e3c78f] transition hover:border-[#c7a76b] hover:bg-[#c7a76b]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a76b] sm:px-3.5 sm:text-[10px]"
          >
            <span className="h-1.5 w-1.5 animate-pulse bg-[#c7a76b]" aria-hidden="true" />
            OPEN AGENT
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center border border-white/20 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a76b] xl:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav aria-label="Mobile navigation" className="grid grid-cols-2 border-t border-white/12 bg-[#0b0d10] p-3 sm:grid-cols-3 xl:hidden">
          {navFull.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3.5 font-mono text-[10px] tracking-[.12em] text-[#e6e2d8] hover:bg-white/5"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function ProjectVisual({ type }: { type: Project['visual'] }) {
  if (type === 'vpn') {
    return (
      <div className="project-visual relative flex h-full min-h-[190px] items-center justify-center overflow-hidden bg-[#101317]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(199,167,107,.20),transparent_52%)]" />
        <div className="absolute inset-0 grid-paper opacity-60" aria-hidden="true" />
        <div className="relative flex h-[150px] w-[94px] -rotate-[13deg] items-center justify-center rounded-[18px] border border-[#aaa9a2]/60 bg-[#090a0c] shadow-2xl">
          <div className="flex h-16 w-16 items-center justify-center border border-[#ddd9cf]/70 text-[#e5e1d8]">
            <ShieldCheck size={34} />
          </div>
          <span className="absolute bottom-4 font-mono text-[8px] tracking-[.2em] text-white">OEI-VPN</span>
        </div>
      </div>
    );
  }
  return (
    <div className="project-visual relative flex h-full min-h-[190px] items-center justify-center overflow-hidden bg-[#111317]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_25%,rgba(199,167,107,.16),transparent_60%)]" />
      <div className="absolute inset-0 grid-paper opacity-60" aria-hidden="true" />
      <div className="relative w-[80%] border border-white/20 bg-[#080a0d] p-4 shadow-2xl">
        <div className="mb-3 flex gap-1.5">
          <i className="h-1.5 w-1.5 rounded-full bg-white/45" />
          <i className="h-1.5 w-1.5 rounded-full bg-white/28" />
          <i className="h-1.5 w-1.5 rounded-full bg-white/18" />
        </div>
        {['const headquarters = createSystem();', 'architecture.verify();', 'deploy.withApproval();'].map((line) => (
          <p key={line} className="py-1 font-mono text-[9px] text-[#c7c2b7]">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 font-mono text-[9px] tracking-[.24em] text-[#c7a76b]">{children}</p>;
}

export default function OEISolutions() {
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroImageRef = useRef<HTMLImageElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroGhostRef = useRef<HTMLParagraphElement>(null);
  const heroGlowRef = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLElement>(null);

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'All Projects'
        ? projects
        : projects.filter(
            (project) =>
              project.category === activeCategory ||
              (activeCategory === 'Open Source' && project.id === 'digital-systems') ||
              (activeCategory === 'Cloud Solutions' && project.id === 'digital-systems'),
          ),
    [activeCategory],
  );

  const openProject = (project: Project) => {
    setSelectedProject(project);
    document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Hero parallax: the portrait drifts slower than the page, the type drifts up.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const node = heroRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
      if (heroImageRef.current) heroImageRef.current.style.transform = `translate3d(0, ${(progress * 11).toFixed(2)}%, 0)`;
      if (heroTextRef.current) heroTextRef.current.style.transform = `translate3d(0, ${(-progress * 7).toFixed(2)}%, 0)`;
      if (heroGhostRef.current) heroGhostRef.current.style.transform = `translate3d(0, ${(progress * 16).toFixed(2)}%, 0)`;
      if (heroTextRef.current) heroTextRef.current.style.opacity = String(Math.max(0, 1 - progress / 0.9));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Cursor position drives the hero spotlight and the statement-band parallax.
  useEffect(() => {
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const x = event.clientX / window.innerWidth;
        const y = event.clientY / window.innerHeight;
        if (heroGlowRef.current) {
          heroGlowRef.current.style.setProperty('--px', `${(x * 100).toFixed(2)}%`);
          heroGlowRef.current.style.setProperty('--py', `${(y * 100).toFixed(2)}%`);
        }
        if (bandRef.current) bandRef.current.style.setProperty('--px', (x - 0.5).toFixed(3));
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#08090a] text-[#f2f0eb] selection:bg-[#c7a76b] selection:text-[#111]">
      <Header />

      <main>
        {/* ───────────────────────── HERO ───────────────────────── */}
        <section id="home" ref={heroRef} className="relative isolate min-h-[100svh] overflow-hidden border-b border-white/12 sm:min-h-[820px] lg:min-h-[880px]">
          <div ref={heroGlowRef} className="hero-glow absolute inset-0" aria-hidden="true" />
          <div className="absolute inset-0 bg-[linear-gradient(100deg,#08090a_0%,rgba(8,9,10,.97)_30%,rgba(8,9,10,.72)_58%,rgba(8,9,10,.30)_100%)]" aria-hidden="true" />

          <img
            ref={heroImageRef}
            src="/assets/founder-full-length.webp"
            alt="Omar El Imarath seated in a formal portrait"
            fetchPriority="high"
            className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[42vh] w-full object-cover object-[center_4%] opacity-80 will-change-transform sm:inset-y-0 sm:right-0 sm:left-auto sm:h-full sm:w-full sm:object-contain sm:object-bottom sm:opacity-75 lg:w-[70%] lg:opacity-95"
          />
          <div className="absolute inset-x-0 top-0 z-[1] h-[42vh] bg-gradient-to-b from-transparent via-transparent to-[#08090a] sm:hidden" aria-hidden="true" />
          <div className="absolute inset-0 hidden bg-gradient-to-t from-[#08090a] via-transparent to-[#08090a]/40 sm:block" aria-hidden="true" />

          {/* ghost word */}
          <p
            ref={heroGhostRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[6%] left-[-2%] z-[1] hidden select-none whitespace-nowrap font-serif text-[clamp(5rem,19vw,20rem)] leading-none tracking-[-.04em] text-transparent will-change-transform sm:block"
          >
            <span style={{ WebkitTextStroke: '1px rgba(199,167,107,.22)' }}>HEADQUARTERS</span>
          </p>

          <div className="grain pointer-events-none absolute inset-0 z-[2]" aria-hidden="true" />

          <div
            ref={heroTextRef}
            className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-end px-5 pb-14 pt-[42vh] will-change-transform sm:min-h-[820px] sm:justify-center sm:px-8 sm:pb-24 sm:pt-24 lg:min-h-[880px] lg:px-12"
          >
            <div className="max-w-[860px]">
              <div className="mb-7 flex flex-wrap items-center gap-3 font-mono text-[9px] tracking-[.24em] text-[#e0d9ca] sm:text-[10px]">
                <span>FOUNDER-LED DIGITAL HEADQUARTERS</span>
                <span className="h-px w-14 bg-[#c7a76b] sm:w-24" />
                <span className="text-[#c7a76b]">SRI LANKA · REMOTE</span>
              </div>

              <h1 className="font-serif text-[clamp(2.9rem,13vw,9rem)] leading-[.84] tracking-[-.05em] text-[#f7f5f0] sm:text-[clamp(3.4rem,9vw,9rem)]">
                OMAR EL
                <br />
                <span className="text-[#c7a76b]">IMARATH</span>
              </h1>

              <div className="mt-7 flex flex-wrap items-end gap-x-8 gap-y-3 sm:mt-8">
                <p className="font-serif text-[clamp(1.4rem,6vw,3rem)] tracking-[.03em] text-[#f1eee7] sm:text-[clamp(1.5rem,3.2vw,3rem)]">
                  FOUNDER &amp; PRINCIPAL
                </p>
                <span className="mb-2 hidden h-px w-16 bg-white/25 sm:block" aria-hidden="true" />
                <p className="font-mono text-[9px] tracking-[.2em] text-[#c7a76b] sm:mb-2 sm:text-[10px] sm:tracking-[.24em]">
                  BUILD · INNOVATE · EMPOWER
                </p>
              </div>

              <p className="mt-6 max-w-xl border-l-2 border-[#c7a76b] pl-5 text-[13px] leading-7 text-[#e1ddd4] sm:mt-7 sm:text-base">
                A record of my direction, principles, commitments, knowledge and digital work — with a working agent desk
                attached to it.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#biography"
                  className="inline-flex items-center gap-4 border border-[#c7a76b] bg-[#c7a76b] px-5 py-3.5 font-mono text-[10px] font-bold tracking-[.14em] text-[#111] transition hover:bg-[#d7bb84]"
                >
                  MY BIOGRAPHY <ArrowRight size={14} />
                </a>
                <a
                  href="#agent"
                  className="inline-flex items-center gap-4 border border-white/55 bg-black/25 px-5 py-3.5 font-mono text-[10px] font-bold tracking-[.14em] text-white transition hover:border-[#c7a76b] hover:text-[#e3c78f]"
                >
                  OPEN THE AGENT DESK <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* hero readout strip */}
          <div className="absolute inset-x-0 bottom-0 z-10 hidden border-t border-white/12 bg-[#08090a]/72 backdrop-blur-md lg:block">
            <dl className="mx-auto flex max-w-[1600px] items-stretch divide-x divide-white/10 px-12">
              {[
                ['CHAPTERS', '09'],
                ['AGENT GROUNDS', '14'],
                ['PUBLIC PROJECTS', '02'],
                ['CONTACT ROUTES', '03'],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-1 items-baseline justify-between gap-4 px-5 py-3.5 first:pl-0 last:pr-0">
                  <dt className="font-mono text-[9px] tracking-[.2em] text-[#8b867c]">{label}</dt>
                  <dd className="font-mono text-[11px] tracking-[.1em] text-[#e8e4da]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* scroll cue */}
          <div className="pointer-events-none absolute bottom-8 right-5 z-10 hidden items-center gap-3 sm:right-8 sm:flex lg:bottom-[84px] lg:right-12">
            <span className="font-mono text-[9px] tracking-[.22em] text-white/50">SCROLL TO CONTINUE</span>
            <span className="relative block h-10 w-px overflow-hidden bg-white/15" aria-hidden="true">
              <span className="absolute inset-x-0 top-0 h-4 animate-[scrollcue_2.4s_ease-in-out_infinite] bg-[#c7a76b]" />
            </span>
          </div>
        </section>

        {/* ───────────────────────── BIOGRAPHY ───────────────────────── */}
        <section id="biography" className="scroll-mt-[64px] border-b border-white/12">
          <div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-16 lg:px-12 lg:py-24">
            <Reveal>
              <Chapter index="01" title="BIOGRAPHY" />
              <p className="font-serif text-[clamp(2.4rem,4.6vw,4.6rem)] leading-[.94] tracking-[-.035em] text-white">
                A life built
                <br />
                <span className="text-[#c7a76b]">brick by brick.</span>
              </p>
              <p className="mt-6 max-w-sm text-sm leading-7 text-[#b5b1a8]">
                Personal direction, discipline, learning and independent work — recorded honestly, including the parts
                still in progress.
              </p>

              <dl className="mt-9 border-t border-white/12">
                {[
                  ['POSITION', 'Founder & Principal'],
                  ['BASED', 'Sri Lanka · Remote'],
                  ['FOCUS', 'Software · Android security · Privacy'],
                  ['STYLE', 'Understand, build, test, improve'],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-baseline gap-4 border-b border-white/12 py-3">
                    <dt className="w-24 shrink-0 font-mono text-[9px] tracking-[.16em] text-[#c7a76b]">{label}</dt>
                    <dd className="text-[12px] text-[#d6d2c9]">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-serif text-[clamp(2.2rem,4.4vw,4.4rem)] leading-[.98] tracking-[-.035em]">
                OMAR EL
                <br />
                <span className="text-[#c7a76b]">IMARATH</span>
              </h2>
              <p className="mt-7 max-w-2xl text-base leading-8 text-[#e0ddd5]">
                Omar El Imarath is an independent digital builder and mission entrepreneur focused on continuous
                learning, self-development, disciplined independent thinking and practical technology.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#aaa69c]">
                His interests span software, Android security, privacy, digital infrastructure and systems-building. He
                approaches each problem by understanding its purpose, developing a structured solution, testing it
                honestly and improving it step by step.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#aaa69c]">
                He values integrity, responsibility, self-command, clear architecture, maintainable work and knowledge
                that can be applied in everyday life. This headquarters records an evolving personal direction and body
                of work, without claiming credentials or achievements that have not been established.
              </p>

              <figure className="mt-9 border-l border-[#c7a76b] pl-6">
                <Eyebrow>GUIDING PHILOSOPHY</Eyebrow>
                <blockquote className="space-y-2 font-serif text-xl leading-8 text-[#e8e3d8]">
                  <p>“My richness is life, not money.”</p>
                  <p>“My greatest authority is self-command.”</p>
                </blockquote>
                <figcaption className="mt-3 max-w-xl text-xs leading-6 text-[#aaa69c]">
                  “My identity is not something I announce to the world. It is something my decisions demonstrate over
                  time.”
                </figcaption>
              </figure>

              <div className="mt-8 flex flex-wrap gap-2 font-mono text-[9px] tracking-[.14em] text-[#d0ccc4]">
                {[['VISION', '#vision'], ['MISSION', '#mission'], ['CORE VALUES', '#values'], ['COMMITMENTS', '#commitments']].map(
                  ([label, href]) => (
                    <a key={label} href={href} className="border border-white/20 px-4 py-2.5 transition hover:border-[#c7a76b] hover:text-[#c7a76b]">
                      {label}
                    </a>
                  ),
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────────────────────── DIRECTION ───────────────────────── */}
        <section id="direction" className="scroll-mt-[64px] border-b border-white/12 bg-[#0b0d10]">
          <div className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
            <Chapter index="02" title="VISION & MISSION" />
            <div className="grid gap-4 lg:grid-cols-2">
              <Reveal>
                <article id="vision" className="scroll-mt-[92px] relative flex h-full flex-col justify-between overflow-hidden border border-white/15 bg-[#0f1114] p-7 sm:p-10">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(199,167,107,.13),transparent_55%)]" aria-hidden="true" />
                  <div className="relative">
                    <Eyebrow>MY VISION</Eyebrow>
                    <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.6rem)] leading-[1.02] tracking-[-.03em]">
                      Build what creates
                      <br />
                      <span className="text-[#c7a76b]">lasting value.</span>
                    </h2>
                    <p className="mt-6 max-w-lg text-sm leading-7 text-[#b5b1a8]">
                      Establish a long-term direction focused on independent capabilities, useful technologies, meaningful
                      digital infrastructure, knowledge and responsible innovation.
                    </p>
                  </div>
                  <p className="relative mt-10 font-mono text-[9px] tracking-[.2em] text-[#8b867c]">LONG-TERM / MEASURABLE / HONEST</p>
                </article>
              </Reveal>

              <Reveal delay={0.08}>
                <article id="mission" className="scroll-mt-[92px] flex h-full flex-col justify-between border border-white/15 bg-[#0f1114] p-7 sm:p-10">
                  <div>
                    <Eyebrow>MY MISSION</Eyebrow>
                    <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.6rem)] leading-[1.02] tracking-[-.03em]">
                      Turn knowledge
                      <br />
                      into <span className="text-[#c7a76b]">capability.</span>
                    </h2>
                    <ul className="mt-7 space-y-3.5">
                      {[
                        'Develop knowledge into practical capabilities.',
                        'Transform ideas into structured projects.',
                        'Build reliable digital systems.',
                        'Apply discipline and accountability to everyday decisions.',
                        'Use technology responsibly to solve real problems.',
                        'Create opportunities through learning, development and meaningful work.',
                      ].map((item, index) => (
                        <li key={item} className="flex gap-4 border-b border-white/8 pb-3.5 text-sm leading-6 text-[#b5b1a8]">
                          <span className="font-mono text-[9px] text-[#c7a76b]">{String(index + 1).padStart(2, '0')}</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ───────────────────────── VALUES ───────────────────────── */}
        <section id="values" className="scroll-mt-[64px] border-b border-white/12">
          <div className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
            <Reveal>
              <Chapter index="03" title="CORE VALUES" />
              <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
                <h2 className="max-w-2xl font-serif text-[clamp(2rem,3.6vw,3.6rem)] leading-[1.04] tracking-[-.03em]">
                  Principles that govern the work — not words on a wall.
                </h2>
                <span className="font-mono text-[10px] tracking-[.2em] text-[#8b867c]">01 — 10</span>
              </div>
            </Reveal>
            <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2 xl:grid-cols-5">
              {values.map(([number, title, description], index) => (
                <Reveal key={number} delay={(index % 5) * 0.05}>
                  <article className="group border-t border-white/20 py-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-[9px] tracking-[.16em] text-[#c7a76b]">{number}</span>
                      <span className="h-px flex-1 translate-x-2 bg-white/10 transition-transform duration-500 group-hover:translate-x-0 group-hover:bg-[#c7a76b]/40" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 font-mono text-[10px] font-bold tracking-[.16em]">{title}</h3>
                    <p className="mt-2 text-[11px] leading-5 text-[#aaa69c]">{description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────────────────── COMMITMENTS ───────────────────────── */}
        <section id="commitments" className="scroll-mt-[64px] border-b border-white/12 bg-[#0b0d10]">
          <div className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
            <Reveal>
              <Chapter index="04" title="COMMITMENTS" />
              <h2 className="mb-10 max-w-3xl font-serif text-[clamp(2rem,3.6vw,3.6rem)] leading-[1.04] tracking-[-.03em]">
                Standards for continuous work.
              </h2>
            </Reveal>
            <ol className="grid gap-x-10 gap-y-0 lg:grid-cols-2">
              {commitments.map((item, index) => (
                <Reveal key={item} delay={(index % 2) * 0.05}>
                  <li className="flex items-baseline gap-5 border-b border-white/12 py-4">
                    <span className="font-mono text-[10px] tracking-[.14em] text-[#c7a76b]">{String(index + 1).padStart(2, '0')}</span>
                    <span className="text-[13px] leading-6 text-[#d0ccc4]">{item}</span>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────────────────────── STUDIO ───────────────────────── */}
        <section id="studio" className="scroll-mt-[64px] border-b border-white/12">
          <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)]">
            <aside className="border-b border-white/12 bg-[#0a0b0d] px-5 py-6 sm:px-8 lg:min-h-full lg:border-b-0 lg:border-r lg:px-7 lg:py-9">
              <Chapter index="05" title="DIGITAL STUDIO" />
              <h2 className="font-serif text-xl text-white">Project directory</h2>
              <div className="mt-5 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible">
                {categories.map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      setActiveCategory(label);
                      setSelectedProject(null);
                    }}
                    className={
                      'flex shrink-0 items-center gap-3 border-l-2 px-3 py-3 text-left font-mono text-[10px] tracking-[.1em] transition lg:w-full ' +
                      (activeCategory === label
                        ? 'border-[#c7a76b] bg-white/[.06] text-white'
                        : 'border-transparent text-[#b5b1a8] hover:bg-white/[.04] hover:text-white')
                    }
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
              <div className="mt-7 hidden border-t border-white/12 pt-5 lg:block">
                <p className="font-mono text-[8px] tracking-[.2em] text-[#c7a76b]">BUILD · INNOVATE · EMPOWER</p>
                <p className="mt-3 text-[11px] leading-5 text-[#8b867c]">
                  Scope and status are stated only where they are verified.
                </p>
              </div>
            </aside>

            <div className="min-w-0">
              {!selectedProject ? (
                <>
                  <Reveal>
                    <div className="relative overflow-hidden border-b border-white/12 px-5 py-12 sm:px-8 lg:px-11 lg:py-16">
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_40%,rgba(199,167,107,.14),transparent_48%),linear-gradient(90deg,#0a0b0d_0%,#111317_62%,#090a0c_100%)]" aria-hidden="true" />
                      <div className="relative max-w-[680px]">
                        <p className="font-mono text-[9px] tracking-[.2em] text-[#c7c2b8]">
                          OMAR EL IMARATH <span className="text-[#c7a76b]">/</span> DIGITAL STUDIO
                        </p>
                        <h2 className="mt-5 font-serif text-[clamp(2.8rem,5.4vw,5rem)] leading-[.94] tracking-[-.04em]">
                          Engineering
                          <br />
                          <span className="text-[#c5c2bb]">with Purpose.</span>
                        </h2>
                        <p className="mt-6 max-w-lg text-sm leading-7 text-[#c1beb7]">
                          Turning ideas into intelligent, secure and scalable solutions for a more capable digital future.
                        </p>
                        <a
                          href="#featured-projects"
                          className="mt-7 inline-flex items-center gap-3 border border-white/55 px-4 py-2.5 font-mono text-[9px] tracking-[.14em] transition hover:border-[#c7a76b] hover:text-[#e3c78f]"
                        >
                          EXPLORE ALL PROJECTS <ArrowRight size={13} />
                        </a>
                      </div>
                    </div>
                  </Reveal>

                  <div id="featured-projects" className="scroll-mt-[80px] px-5 py-9 sm:px-8 lg:px-11">
                    <div className="mb-6 flex items-center gap-4">
                      <h2 className="font-serif text-xl text-white">Selected work</h2>
                      <span className="h-px flex-1 bg-white/15" />
                      <span className="font-mono text-[9px] tracking-[.16em] text-[#c7c2b8]">
                        {String(filteredProjects.length).padStart(2, '0')} PROJECTS
                      </span>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                      {filteredProjects.map((project, index) => (
                        <Reveal key={project.id} delay={index * 0.06}>
                          <article className="group min-w-0 border border-white/18 bg-[#101216] transition hover:border-[#c7a76b]/60">
                            <ProjectVisual type={project.visual} />
                            <div className="p-5">
                              <div className="flex items-center justify-between gap-3">
                                <p className="font-mono text-[8px] tracking-[.18em] text-[#c7a76b]">{project.category.toUpperCase()}</p>
                                <p className="font-mono text-[8px] tracking-[.14em] text-[#8b867c]">{project.status.toUpperCase()}</p>
                              </div>
                              <h3 className="mt-3 font-serif text-2xl text-white">{project.title}</h3>
                              <p className="mt-1 text-[10px] tracking-[.06em] text-[#d0ccc4]">{project.subtitle}</p>
                              <p className="mt-4 min-h-[60px] text-[11px] leading-5 text-[#aaa69c]">{project.description}</p>
                              <button
                                type="button"
                                onClick={() => openProject(project)}
                                className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] tracking-[.14em] text-[#e7e1d5] transition hover:text-[#d7b979]"
                              >
                                LEARN MORE <ArrowRight size={13} />
                              </button>
                            </div>
                          </article>
                        </Reveal>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 px-5 pb-10 sm:px-8 lg:grid-cols-2 lg:px-11">
                    <Reveal>
                      <section className="h-full border border-white/18 bg-[#0e1013] p-6">
                        <div className="mb-6 flex items-center gap-4">
                          <h3 className="font-mono text-[10px] tracking-[.18em] text-white">METHODOLOGY</h3>
                          <span className="h-px flex-1 bg-white/15" />
                        </div>
                        <div className="grid grid-cols-4 gap-2 text-center">
                          {[
                            ['Define', 'The Goal', Compass],
                            ['Plan', 'The Strategy', Layers3],
                            ['Build', 'The Solution', Workflow],
                            ['Scale', 'For Impact', ArrowUpRight],
                          ].map(([a, b, Icon], index) => {
                            const StepIcon = Icon as React.ComponentType<{ size?: number }>;
                            return (
                              <div key={a as string} className="min-w-0">
                                <div className="mx-auto mb-3 grid h-10 w-10 place-items-center border border-[#c7a76b]/40 text-[#d7c39a]">
                                  <StepIcon size={19} />
                                </div>
                                <p className="font-mono text-[9px] text-[#e5e1d8]">
                                  {index + 1}. {a as string}
                                </p>
                                <p className="mt-1 font-mono text-[8px] tracking-[.1em] text-[#9f9b92]">{b as string}</p>
                              </div>
                            );
                          })}
                        </div>
                      </section>
                    </Reveal>
                    <Reveal delay={0.08}>
                      <section className="h-full border border-white/18 bg-[#0e1013] p-6">
                        <div className="mb-6 flex items-center gap-4">
                          <h3 className="font-mono text-[10px] tracking-[.18em] text-white">TECHNOLOGY STACK</h3>
                          <span className="h-px flex-1 bg-white/15" />
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-center sm:grid-cols-6">
                          {[
                            ['Android', Smartphone],
                            ['React', Code2],
                            ['Node.js', Terminal],
                            ['Cloudflare', Cloud],
                            ['TypeScript', Code2],
                            ['Linux', Layers3],
                          ].map(([label, Icon]) => {
                            const TechnologyIcon = Icon as React.ComponentType<{ size?: number }>;
                            return (
                              <div key={label as string} className="min-w-0 border-r border-white/10 last:border-0">
                                <TechnologyIcon size={21} />
                                <p className="mt-2 font-mono text-[9px] text-[#d4d0c8]">{label as string}</p>
                              </div>
                            );
                          })}
                        </div>
                      </section>
                    </Reveal>
                  </div>
                </>
              ) : (
                <section className="min-w-0">
                  <div className="relative overflow-hidden border-b border-white/15 bg-[radial-gradient(ellipse_at_80%_25%,rgba(199,167,107,.16),transparent_48%),linear-gradient(100deg,#08090b,#15171b)] px-5 py-12 sm:px-8 lg:px-11 lg:py-16">
                    <div className="mb-8 flex flex-wrap items-center gap-2 font-mono text-[9px] tracking-[.16em] text-[#d2cec5]">
                      <button type="button" onClick={() => setSelectedProject(null)} className="transition hover:text-[#d7b979]">
                        DIGITAL STUDIO
                      </button>
                      <span>/</span>
                      <span>SELECTED WORK</span>
                      <span>/</span>
                      <span>{selectedProject.title}</span>
                    </div>
                    <div className="grid items-center gap-8 lg:grid-cols-[1fr_.8fr]">
                      <div>
                        <h2 className="font-serif text-[clamp(3rem,6vw,6rem)] leading-[.9] tracking-[-.035em]">{selectedProject.title}</h2>
                        <p className="mt-4 font-serif text-xl text-[#c7c3bb]">{selectedProject.subtitle}</p>
                        <p className="mt-6 max-w-xl text-sm leading-7 text-[#c3bfb7]">{selectedProject.description}</p>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(null)}
                          className="mt-7 inline-flex items-center gap-2 border border-white/50 px-4 py-2.5 font-mono text-[9px] tracking-[.14em] transition hover:border-[#c7a76b] hover:text-[#c7a76b]"
                        >
                          <ArrowLeft size={13} /> BACK TO SELECTED BUILDS
                        </button>
                      </div>
                      <div className="hidden lg:block">
                        <ProjectVisual type={selectedProject.visual} />
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 border-b border-white/15 sm:grid-cols-3">
                    {[
                      ['PROJECT', selectedProject.title],
                      ['PLATFORM', selectedProject.platform],
                      ['FOCUS', selectedProject.focus],
                    ].map(([label, value]) => (
                      <div key={label} className="flex items-center gap-3 border-b border-white/10 px-5 py-4 last:border-0 sm:border-b-0 sm:border-r sm:px-7">
                        <span className="font-mono text-[8px] tracking-[.16em] text-[#c7a76b]">{label}</span>
                        <span className="text-xs text-[#e2ded5]">{value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-7 xl:grid-cols-4">
                    {[
                      ['Project Overview', selectedProject.overview],
                      ['Architecture', selectedProject.architecture],
                      ['Security Considerations', selectedProject.security],
                      ['Development Status', selectedProject.status],
                    ].map(([title, copy]) => (
                      <article key={title} className="min-w-0 border border-white/18 bg-[#101216] p-5">
                        <h3 className="font-serif text-lg">{title}</h3>
                        <div className="my-3 h-px w-10 bg-[#c7a76b]" />
                        <p className="text-[11px] leading-5 text-[#b8b4ac]">{copy}</p>
                      </article>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </section>

        {/* ───────────────────────── SOLUTIONS ───────────────────────── */}
        <section id="solutions" className="scroll-mt-[64px] border-b border-white/12">
          <div className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
            <Reveal>
              <Chapter index="06" title="OEI SOLUTIONS" />
              <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
                <h2 className="font-serif text-[clamp(2.2rem,4vw,4rem)] leading-[1.02] tracking-[-.03em]">
                  Practical systems.
                  <br />
                  <span className="text-[#c7a76b]">Clear purpose.</span>
                </h2>
                <p className="max-w-xl text-sm leading-7 text-[#aaa69c]">
                  A space for technical solutions and digital initiatives. Project scope and availability are described
                  only where verified.
                </p>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                ['Digital Infrastructure', 'Web platforms, deployment architecture and system operations.'],
                ['Security & Privacy', 'Privacy-aware application design and network security exploration.'],
                ['Software Development', 'Application interfaces, maintainable code and technical documentation.'],
              ].map(([title, copy], index) => (
                <Reveal key={title} delay={index * 0.06}>
                  <article className="group h-full border border-white/18 bg-[#101216] p-7 transition hover:border-[#c7a76b]/55">
                    <span className="font-mono text-[9px] tracking-[.16em] text-[#c7a76b]">{String(index + 1).padStart(2, '0')}</span>
                    <h3 className="mt-4 font-serif text-2xl leading-tight">{title}</h3>
                    <p className="mt-3 text-xs leading-6 text-[#aaa69c]">{copy}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────────────────── STATEMENT BAND ───────────────────────── */}
        <section ref={bandRef} className="band relative isolate overflow-hidden border-b border-white/12 bg-[#07080a] py-24 sm:py-32">
          <div className="band-glow absolute inset-0" aria-hidden="true" />
          <div className="absolute inset-0 grid-paper opacity-40" aria-hidden="true" />
          <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
            <p className="band-line-slow font-mono text-[9px] tracking-[.24em] text-[#8b867c]">07 — THE WORKING IDEA</p>
            <h2 className="mt-8 font-serif text-[clamp(2.6rem,8.4vw,8.4rem)] leading-[.9] tracking-[-.045em] text-[#f7f5f0]">
              <span className="band-line block">IT FILLS THE GAPS.</span>
              <span className="band-line-fast block text-[#c7a76b]">YOU HOLD THE PEN.</span>
            </h2>
            <p className="band-line-slow mt-10 max-w-xl text-sm leading-7 text-[#b5b1a8]">
              The agent desk in this headquarters does the reading, structuring and drafting. Every decision, promise
              and external action stays with the founder — that is the point of the desk, not a limitation of it.
            </p>
            <p className="mt-8 font-mono text-[9px] tracking-[.18em] text-[#6f6b63]">
              * GROUNDED IN APPROVED KNOWLEDGE · FOUNDER RETAINS APPROVAL AUTHORITY
            </p>
          </div>
        </section>

        {/* ───────────────────────── AGENT DESK ───────────────────────── */}
        <section id="agent" className="scroll-mt-[64px] border-b border-white/12 bg-[#0b0d10]">
          {/* Compatibility anchors for links published before the rename. */}
          <span id="aiden-office" className="scroll-mt-[64px]" aria-hidden="true" />
          <span id="aiden" className="scroll-mt-[64px]" aria-hidden="true" />
          <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
            <Reveal>
              <Chapter index="08" title="AGENT DESK" />
              <div className="grid gap-8 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
                <div>
                  <Eyebrow>OMARELIMARATH SUPER AGENT</Eyebrow>
                  <h2 className="font-serif text-[clamp(2.6rem,5.6vw,5.6rem)] leading-[.92] tracking-[-.04em]">
                    A second mind
                    <br />
                    <span className="text-[#c7a76b]">for the work.</span>
                  </h2>
                  <p className="mt-6 max-w-xl text-sm leading-7 text-[#b5b1a8]">
                    The desk reads approved knowledge, classifies the request, builds a sequence, answers from that
                    knowledge only, and checks its own answer before handing it back. It prepares; it never acts on your
                    behalf.
                  </p>
                </div>
                <dl className="border-t border-white/12">
                  {[
                    ['KNOWLEDGE ENTRIES', '14 approved'],
                    ['WORKING STAGES', 'parse · retrieve · plan · synthesise · verify'],
                    ['EXECUTION RIGHTS', 'none — founder approval only'],
                    ['OUTPUT', 'dossier: objective, findings, sequence, verdict'],
                  ].map(([label, value]) => (
                    <div key={label} className="flex flex-col gap-1 border-b border-white/12 py-3 sm:flex-row sm:items-baseline sm:gap-5">
                      <dt className="w-44 shrink-0 font-mono text-[9px] tracking-[.16em] text-[#c7a76b]">{label}</dt>
                      <dd className="font-mono text-[10px] leading-5 text-[#c6c2b9]">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="mt-10">
              <SuperAgent />
            </Reveal>

            <p className="mt-6 font-mono text-[9px] leading-5 tracking-[.12em] text-[#6f6b63]">
              THE DESK IS PART OF THIS SITE AND NOT A SEPARATE PRODUCT. IT HAS NO ACCOUNT ACCESS, NO PAYMENT ABILITY AND
              NO WRITE ACCESS TO ANY SYSTEM.
            </p>
          </div>
        </section>

        {/* ───────────────────────── KNOWLEDGE ───────────────────────── */}
        <section id="knowledge" className="scroll-mt-[64px] border-b border-white/12">
          <div className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
            <Reveal>
              <Chapter index="09" title="KNOWLEDGE" />
              <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr]">
                <h2 className="font-serif text-[clamp(2.2rem,4vw,4rem)] leading-[1.02] tracking-[-.03em]">
                  Learn. Question.
                  <br />
                  <span className="text-[#c7a76b]">Apply.</span>
                </h2>
                <div>
                  <p className="text-base leading-8 text-[#d0ccc4]">
                    Knowledge is treated as an active process: gather information, examine its source, distinguish
                    evidence from assumption and translate useful understanding into practical work.
                  </p>
                  <div className="mt-8 grid gap-6 sm:grid-cols-3">
                    {[
                      ['RESEARCH', 'Source-aware inquiry'],
                      ['DOCUMENTATION', 'Structured knowledge'],
                      ['APPLICATION', 'Practical experimentation'],
                    ].map(([title, copy], index) => (
                      <Reveal key={title} delay={index * 0.06}>
                        <div className="border-t border-[#c7a76b]/45 pt-4">
                          <p className="font-mono text-[9px] tracking-[.18em] text-[#c7a76b]">{title}</p>
                          <p className="mt-2 text-xs text-[#d0ccc4]">{copy}</p>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────────────────────── CONTACT ───────────────────────── */}
        <section id="contact" className="scroll-mt-[64px] border-b border-white/12 bg-[#0b0d10]">
          <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-end lg:px-12 lg:py-20">
            <Reveal>
              <Eyebrow>OFFICIAL CONTACT</Eyebrow>
              <h2 className="font-serif text-[clamp(2.2rem,4.4vw,4.4rem)] leading-[1.02] tracking-[-.03em]">
                Correspondence with
                <br />
                <span className="text-[#c7a76b]">purpose and clarity.</span>
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-[#aaa69c]">
                For project enquiries, technical discussions and professional correspondence. The agent desk can prepare a
                draft for you to review and send — it never sends on your behalf.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-3 border border-[#c7a76b] bg-[#c7a76b] px-5 py-3 font-mono text-[10px] tracking-[.14em] text-[#17140e] transition hover:bg-[#d7bb84]"
                >
                  EMAIL <Mail size={14} />
                </a>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 border border-white/25 px-5 py-3 font-mono text-[10px] tracking-[.14em] transition hover:border-[#c7a76b]"
                >
                  LINKEDIN <Linkedin size={14} />
                </a>
                <a
                  href={gitlab}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 border border-white/25 px-5 py-3 font-mono text-[10px] tracking-[.14em] transition hover:border-[#c7a76b]"
                >
                  GITLAB <GitBranch size={14} />
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="flex flex-col justify-between gap-3 px-5 py-7 font-mono text-[9px] tracking-[.14em] text-[#817d75] sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <span>OMARELIMARATH — DIGITAL HEADQUARTERS</span>
        <span className="flex items-center gap-2">
          <CheckCircle2 size={11} className="text-[#c7a76b]" aria-hidden="true" />
          AGENT DESK ONLINE
        </span>
        <span>© {new Date().getFullYear()} OMARELIMARATH</span>
      </footer>
    </div>
  );
}
