import React from 'react';
import { ArrowUpRight, Layers3, Palette, Code2, Mail, Phone, MapPin } from 'lucide-react';

const email = 'contact.elimarath@gmail.com';
const phone = '+94 76 156 2247';
const address = '311 Dr. Helffinseton Road, Colombo, Sri Lanka';

const nav = [
  ['Home', '/'],
  ['About', '/about'],
  ['Services', '/services'],
  ['Contact', '/contact'],
];

function Header() {
  return <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080b12]/90 backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
      <a href="/" className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-300 font-black text-slate-950">OEI</span>
        <span className="text-sm font-extrabold tracking-[.16em] text-white">OEI <span className="text-cyan-300">SOLUTIONS</span></span>
      </a>
      <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
        {nav.map(([label, href]) => <a key={href} href={href} className="transition hover:text-cyan-300">{label}</a>)}
        <a href="/studio" className="rounded-full bg-cyan-300 px-5 py-2.5 font-bold text-slate-950 hover:bg-cyan-200">Omar's Digital Studio <ArrowUpRight className="ml-1 inline h-4 w-4"/></a>
      </nav>
      <a href="/studio" className="rounded-full border border-cyan-300/40 px-4 py-2 text-xs font-bold text-cyan-200 md:hidden">Digital Studio ↗</a>
    </div>
    <div className="flex justify-center gap-6 border-t border-white/5 px-4 py-2 text-xs text-slate-400 md:hidden">
      {nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
    </div>
  </header>;
}

function Footer() {
  return <footer className="border-t border-white/10 bg-[#07090e]">
    <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-2">
      <div><p className="font-extrabold tracking-[.16em] text-white">OEI SOLUTIONS</p><p className="mt-3 max-w-md text-sm leading-7 text-slate-400">Digital, design and technical solutions shaped around clear requirements and practical outcomes.</p></div>
      <div className="grid gap-3 text-sm text-slate-300 md:justify-self-end">
        <a href={`mailto:${email}`} className="hover:text-cyan-300"><Mail className="mr-2 inline h-4 w-4"/>{email}</a>
        <a href={`tel:${phone.replace(/\s/g, '')}`} className="hover:text-cyan-300"><Phone className="mr-2 inline h-4 w-4"/>{phone}</a>
        <span><MapPin className="mr-2 inline h-4 w-4"/>{address}</span>
      </div>
    </div>
    <div className="border-t border-white/5 px-5 py-4 text-center text-[11px] text-slate-500">© {new Date().getFullYear()} OEI Solutions. <a href="/studio" className="ml-2 text-cyan-300 hover:text-cyan-100">Explore Omar El Imarath Digital Studio ↗</a></div>
  </footer>;
}

const services = [
  { icon: Layers3, title: 'Digital Solutions', text: 'Practical digital systems and online experiences designed around business requirements, usability and reliable delivery.' },
  { icon: Palette, title: 'Design Solutions', text: 'Clear visual communication, brand presentation and interface design that make digital services easier to understand and use.' },
  { icon: Code2, title: 'Technical Solutions', text: 'Technical implementation, system integration and structured problem-solving with attention to maintainability and security.' },
];

