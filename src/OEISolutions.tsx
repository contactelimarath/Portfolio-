import React, { useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, CheckCircle2, Cloud,
  Code2, Compass, Github, Layers3, Linkedin, Mail, Menu, Network,
  Search, ShieldCheck, Smartphone, Terminal, Workflow, X
} from 'lucide-react';
import AidenChat from './aiden/AidenChat';

const email = 'contact.elimarath@gmail.com';
const linkedin = 'https://www.linkedin.com/in/omar-el-imarath-943537194/';
const github = 'https://github.com/contactelimarath';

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
  visual: 'vpn' | 'aiden' | 'systems';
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
    id: 'aiden',
    category: 'Web & Systems',
    title: 'AIDEN OPERATIONAL ASSISTANT',
    subtitle: 'Organise. Analyse. Coordinate.',
    description: 'A founder-configured operational support concept for structured planning, technical work, documentation and coordination.',
    platform: 'Digital Headquarters',
    focus: 'Operational assistance',
    status: 'Configured role',
    tags: ['Operations', 'Documentation', 'Coordination'],
    visual: 'aiden',
    overview: 'Aiden is the Operational Assistant configured to support the founder’s direction. The founder retains principal authority and approves consequential decisions.',
    architecture: 'The operating model is organised around defined tasks, verified information, clear hand-offs and human approval. Only connected and tested functions are represented as available.',
    security: 'Aiden does not independently authorise consequential financial, external or infrastructure actions. Access and execution remain subject to the founder’s direction and the permissions of connected systems.',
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

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [
    ['HOME', '#home'],
    ['FOUNDER', '#biography'],
    ['DIGITAL STUDIO', '#studio'],
    ['OEI SOLUTIONS', '#solutions'],
    ['AIDEN OFFICE', '#aiden-office'],
    ['CONTACT', '#contact'],
  ];
  // Hands the visitor straight to the live AIDEN panel and puts the caret in the input.
  const contactAiden = () => {
    setMenuOpen(false);
    document.getElementById('aiden-office')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.dispatchEvent(new CustomEvent('aiden:focus'));
  };
  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-[#08090a]/95 backdrop-blur-xl">
      <div className="flex min-h-[70px] items-center justify-between gap-3 px-5 sm:px-8 xl:px-12">
        <a href="#home" className="shrink-0 font-serif text-[15px] tracking-[.015em] text-[#f4f1e9] sm:text-[22px] xl:text-[27px]">OMARELIMARATH</a>
        <nav aria-label="Main navigation" className="hidden h-[70px] items-center gap-3 lg:flex xl:gap-6">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="flex h-full items-center border-b-2 border-transparent px-1 text-[11px] font-semibold tracking-wide text-[#e5e2dc] transition hover:border-[#c7a76b] hover:text-white">{label}</a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button type="button" onClick={contactAiden} className="inline-flex items-center border border-[#c7a76b]/70 px-2 py-2 text-[9px] font-bold tracking-[.08em] text-[#e3c78f] transition hover:border-[#c7a76b] hover:bg-[#c7a76b]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a76b] sm:px-3.5 sm:text-[10px] sm:tracking-[.12em]">
            CONTACT AIDEN
          </button>
          <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} className="grid h-10 w-10 place-items-center border border-white/25 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a76b] lg:hidden">
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav aria-label="Mobile navigation" className="grid grid-cols-2 border-t border-white/15 bg-[#0d0e10] p-3 lg:hidden">
          {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="px-4 py-4 text-xs font-semibold tracking-wide text-[#e6e2d8] hover:bg-white/5">{label}</a>)}
        </nav>
      )}
    </header>
  );
}

