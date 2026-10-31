import { useEffect, useRef, useState } from 'react'
import { Menu, X, Mail, ArrowRight, Lightbulb, Palette, ShieldCheck, Smartphone, Globe, PenTool, Layers, ArrowUpRight } from 'lucide-react'
import { PROJECTS } from './projects.js'

const EMAIL = 'frs.kampany@gmail.com'
const LINKS = [['Home', '#home'], ['About', '#about'], ['Services', '#services'], ['Projects', '#projects'], ['Contact', '#contact']]

function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { el?.classList.add('in'); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}

function Navbar() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-logo">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" aria-label="FRS KAMPANY home" className="block h-12 overflow-hidden">
          <img src="/assets/frs-minimal-wordmark.svg" alt="FRS KAMPANY" className="h-12 w-auto" />
        </a>
        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map(([t, h]) => (
            <li key={t}><a href={h} className="text-sm text-mute transition-colors hover:text-white">{t}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden rounded-full bg-gold px-5 py-2 text-sm font-semibold text-ink transition hover:brightness-110 md:inline-block">Get in Touch</a>
          <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
      {open && (
        <>
          <div className="fixed inset-x-0 bottom-0 top-16 bg-black/60 backdrop-blur-sm md:hidden" onClick={() => setOpen(false)} aria-hidden="true" />
          <div id="mobile-menu" className="absolute inset-x-0 top-full rounded-b-2xl border-b border-white/10 bg-logo px-5 pb-6 pt-2 shadow-2xl shadow-black/60 md:hidden">
            <ul>
              {LINKS.map(([t, h]) => (
                <li key={t} className="border-b border-white/10 last:border-0">
                  <a href={h} onClick={() => setOpen(false)} className="block py-3.5 text-lg">{t}</a>
                </li>
              ))}
            </ul>
            <a href="#contact" onClick={() => setOpen(false)} className="mt-4 block rounded-full bg-gold py-3 text-center font-semibold text-ink">Get in Touch</a>
          </div>
        </>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16">
      <svg className="absolute -right-40 top-1/2 w-[640px] max-w-none -translate-y-1/2 opacity-50 md:-right-10 md:opacity-100" viewBox="0 0 600 600" fill="none" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} className="draw" pathLength="1" x={40 + i * 55} y={40 + i * 55} width={520 - i * 110} height={520 - i * 110} rx={150 - i * 30}
            stroke={i === 3 ? '#FFC400' : 'rgba(255,255,255,0.14)'} strokeWidth={i === 3 ? 2 : 1} style={{ animationDelay: `${i * 0.3}s` }} />
        ))}
      </svg>
      <div className="relative mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-20">
        <div>
          <h1 className="text-[clamp(3.25rem,10vw,8.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">Technology<br />for Everyone.</h1>
          <p className="mt-10 max-w-md text-lg leading-relaxed text-mute">
            We believe technology should make life simpler. We create modern digital experiences through innovation, creativity and practical solutions.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-5">
            <a href="#about" className="rounded-md bg-gold px-7 py-4 font-semibold text-ink transition hover:brightness-110">Discover More</a>
            <a href="#contact" className="border-b border-white/30 pb-1 transition hover:border-gold hover:text-gold">Contact Us</a>
          </div>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 py-5 text-xs text-mute sm:flex-row">
          <span className="font-medium uppercase tracking-[0.25em] text-gold">Technology &amp; Innovation</span>
          <span>.Building Apps. Creating Possibilities.</span>
        </div>
      </div>
    </section>
  )
}

const VALUES = [
  [Lightbulb, 'Innovation', 'Fresh ideas turned into things that work.'],
  [Palette, 'Creativity', 'Thoughtful design in every detail.'],
  [ShieldCheck, 'Reliability', 'Solutions you can depend on.'],
]