export default function OEISolutions() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const page = path === '/about' ? 'about' : path === '/services' ? 'services' : path === '/contact' ? 'contact' : 'home';
  const title = page === 'about' ? 'About OEI Solutions' : page === 'services' ? 'Services' : page === 'contact' ? 'Contact OEI Solutions' : 'Digital solutions. Clear direction.';

  return <div className="min-h-screen bg-[#080b12] text-slate-100">
    <Header/>
    <main>
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <div className="absolute -right-24 -top-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-cyan-400/10 blur-[110px]"/>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <p className="mb-5 text-xs font-bold tracking-[.24em] text-cyan-300">OEI SOLUTIONS · SRI LANKA</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-.055em] sm:text-7xl">{page === 'home' ? <>Digital solutions.<br/><span className="text-cyan-300">Clear direction.</span></> : title}</h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            {page === 'about' ? 'OEI Solutions brings digital, design and technical thinking together to help turn requirements into useful outcomes.' :
             page === 'services' ? 'Explore our three core service areas: digital solutions, design solutions and technical solutions.' :
             page === 'contact' ? 'Tell us what you are trying to build, improve or solve. Use the contact details below to start a conversation.' :
             'We help shape ideas into practical digital experiences through thoughtful design, technical execution and a focus on what works.'}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="/services" className="rounded-full bg-cyan-300 px-6 py-3.5 text-sm font-extrabold text-slate-950 hover:bg-cyan-200">Explore services <ArrowUpRight className="ml-2 inline h-4 w-4"/></a>
            <a href="/contact" className="rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold text-white hover:border-cyan-300/60">Contact us</a>
          </div>
        </div>
      </section>

      {page === 'home' && <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold tracking-[.2em] text-cyan-300">WHAT WE DO</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Three connected disciplines</h2></div><a href="/services" className="text-sm font-bold text-cyan-300 hover:text-cyan-100">All services ↗</a></div>
        <div className="grid gap-4 md:grid-cols-3">{services.map(({icon:Icon,title,text}) => <article key={title} className="rounded-3xl border border-white/10 bg-white/[.035] p-7"><Icon className="h-7 w-7 text-cyan-300"/><h3 className="mt-7 text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{text}</p></article>)}</div>
        <div className="mt-8 rounded-3xl border border-cyan-300/20 bg-cyan-300/[.06] p-8 sm:p-10"><p className="text-xs font-bold tracking-[.2em] text-cyan-300">A PERSONAL VIEW</p><h2 className="mt-3 text-3xl font-semibold">Meet the builder behind the work.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">Explore Omar El Imarath's technical interests, portfolio projects and approach to engineering, security and applied AI.</p><a href="/studio" className="mt-6 inline-flex items-center rounded-full bg-cyan-300 px-5 py-3 text-sm font-extrabold text-slate-950 hover:bg-cyan-200">Enter Omar's Digital Studio <ArrowUpRight className="ml-2 h-4 w-4"/></a></div>
      </section>}

      {page === 'about' && <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20"><div className="max-w-3xl rounded-3xl border border-white/10 bg-white/[.035] p-8 sm:p-10"><h2 className="text-2xl font-semibold">Our approach</h2><p className="mt-5 text-sm leading-8 text-slate-300">We start by understanding the objective, clarify the constraints, select an appropriate approach and focus on delivery that can be maintained and improved. Good work should be understandable, useful and accountable.</p><p className="mt-4 text-sm leading-8 text-slate-400">OEI Solutions connects digital services, design and technical execution in one practical service framework.</p></div></section>}

      {page === 'services' && <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20"><div className="grid gap-4 md:grid-cols-3">{services.map(({icon:Icon,title,text}) => <article key={title} className="rounded-3xl border border-white/10 bg-white/[.035] p-7"><Icon className="h-7 w-7 text-cyan-300"/><h2 className="mt-7 text-xl font-semibold">{title}</h2><p className="mt-3 text-sm leading-7 text-slate-400">{text}</p></article>)}</div></section>}

      {page === 'contact' && <section className="mx-auto grid max-w-7xl gap-5 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-2"><div className="rounded-3xl border border-white/10 bg-white/[.035] p-8"><h2 className="text-2xl font-semibold">Start a conversation</h2><p className="mt-3 text-sm leading-7 text-slate-400">For enquiries about digital, design or technical work, contact OEI Solutions directly.</p><a href={`mailto:${email}?subject=OEI%20Solutions%20enquiry`} className="mt-7 inline-flex items-center rounded-full bg-cyan-300 px-5 py-3 text-sm font-extrabold text-slate-950">Email OEI Solutions <ArrowUpRight className="ml-2 h-4 w-4"/></a></div><div className="rounded-3xl border border-white/10 bg-white/[.035] p-8"><div className="space-y-5 text-sm text-slate-300"><p><Mail className="mr-3 inline h-5 w-5 text-cyan-300"/>{email}</p><p><Phone className="mr-3 inline h-5 w-5 text-cyan-300"/>{phone}</p><p><MapPin className="mr-3 inline h-5 w-5 text-cyan-300"/>{address}</p></div></div></section>}
    </main>
    <Footer/>
  </div>;
}