function ProjectVisual({ type }: { type: Project['visual'] }) {
  if (type === 'vpn') {
    return <div className="project-visual relative flex h-full min-h-[126px] items-center justify-center overflow-hidden bg-[#101317]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,rgba(181,178,166,.22),transparent_48%)]" />
      <div className="relative flex h-[104px] w-[66px] -rotate-[13deg] items-center justify-center rounded-[15px] border border-[#aaa9a2]/70 bg-[#090a0c] shadow-2xl">
        <div className="flex h-12 w-12 items-center justify-center border border-[#ddd9cf]/80 text-[#e5e1d8]"><ShieldCheck size={30} /></div>
        <span className="absolute bottom-3 text-[8px] tracking-widest text-white">OEI-VPN</span>
      </div>
      <div className="absolute right-[12%] h-24 w-24 rounded-full border border-white/10" />
      <div className="absolute right-[6%] h-36 w-36 rounded-full border border-white/10" />
    </div>;
  }
  if (type === 'aiden') {
    return <div className="project-visual relative flex h-full min-h-[126px] items-center justify-center overflow-hidden bg-[#111317]">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(199,167,107,.16),transparent_55%)]" />
      <div className="relative w-[78%] border border-white/25 bg-[#090b0e] p-3 shadow-2xl">
        <div className="mb-3 flex items-center justify-between border-b border-white/15 pb-2"><span className="text-[8px] tracking-[.2em] text-[#c7a76b]">OPERATIONAL DESK</span><span className="h-1.5 w-1.5 rounded-full bg-[#c7a76b]" /></div>
        <div className="font-serif text-2xl text-white">AIDEN</div>
        <div className="mt-2 grid grid-cols-3 gap-2"><span className="h-7 border border-white/10 bg-white/[.04]" /><span className="h-7 border border-white/10 bg-white/[.04]" /><span className="h-7 border border-white/10 bg-white/[.04]" /></div>
      </div>
    </div>;
  }
  return <div className="project-visual relative flex h-full min-h-[126px] items-center justify-center overflow-hidden bg-[#111317]">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(199,167,107,.16),transparent_58%)]" />
    <div className="relative w-[82%] border border-white/20 bg-[#080a0d] p-3 shadow-2xl">
      <div className="mb-2 flex gap-1"><i className="h-1.5 w-1.5 rounded-full bg-white/50" /><i className="h-1.5 w-1.5 rounded-full bg-white/30" /><i className="h-1.5 w-1.5 rounded-full bg-white/20" /></div>
      {['const headquarters = createSystem();', 'architecture.verify();', 'deploy.withApproval();'].map(line => <p key={line} className="py-1 font-mono text-[8px] text-[#c7c2b7]">{line}</p>)}
    </div>
  </div>;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-[9px] font-bold tracking-[.22em] text-[#c7a76b]">{children}</p>;
}