function About() {
  return (
    <section id="about" className="px-5 py-28">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Who We Are</h2>
          <div className="mt-4 h-px w-16 bg-gold" />
          <p className="mt-8 max-w-prose leading-relaxed text-mute">FRS KAMPANY is an independent technology brand focused on exploring ideas and building useful digital solutions.</p>
          <p className="mt-4 max-w-prose leading-relaxed text-mute">We believe in simplicity, creativity and innovation. Our vision is to make technology accessible and useful for everyone.</p>
        </Reveal>
        <Reveal>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {VALUES.map(([Icon, t, d]) => (
              <li key={t} className="flex items-start gap-5 py-6">
                <Icon className="mt-1 shrink-0 text-gold" size={24} strokeWidth={1.5} />
                <div><h3 className="text-lg font-medium">{t}</h3><p className="mt-1 text-sm text-mute">{d}</p></div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

const SERVICES = [
  [Smartphone, 'Mobile App Development', 'Fast, intuitive apps built for the devices people use every day.'],
  [Globe, 'Website Development', 'Responsive, quick-loading websites that are simple to use and maintain.'],
  [PenTool, 'UI/UX Design', 'Clean interfaces shaped around how people actually think and move.'],
  [Layers, 'Digital Solutions', 'Practical tools that turn everyday problems into simple workflows.'],
]

function Services() {
  return (
    <section id="services" className="bg-panel px-5 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Services</h2>
          <div className="mt-4 h-px w-16 bg-gold" />
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
          {SERVICES.map(([Icon, t, d]) => (
            <Reveal key={t} className="bg-panel p-8 sm:p-10">
              <Icon className="text-gold" size={30} strokeWidth={1.4} />
              <h3 className="mt-6 text-xl font-medium">{t}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-mute">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="px-5 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Projects</h2>
          <div className="mt-4 h-px w-16 bg-gold" />
        </Reveal>
        {!PROJECTS.length && (
          <Reveal className="mt-14 border-y border-white/10 py-16">
            <p className="text-2xl font-medium tracking-tight">Coming soon.</p>
            <p className="mt-3 max-w-md text-mute">Our projects will be listed here soon.</p>
          </Reveal>
        )}
        <ul className={PROJECTS.length ? 'mt-14 border-t border-white/10' : 'hidden'}>
          {PROJECTS.map((p) => {
            const title = p.link ? (
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-gold">
                {p.name}<ArrowUpRight size={22} className="text-gold" />
              </a>
            ) : p.name
            return (
              <li key={p.name} className="border-b border-white/10">
                <Reveal className="flex flex-col justify-between gap-2 py-8 sm:flex-row sm:items-baseline sm:gap-10">
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight">{title}</h3>
                    {p.description && <p className="mt-2 max-w-md text-sm leading-relaxed text-mute">{p.description}</p>}
                  </div>
                  <span className="shrink-0 text-sm text-mute">{p.type}</span>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function Vision() {
  return (
    <section id="vision" className="relative overflow-hidden px-5 py-32">
      <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold to-transparent" aria-hidden="true" />
      <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-gold/10 blur-[100px]" aria-hidden="true" />
      <Reveal className="relative mx-auto max-w-3xl text-center">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Our Vision</p>
        <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Building a Smarter Digital Future.</h2>
        <p className="mx-auto mt-6 max-w-xl leading-relaxed text-mute">Our vision is to transform everyday ideas into meaningful digital experiences through technology and innovation.</p>
      </Reveal>
    </section>
  )
}

function Contact() {
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const body = `Name: ${f.name}\nEmail: ${f.email}\n\n${f.message}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`
    setStatus('Opening your email app. Press send there to deliver your message. If nothing opens, email us directly at ' + EMAIL + '.')
  }
  const field = 'w-full rounded-lg border border-white/15 bg-ink px-4 py-3 text-white placeholder:text-mute/60 transition focus:border-gold focus:outline-none'
  return (
    <section id="contact" className="bg-panel px-5 py-28">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Let’s Create Something Together.</h2>
          <div className="mt-4 h-px w-16 bg-gold" />
          <a href={`mailto:${EMAIL}`} className="mt-8 inline-flex items-center gap-3 break-all text-mute transition hover:text-gold">
            <Mail size={20} className="shrink-0 text-gold" strokeWidth={1.5} />{EMAIL}
          </a>
        </Reveal>
        <Reveal>
          <form onSubmit={submit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label htmlFor="name" className="mb-2 block text-sm text-mute">Name</label><input id="name" required value={f.name} onChange={set('name')} className={field} autoComplete="name" /></div>
              <div><label htmlFor="email" className="mb-2 block text-sm text-mute">Email</label><input id="email" type="email" required value={f.email} onChange={set('email')} className={field} autoComplete="email" /></div>
            </div>
            <div><label htmlFor="subject" className="mb-2 block text-sm text-mute">Subject</label><input id="subject" required value={f.subject} onChange={set('subject')} className={field} /></div>
            <div><label htmlFor="message" className="mb-2 block text-sm text-mute">Message</label><textarea id="message" required rows={5} value={f.message} onChange={set('message')} className={field} /></div>
            <button type="submit" className="w-full rounded-full bg-gold px-7 py-3.5 font-semibold text-ink transition hover:brightness-110 sm:w-auto">Send Message</button>
            {status && <p role="status" className="text-sm text-mute">{status}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-14">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <img src="/assets/frs-minimal-wordmark.svg" alt="FRS KAMPANY" className="h-20 w-auto" />
          <p className="mt-4 text-sm text-mute">Technology &amp; Innovation</p>
        </div>
        <ul className="space-y-3 text-sm text-mute">
          {LINKS.map(([t, h]) => <li key={t}><a href={h} className="transition hover:text-white">{t}</a></li>)}
        </ul>
        <div className="text-sm text-mute">
          <a href={`mailto:${EMAIL}`} className="break-all transition hover:text-gold">{EMAIL}</a>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl border-t border-white/10 pt-6 text-xs text-mute">© {new Date().getFullYear()} FRS KAMPANY. All rights reserved.</p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main><Hero /><About /><Services /><Projects /><Vision /><Contact /></main>
      <Footer />
    </>
  )
}