export default function OEISolutions() {
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const filteredProjects = useMemo(() => activeCategory === 'All Projects' ? projects : projects.filter(project => project.category === activeCategory || (activeCategory === 'Open Source' && project.id !== 'aiden') || (activeCategory === 'Cloud Solutions' && project.id === 'digital-systems')), [activeCategory]);

  const openProject = (project: Project) => {
    setSelectedProject(project);
    document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#08090a] text-[#f2f0eb] selection:bg-[#c7a76b] selection:text-[#111]">
      <Header />
      <main>
        <section id="home" className="border-b border-white/20">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1.03fr_.97fr] lg:px-12 lg:py-16">
            <div className="relative z-10">
              <div className="mb-7 flex items-center gap-3 text-[10px] tracking-[.2em] text-[#d4d0c7]"><span>OFFICIAL DIGITAL HEADQUARTERS</span><span className="h-px w-20 bg-white/40" /><span>EST. BY OMAR EL IMARATH</span></div>
              <p className="mb-3 text-[10px] tracking-[.22em] text-[#c7a76b]">FOUNDER-LED DIGITAL HEADQUARTERS</p>
              <h1 className="max-w-3xl font-serif text-[clamp(3.25rem,6.3vw,6.7rem)] leading-[.91] tracking-[-.045em] text-[#f7f5f0]">OMAR EL<br /><span className="text-[#c7c4bd]">IMARATH</span></h1>
              <p className="mt-4 text-[clamp(1.15rem,2.2vw,2rem)] font-serif tracking-[.08em] text-[#c7a76b]">DIGITAL HEADQUARTERS</p>
              <div className="mt-6 border-y border-white/20 py-4"><p className="text-[9px] tracking-[.22em] text-[#aaa69c]">VIRTUAL EXECUTIVE OFFICE</p><p className="mt-2 font-serif text-2xl leading-tight text-white sm:text-3xl">AIDEN <span className="text-[#c7a76b]">OPERATIONAL ASSISTANT</span></p><p className="mt-2 text-xs tracking-wide text-[#c1beb7]">Founder-configured Virtual Assistant</p></div>
              <p className="mt-6 max-w-xl text-sm leading-7 text-[#c1beb7] sm:text-base">A digital headquarters for the founder’s direction, principles, commitments, projects and operational office.</p>
              <div className="mt-7 flex flex-wrap gap-3"><a href="#biography" className="inline-flex items-center gap-4 border border-[#c7a76b] bg-[#c7a76b] px-5 py-3 text-[10px] font-bold tracking-[.12em] text-[#111]">FOUNDER PROFILE <ArrowRight size={15} /></a><a href="#studio" className="inline-flex items-center gap-4 border border-white/70 px-5 py-3 text-[10px] font-bold tracking-[.12em] transition hover:border-[#c7a76b] hover:text-[#e3c78f]">DIGITAL STUDIO <ArrowRight size={15} /></a></div>
            </div>
            <div className="relative mx-auto w-full max-w-[760px]">
              <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-[#c7a76b]/10 blur-3xl" />
              <div className="relative min-h-[260px] overflow-hidden border border-white/15 bg-[#101216] p-5 sm:min-h-[330px] sm:p-8">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(199,167,107,.16),transparent_55%),linear-gradient(120deg,#08090b,#17191d_65%,#090a0c)]" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-white/25" />
                <div className="relative ml-auto flex min-h-[220px] w-[90%] items-center justify-center sm:min-h-[280px]">
                  <div className="absolute bottom-5 left-0 right-0 h-3 rotate-[-2deg] border border-white/20 bg-[#24262a] shadow-xl" />
                  <div className="relative z-10 w-[78%] -rotate-[2deg] border-[7px] border-[#33363a] bg-[#050608] p-2 shadow-2xl sm:border-[10px] sm:p-4">
                    <div className="flex aspect-[16/9] flex-col items-center justify-center border border-[#c7a76b]/30 bg-[radial-gradient(ellipse_at_center,#29251e_0%,#0c0e11_70%)]">
                      <span className="font-serif text-xl tracking-[.08em] text-[#e8e2d7] sm:text-3xl">AIDEN</span>
                      <span className="mt-2 text-center text-[9px] font-semibold tracking-[.16em] text-[#c7a76b] sm:text-xs">OPERATIONAL ASSISTANT</span>
                      <span className="mt-2 text-[7px] tracking-[.2em] text-[#c1beb7] sm:text-[9px]">VIRTUAL EXECUTIVE OFFICE</span>
                    </div>
                  </div>
                  <div className="absolute right-[2%] top-2 h-24 w-24 rounded-full border border-white/10 sm:h-36 sm:w-36" />
                  <div className="absolute left-[3%] top-5 h-20 w-20 rounded-full border border-[#c7a76b]/20 sm:h-28 sm:w-28" />
                </div>
                <div className="absolute bottom-5 left-5 flex items-center gap-3 text-[8px] tracking-[.2em] text-[#9e9a90] sm:left-8 sm:bottom-8"><span className="h-px w-8 bg-[#c7a76b]" /> DIGITAL STUDIO / SYSTEMS & SECURITY</div>
              </div>
            </div>
          </div>
        </section>

        <section id="studio" className="scroll-mt-[70px]">
          <div className="grid grid-cols-1 lg:grid-cols-[230px_minmax(0,1fr)]">
            <aside className="border-b border-white/20 bg-[#0a0b0d] px-5 py-5 sm:px-8 lg:min-h-full lg:border-b-0 lg:border-r lg:px-7 lg:py-9">
              <div className="mb-4 flex items-center justify-between lg:block"><h2 className="font-serif text-lg">Digital Studio</h2><span className="text-[8px] tracking-[.2em] text-[#8e8a80] lg:mt-3 lg:block">PROJECT DIRECTORY</span></div>
              <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible">
                {categories.map(({ label, icon: Icon }) => (
                  <button key={label} type="button" onClick={() => { setActiveCategory(label); setSelectedProject(null); }} className={'flex shrink-0 items-center gap-3 border-l-2 px-3 py-3 text-left text-[10px] transition lg:w-full ' + (activeCategory === label ? 'border-[#c7a76b] bg-white/[.07] text-white' : 'border-transparent text-[#b5b1a8] hover:bg-white/[.04] hover:text-white')}>
                    <Icon size={17} /><span>{label}</span>
                  </button>
                ))}
              </div>
              <div className="mt-6 hidden border-t border-white/20 pt-5 lg:block"><p className="text-[8px] font-bold tracking-[.18em] text-[#c7a76b]">BUILD · INNOVATE · EMPOWER</p></div>
            </aside>

            <div className="min-w-0">
              {!selectedProject ? (
                <>
                  <div className="relative min-h-[285px] overflow-hidden border-b border-white/15 px-5 py-10 sm:px-8 lg:min-h-[315px] lg:px-11 lg:py-12">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_50%,rgba(199,167,107,.15),transparent_45%),linear-gradient(90deg,#0a0b0d_0%,#111317_62%,#090a0c_100%)]" />
                    <div className="relative max-w-[650px]">
                      <p className="text-[9px] tracking-[.18em] text-[#c7c2b8]">OMAR EL IMARATH <span className="text-[#c7a76b]">/</span> DIGITAL STUDIO</p>
                      <h2 className="mt-4 font-serif text-[clamp(2.9rem,5vw,5rem)] leading-[.92] tracking-[-.04em]">Engineering<br /><span className="text-[#c5c2bb]">with Purpose.</span></h2>
                      <p className="mt-5 max-w-lg text-sm leading-6 text-[#c1beb7]">Turning ideas into intelligent, secure and scalable solutions for a more capable digital future.</p>
                      <a href="#featured-projects" className="mt-5 inline-flex items-center gap-3 border border-white/65 px-4 py-2.5 text-[9px] font-bold tracking-wide hover:border-[#c7a76b]">EXPLORE ALL PROJECTS <ArrowRight size={14} /></a>
                    </div>
                    <div className="pointer-events-none absolute bottom-7 right-8 hidden w-[31%] border border-white/20 bg-[#090a0d]/80 p-4 xl:block"><div className="font-serif text-2xl text-[#e9e4d9]">OMARELIMARATH</div><div className="mt-2 text-[8px] tracking-[.2em] text-[#c7a76b]">DIGITAL STUDIO</div><div className="mt-5 flex gap-2"><span className="h-1 w-10 bg-[#c7a76b]" /><span className="h-1 w-5 bg-white/30" /><span className="h-1 w-3 bg-white/20" /></div></div>
                  </div>

                  <div id="featured-projects" className="scroll-mt-[80px] px-5 py-7 sm:px-8 lg:px-11">
                    <div className="mb-5 flex items-center justify-between gap-4"><h2 className="font-serif text-xl">Featured Projects</h2><span className="hidden h-px flex-1 bg-white/25 sm:block" /><span className="text-[9px] text-[#c7c2b8]">{filteredProjects.length} PROJECTS</span></div>
                    <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                      {filteredProjects.map(project => (
                        <article key={project.id} className="group min-w-0 border border-white/25 bg-[#101216] transition hover:border-[#c7a76b]/65">
                          <ProjectVisual type={project.visual} />
                          <div className="p-4">
                            <p className="text-[8px] tracking-[.18em] text-[#c7a76b]">{project.category.toUpperCase()}</p>
                            <h3 className="mt-2 font-serif text-lg text-white">{project.title}</h3>
                            <p className="mt-1 text-[10px] text-[#d0ccc4]">{project.subtitle}</p>
                            <p className="mt-3 min-h-[54px] text-[11px] leading-5 text-[#aaa69c]">{project.description}</p>
                            <button type="button" onClick={() => openProject(project)} className="mt-3 inline-flex items-center gap-2 text-[10px] font-semibold text-[#e7e1d5] hover:text-[#d7b979]">Learn More <ArrowRight size={13} /></button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 px-5 pb-8 sm:px-8 lg:grid-cols-2 lg:px-11">
                    <section className="border border-white/25 bg-[#0e1013] p-5 sm:p-6">
                      <div className="mb-5 flex items-center gap-4"><h3 className="text-sm font-semibold">Our Methodology</h3><span className="h-px flex-1 bg-white/20" /></div>
                      <div className="grid grid-cols-4 gap-2 text-center">
                        {['Define|The Goal', 'Plan|The Strategy', 'Build|The Solution', 'Scale|For Impact'].map((step, i) => {
                          const [a, b] = step.split('|');
                          return <div key={step} className="min-w-0"><div className="mx-auto mb-3 grid h-9 w-9 place-items-center border border-[#c7a76b]/45 text-[#d7c39a]">{i === 0 ? <Compass size={19} /> : i === 1 ? <Layers3 size={19} /> : i === 2 ? <Workflow size={19} /> : <ArrowUpRight size={19} />}</div><p className="text-[9px] text-[#e5e1d8]">{i + 1}. {a}</p><p className="mt-1 text-[8px] text-[#9f9b92]">{b}</p></div>;
                        })}
                      </div>
                    </section>
                    <section className="border border-white/25 bg-[#0e1013] p-5 sm:p-6">
                      <div className="mb-5 flex items-center gap-4"><h3 className="text-sm font-semibold">Technology Stack</h3><span className="h-px flex-1 bg-white/20" /></div>
                      <div className="grid grid-cols-3 gap-4 text-center sm:grid-cols-6">
                        {[['Android', Smartphone], ['React', Code2], ['Node.js', Terminal], ['Firebase', Network], ['Cloudflare', Cloud], ['Linux', Layers3]].map(([label, Icon]) => {
                          const TechnologyIcon = Icon as React.ComponentType<{size?:number}>;
                          return <div key={label as string} className="min-w-0 border-r border-white/15 last:border-0"><TechnologyIcon size={22} /><p className="mt-2 text-[9px] text-[#d4d0c8]">{label as string}</p></div>;
                        })}
                      </div>
                    </section>
                  </div>
                </>
              ) : (
                <section className="min-w-0">
                  <div className="relative overflow-hidden border-b border-white/20 bg-[radial-gradient(ellipse_at_80%_30%,rgba(199,167,107,.18),transparent_45%),linear-gradient(100deg,#08090b,#15171b)] px-5 py-10 sm:px-8 lg:px-11 lg:py-12">
                    <div className="mb-7 flex flex-wrap items-center gap-2 text-[9px] tracking-[.16em] text-[#d2cec5]"><button onClick={() => setSelectedProject(null)} className="hover:text-[#d7b979]">DIGITAL STUDIO</button><span>/</span><span>SELECTED WORK</span><span>/</span><span>{selectedProject.title}</span></div>
                    <div className="grid items-center gap-6 lg:grid-cols-[1fr_.8fr]">
                      <div><h2 className="font-serif text-[clamp(3.4rem,6vw,6rem)] leading-[.9]">{selectedProject.title}</h2><p className="mt-3 font-serif text-xl text-[#c7c3bb]">{selectedProject.subtitle}</p><p className="mt-6 max-w-xl text-sm leading-6 text-[#c3bfb7]">{selectedProject.description}</p><button onClick={() => setSelectedProject(null)} className="mt-6 inline-flex items-center gap-2 border border-white/60 px-4 py-2.5 text-[9px] font-semibold"><ArrowLeft size={14} /> BACK TO SELECTED BUILDS</button></div>
                      <div className="hidden lg:block"><ProjectVisual type={selectedProject.visual} /></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 border-b border-white/20 sm:grid-cols-3">
                    {[['PROJECT', selectedProject.title], ['PLATFORM', selectedProject.platform], ['FOCUS', selectedProject.focus]].map(([label, value]) => <div key={label} className="flex items-center gap-3 border-b border-white/15 px-5 py-4 last:border-0 sm:border-b-0 sm:border-r sm:px-7"><span className="text-[8px] tracking-[.16em] text-[#c7a76b]">{label}</span><span className="text-xs text-[#e2ded5]">{value}</span></div>)}
                  </div>
                  <div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-7 xl:grid-cols-4">
                    {[['Project Overview', selectedProject.overview], ['Architecture', selectedProject.architecture], ['Security Considerations', selectedProject.security], ['Development Status', selectedProject.status]].map(([title, copy]) => <article key={title} className="min-w-0 border border-white/25 bg-[#101216] p-5"><h3 className="font-serif text-lg">{title}</h3><div className="my-3 h-px w-10 bg-[#c7a76b]" /><p className="text-[11px] leading-5 text-[#b8b4ac]">{copy}</p></article>)}
                  </div>
                </section>
              )}
            </div>
          </div>
        </section>

        <section id="biography" className="scroll-mt-[70px] border-y border-white/20 bg-[#0d0f12]">
          <div className="mx-auto grid max-w-[1500px] items-center gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:px-12 lg:py-20">
            <div className="relative mx-auto w-full max-w-[420px] overflow-hidden border border-white/20 bg-[#101216] p-2">
              <img src="/assets/founder-full-length.webp" alt="Portrait of Omar El Imarath" className="h-[420px] w-full object-cover object-top sm:h-[520px]" loading="lazy" />
              <p className="border-t border-white/20 px-4 py-3 text-[9px] tracking-[.2em] text-[#c7a76b]">OMAR EL IMARATH / FOUNDER</p>
            </div>
            <div>
              <Eyebrow>FOUNDER / BIOGRAPHY</Eyebrow>
              <h2 className="font-serif text-4xl leading-tight sm:text-6xl">OMAR EL<br /><span className="text-[#c7a76b]">IMARATH</span></h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[#e0ddd5]">I work across software, Android security and digital systems—turning complex technical ideas into useful, dependable systems.</p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#aaa69c]">I am interested in the point where engineering, security and human needs meet. My approach is to understand the problem, build the smallest useful solution, test it honestly and improve it step by step.</p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#aaa69c]">I value clear architecture, maintainable code, privacy-conscious decisions and practical learning. This Digital Headquarters records the direction, principles, commitments and projects associated with that work.</p>
              <div className="mt-7 flex flex-wrap gap-3 text-[9px] tracking-[.14em] text-[#d0ccc4]">{[['VISION','#direction'],['MISSION','#direction'],['CORE VALUES','#values'],['COMMITMENTS','#commitments']].map(([label,href]) => <a key={label} href={href} className="border border-white/25 px-4 py-3 hover:border-[#c7a76b]">{label}</a>)}</div>
            </div>
          </div>
        </section>

        <section id="direction" className="scroll-mt-[70px] border-b border-white/20">
          <div className="mx-auto grid max-w-[1500px] gap-5 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-20">
            <article className="border border-white/20 bg-[#101216] p-6 sm:p-9"><Eyebrow>VISION</Eyebrow><h2 className="font-serif text-3xl leading-tight sm:text-4xl">Build what creates<br /><span className="text-[#c7a76b]">lasting value.</span></h2><p className="mt-5 text-sm leading-7 text-[#b5b1a8]">Establish a long-term direction focused on independent capabilities, useful technologies, meaningful digital infrastructure, knowledge and responsible innovation.</p></article>
            <article className="border border-white/20 bg-[#101216] p-6 sm:p-9"><Eyebrow>MISSION</Eyebrow><h2 className="font-serif text-3xl leading-tight sm:text-4xl">Turn knowledge<br />into <span className="text-[#c7a76b]">capability.</span></h2><ul className="mt-5 space-y-3 text-sm leading-6 text-[#b5b1a8]">{['Develop knowledge into practical capabilities.','Transform ideas into structured projects.','Build reliable digital systems.','Apply discipline and accountability to daily decisions.','Use technology responsibly to solve real problems.'].map(item => <li key={item} className="flex gap-3"><span className="text-[#c7a76b]">—</span>{item}</li>)}</ul></article>
          </div>
        </section>

        <section id="values" className="scroll-mt-[70px] mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <div className="mb-8 flex items-end justify-between gap-4"><div><Eyebrow>CORE VALUES</Eyebrow><h2 className="font-serif text-3xl sm:text-4xl">Principles that govern the work.</h2></div><span className="hidden text-[9px] tracking-[.18em] text-[#a39d91] sm:block">01 — 10</span></div>
          <div className="grid gap-x-8 sm:grid-cols-2 xl:grid-cols-5">{values.map(([number, title, description]) => <article key={number} className="border-t border-white/25 py-5"><span className="text-[9px] text-[#c7a76b]">{number}</span><h3 className="mt-2 text-[10px] font-bold tracking-[.15em]">{title}</h3><p className="mt-2 text-[11px] leading-5 text-[#aaa69c]">{description}</p></article>)}</div>
        </section>

        <section id="commitments" className="scroll-mt-[70px] border-y border-white/20 bg-[#0d0f12]">
          <div className="mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20"><Eyebrow>COMMITMENTS</Eyebrow><h2 className="mb-8 font-serif text-3xl sm:text-4xl">Standards for continuous work.</h2><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{commitments.map((item, index) => <div key={item} className="flex gap-3 border border-white/20 bg-white/[.02] p-4"><span className="text-[10px] text-[#c7a76b]">0{index + 1}</span><p className="text-xs leading-6 text-[#d0ccc4]">{item}</p></div>)}</div></div>
        </section>

        <section id="solutions" className="scroll-mt-[70px] mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <Eyebrow>OEI SOLUTIONS</Eyebrow><h2 className="font-serif text-3xl sm:text-4xl">Practical systems. Clear purpose.</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-[#aaa69c]">A space for technical solutions and digital initiatives. Project scope and availability are described only where verified.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">{[['Digital Infrastructure','Web platforms, deployment architecture and system operations.'],['Security & Privacy','Privacy-aware application design and network security exploration.'],['Software Development','Application interfaces, maintainable code and technical documentation.']].map(([title, copy]) => <article key={title} className="border border-white/20 bg-[#101216] p-6"><h3 className="font-serif text-xl">{title}</h3><p className="mt-3 text-xs leading-6 text-[#aaa69c]">{copy}</p></article>)}</div>
        </section>

        <section id="aiden-office" className="scroll-mt-[70px] border-y border-white/20 bg-[#0d0f12]">
          <div className="mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
            <div className="grid gap-8 lg:grid-cols-[1.05fr_.95fr]">
              <div className="min-w-0">
                <Eyebrow>VIRTUAL OPERATIONS</Eyebrow>
                <h2 className="font-serif text-4xl leading-tight sm:text-5xl">AIDEN<br /><span className="text-[#c7a76b]">OPERATIONAL ASSISTANT</span></h2>
                <p className="mt-5 text-sm leading-7 text-[#aaa69c]">Aiden is the founder-configured Virtual Assistant for operational planning, project coordination, technical documentation and structured analysis under the founder’s direction.</p>
                <AidenChat className="mt-7" />
                <p className="mt-5 border-l border-[#c7a76b] pl-4 text-xs leading-6 text-[#d2cec5]">The founder retains principal authority. Aiden provides assistance and does not independently approve consequential actions.</p>
              </div>
              <div className="grid content-start gap-3 sm:grid-cols-2">{[['Operational planning','Structure priorities, prepare reports and identify unresolved issues.'],['Project coordination','Organise project stages, records and defined workflows.'],['Technical assistance','Support architecture reviews, debugging and documentation.'],['Research support','Compare sources, distinguish evidence from assumptions and summarise findings.']].map(([title, copy]) => <article key={title} className="border border-white/20 bg-[#101216] p-5"><CheckCircle2 size={19} className="text-[#c7a76b]" /><h3 className="mt-4 text-sm font-semibold">{title}</h3><p className="mt-2 text-xs leading-6 text-[#aaa69c]">{copy}</p></article>)}</div>
            </div>
          </div>
        </section>

        <section id="knowledge" className="scroll-mt-[70px] mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <div className="grid gap-8 md:grid-cols-[.7fr_1.3fr]"><div><Eyebrow>KNOWLEDGE</Eyebrow><h2 className="font-serif text-3xl sm:text-4xl">Learn. Question.<br /><span className="text-[#c7a76b]">Apply.</span></h2></div><div><p className="text-base leading-8 text-[#d0ccc4]">Knowledge is treated as an active process: gather information, examine its source, distinguish evidence from assumption and translate useful understanding into practical work.</p><div className="mt-7 grid gap-4 sm:grid-cols-3">{[['RESEARCH','Source-aware inquiry'],['DOCUMENTATION','Structured knowledge'],['APPLICATION','Practical experimentation']].map(([title, copy]) => <div key={title} className="border-t border-[#c7a76b]/50 pt-4"><p className="text-[9px] tracking-[.18em] text-[#c7a76b]">{title}</p><p className="mt-2 text-xs text-[#d0ccc4]">{copy}</p></div>)}</div></div></div>
        </section>

        <section id="contact" className="scroll-mt-[70px] border-t border-white/20 bg-[#0d0f12]">
          <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-8 px-5 py-14 sm:px-8 lg:flex-row lg:items-end lg:px-12 lg:py-16"><div><Eyebrow>OFFICIAL CONTACT</Eyebrow><h2 className="font-serif text-4xl sm:text-5xl">Correspondence with<br /><span className="text-[#c7a76b]">purpose and clarity.</span></h2><p className="mt-4 text-sm text-[#aaa69c]">For project enquiries, technical discussions and professional correspondence.</p></div><div className="flex flex-wrap gap-3"><a href={`mailto:${email}`} className="inline-flex items-center gap-3 border border-[#c7a76b] bg-[#c7a76b] px-5 py-3 text-[10px] font-bold text-[#17140e]">EMAIL <Mail size={14} /></a><a href={linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 border border-white/30 px-5 py-3 text-[10px] hover:border-[#c7a76b]">LINKEDIN <Linkedin size={14} /></a><a href={github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 border border-white/30 px-5 py-3 text-[10px] hover:border-[#c7a76b]">GITHUB <Github size={14} /></a></div></div>
        </section>
      </main>
      <footer className="flex flex-col justify-between gap-3 px-5 py-6 text-[9px] tracking-[.14em] text-[#817d75] sm:flex-row sm:items-center sm:px-8 lg:px-12"><span>OMARELIMARATH — DIGITAL HEADQUARTERS</span><span>BUILD · INNOVATE · EMPOWER</span><span>© {new Date().getFullYear()} OMARELIMARATH</span></footer>
    </div>
  );
}
