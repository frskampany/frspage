import { useEffect, useRef, useState } from 'react'
import { Menu, X, Mail, Lightbulb, Palette, ShieldCheck, Smartphone, Globe, PenTool, Layers, ArrowUpRight } from 'lucide-react'
import { PROJECTS } from './projects.js'

const EMAIL = 'frs.kampany@gmail.com'
const LINKS = [['Home', '#home'], ['About', '#about'], ['Services', '#services'], ['Projects', '#projects'], ['Contact', '#contact']]

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { el?.classList.add('in'); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} style={{ '--reveal-delay': `${delay}ms` }} className={`reveal ${className}`}>{children}</div>
}

function Intro() {
  return (
    <div className="intro-screen" role="status" aria-label="Loading FRS KAMPANY">
      <div className="intro-mark"><img src="/assets/frs-minimal-icon.svg" alt="" /></div>
      <img className="intro-wordmark" src="/assets/frs-minimal-wordmark.svg" alt="FRS KAMPANY" />
      <span className="intro-line" aria-hidden="true" />
    </div>
  )
}

function PointerGlow() {
  const glowRef = useRef(null)
  const timerRef = useRef(null)
  useEffect(() => {
    const moveGlow = (x, y) => {
      const el = glowRef.current
      if (!el) return
      el.style.left = `${x}px`
      el.style.top = `${y}px`
      el.classList.add('is-active')
    }
    const move = (event) => {
      if (event.pointerType === 'touch') {
        window.clearTimeout(timerRef.current)
        moveGlow(event.clientX, event.clientY)
        glowRef.current?.classList.add('is-touch')
        return
      }
      moveGlow(event.clientX, event.clientY)
      glowRef.current?.classList.remove('is-touch')
    }
    const down = (event) => {
      if (event.pointerType !== 'touch') return
      window.clearTimeout(timerRef.current)
      moveGlow(event.clientX, event.clientY)
      const el = glowRef.current
      if (!el) return
      el.classList.add('is-touch', 'is-active')
      el.classList.remove('is-pulsing')
      void el.offsetWidth
      el.classList.add('is-pulsing')
      timerRef.current = window.setTimeout(() => el.classList.remove('is-active', 'is-touch', 'is-pulsing'), 700)
    }
    const leave = (event) => {
      if (event.pointerType !== 'touch') glowRef.current?.classList.remove('is-active')
    }
    const touchEnd = (event) => {
      if (event.pointerType !== 'touch') return
      window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => glowRef.current?.classList.remove('is-active', 'is-touch', 'is-pulsing'), 500)
    }
    const touchMove = (event) => {
      const touch = event.touches[0]
      if (!touch) return
      window.clearTimeout(timerRef.current)
      moveGlow(touch.clientX, touch.clientY)
      glowRef.current?.classList.add('is-touch')
    }
    const touchFinish = () => {
      window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => glowRef.current?.classList.remove('is-active', 'is-touch', 'is-pulsing'), 500)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', touchEnd)
    window.addEventListener('pointercancel', touchEnd)
    window.addEventListener('pointerleave', leave)
    window.addEventListener('touchmove', touchMove, { passive: true })
    window.addEventListener('touchend', touchFinish, { passive: true })
    window.addEventListener('touchcancel', touchFinish, { passive: true })
    return () => {
      window.clearTimeout(timerRef.current)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', touchEnd)
      window.removeEventListener('pointercancel', touchEnd)
      window.removeEventListener('pointerleave', leave)
      window.removeEventListener('touchmove', touchMove)
      window.removeEventListener('touchend', touchFinish)
      window.removeEventListener('touchcancel', touchFinish)
    }
  }, [])
  return <div ref={glowRef} className="pointer-glow" aria-hidden="true" />
}

function Navbar({ base = '' }) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef(null)
  const menuRef = useRef(null)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) menuRef.current?.querySelector('a')?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape' && open) { setOpen(false); triggerRef.current?.focus() }
      if (e.key === 'Tab' && open && menuRef.current) {
        const items = [...menuRef.current.querySelectorAll('a, button')]
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-logo/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href={`${base}#home`} aria-label="FRS KAMPANY home" className="block h-12 overflow-hidden">
          <img src="/assets/frs-minimal-wordmark.svg" alt="FRS KAMPANY" className="h-12 w-auto" />
        </a>
        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map(([t, h]) => (
            <li key={t}><a href={base + h} className="text-sm text-mute transition-colors hover:text-white">{t}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a href={`${base}#contact`} className="cta-button hidden rounded-full bg-gold px-5 py-2 text-sm font-semibold text-ink transition hover:brightness-110 md:inline-block">Get in Touch</a>
          <button ref={triggerRef} className="-mr-2 p-2.5 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X className="menu-toggle-icon" size={24} /> : <Menu className="menu-toggle-icon" size={24} />}
          </button>
        </div>
      </nav>
      {open && (
        <>
          <div className="menu-backdrop fixed inset-x-0 bottom-0 top-16 bg-black/60 backdrop-blur-sm md:hidden" onClick={() => setOpen(false)} aria-hidden="true" />
          <div ref={menuRef} id="mobile-menu" role="dialog" aria-modal="true" aria-label="Site navigation" className="mobile-menu-panel absolute inset-x-0 top-full rounded-b-2xl border-b border-white/10 bg-logo px-5 pb-6 pt-1 shadow-2xl shadow-black/60 md:hidden">
            <ul>
              {LINKS.map(([t, h], i) => (
                <li key={t} style={{ '--menu-delay': `${i * 75}ms` }} className="menu-item border-b border-white/10 last:border-0">
                  <a href={base + h} onClick={() => setOpen(false)} className="block py-4 text-lg">{t}</a>
                </li>
              ))}
            </ul>
            <a href={`${base}#contact`} onClick={() => setOpen(false)} className="menu-cta mt-5 block rounded-full bg-gold py-3.5 text-center font-semibold text-ink">Get in Touch</a>
          </div>
        </>
      )}
    </header>
  )
}

function Hero() {
  const featured = PROJECTS[0]
  return (
    <section id="home" className="hero-section relative overflow-hidden pt-16">
      <div className="hero-layout mx-auto grid min-h-[calc(100svh-4rem)] w-full max-w-6xl items-center gap-12 px-5 py-12 lg:grid-cols-[.92fr_1.08fr] lg:gap-16 lg:py-14">
        <div className="hero-copy relative z-10">
          <p className="eyebrow"><span className="eyebrow-rule" />Independent digital studio</p>
          <h1 className="mt-6 max-w-2xl text-[clamp(2.75rem,8.5vw,5.4rem)] font-semibold leading-[.98] tracking-[-0.055em]">Digital experiences that make <span className="text-gold">business easier.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-mute sm:text-lg sm:leading-8">
            Websites, mobile apps and practical digital tools—designed to help your customers find you, understand what you offer, and get in touch.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#contact" className="cta-button inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-gold px-6 py-3 font-semibold text-ink transition hover:brightness-110">Start a project <ArrowUpRight size={18} /></a>
            <a href="#projects" className="text-link inline-flex min-h-12 items-center px-2 font-medium text-white/80 transition hover:text-gold">See our work <span aria-hidden="true" className="ml-2">→</span></a>
          </div>
          <p className="mt-9 text-xs font-medium uppercase tracking-[.18em] text-white/45">Web · Mobile · Product design</p>
        </div>
        {featured?.screenshot && <a className="hero-feature group relative block" href={`/projects/${featured.slug}`} aria-label={`View ${featured.name} case study`}>
          <div className="hero-feature-bar"><span className="flex items-center gap-2"><span className="status-dot" />Featured project</span><ArrowUpRight size={18} className="text-mute transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" /></div>
          <div className="hero-feature-image-wrap"><img src={featured.screenshot} alt={`Preview of the ${featured.name} product catalogue website`} fetchPriority="high" className="hero-feature-image" /></div>
          <div className="hero-feature-caption"><span><strong>{featured.name}</strong><small>{featured.type} · {featured.details.location}</small></span><span className="feature-view">View case study <ArrowUpRight size={15} /></span></div>
        </a>}
      </div>
    </section>
  )
}

const VALUES = [
  [Lightbulb, 'Useful first', 'Solve the real task before adding features.'],
  [Palette, 'Made for people', 'Clear design that feels natural to use.'],
  [ShieldCheck, 'Built to last', 'Dependable foundations for the next step.'],
]

function About() {
  return (
    <section id="about" className="px-5 py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.86fr_1.14fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow"><span className="eyebrow-rule" />A little about us</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">Good technology should feel simple.</h2>
        </Reveal>
        <Reveal>
          <p className="max-w-2xl text-base leading-7 text-mute sm:text-lg sm:leading-8">FRS KAMPANY is an independent technology company building useful digital products for people and businesses. We bring design and development together to make websites, apps and everyday workflows easier to use.</p>
          <ul className="mt-7 grid gap-x-6 gap-y-5 border-t border-white/10 pt-6 sm:grid-cols-3">
            {VALUES.map(([Icon, t, d]) => (
              <li key={t} className="value-item">
                <Icon className="mb-3 text-gold" size={20} strokeWidth={1.6} />
                <h3 className="text-sm font-semibold">{t}</h3><p className="mt-1.5 text-sm leading-6 text-mute">{d}</p>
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
    <section id="services" className="bg-panel px-5 py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.78fr_1.22fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow"><span className="eyebrow-rule" />What we do</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">From first idea to a useful product.</h2>
          <p className="mt-5 max-w-md leading-7 text-mute">Choose the support you need now. We can shape a clear brief, design the experience and build the finished product.</p>
        </Reveal>
        <div className="service-list">
          {SERVICES.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 80} className="service-row">
              <span className="service-index">0{i + 1}</span>
              <div className="min-w-0"><h3 className="text-lg font-medium sm:text-xl">{t}</h3><p className="mt-2 max-w-lg text-sm leading-6 text-mute">{d}</p></div>
              <Icon className="service-icon hidden shrink-0 text-gold sm:block" size={23} strokeWidth={1.5} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectList({ items, showImages = true }) {
  return (
    <ul className="mt-12 border-t border-white/10 md:mt-14">
      {items.map((p, i) => (
        <li key={p.name} className="border-b border-white/10">
          <Reveal delay={i * 100} className="project-card grid gap-5 py-7 md:grid-cols-[minmax(0,1fr)_20rem] md:items-center md:gap-10 md:py-8">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] text-gold">{p.type}</p>
              <h3 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">{p.name}</h3>
              <p className="mt-4 leading-relaxed text-mute">{p.description}</p>
              {p.tags?.length > 0 && <ul className="mt-4 flex flex-wrap gap-2">{p.tags.map((tag) => <li key={tag} className="rounded-full border border-white/10 bg-white/[.03] px-3 py-1 text-xs text-mute">{tag}</li>)}</ul>}
            </div>
            {showImages && p.screenshot && <img src={p.screenshot} alt={`Screenshot of the ${p.name} website homepage`} loading="lazy" className="project-image aspect-[16/10] w-full rounded-xl border border-white/10 bg-panel object-cover object-top" />}
            <div className={`flex flex-wrap items-center gap-x-6 gap-y-4 ${showImages && p.screenshot ? 'md:col-span-2' : 'md:justify-self-end'}`}>
              {p.details && <a href={`/projects/${p.slug}`} className="rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-ink transition hover:brightness-110">View details</a>}
              {p.link && (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-b border-white/30 pb-1 transition hover:border-gold hover:text-gold">
                  Visit website <ArrowUpRight size={18} className="text-gold" />
                </a>
              )}
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}

function ComingSoon() {
  return (
    <Reveal className="mt-12 border-y border-white/10 py-14 md:mt-14 md:py-16">
      <p className="text-2xl font-medium tracking-tight">Coming soon.</p>
      <p className="mt-3 max-w-md text-mute">Our projects will be listed here soon.</p>
    </Reveal>
  )
}

function Projects() {
  return (
    <section id="projects" className="px-5 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="eyebrow"><span className="eyebrow-rule" />Selected work</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Built around real business needs.</h2>
        </Reveal>
        {PROJECTS.length ? <ProjectList items={PROJECTS.slice(0, 3)} showImages={false} /> : <ComingSoon />}
        {PROJECTS.length > 3 && (
          <div className="mt-10">
            <a href="/projects" className="inline-block rounded-md border border-white/20 px-7 py-3.5 font-medium transition hover:border-gold hover:text-gold">Load more</a>
          </div>
        )}
      </div>
    </section>
  )
}

function Block({ title, children }) {
  return (
    <section className="mt-14 md:mt-16">
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      <div className="mt-3 h-px w-12 bg-gold" />
      {children}
    </section>
  )
}

function Dashes({ items }) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map((t) => (
        <li key={t} className="flex gap-4 leading-relaxed text-mute">
          <span className="mt-3 h-px w-4 shrink-0 bg-gold" aria-hidden="true" />{t}
        </li>
      ))}
    </ul>
  )
}

function Shot({ src, alt, caption }) {
  const [bad, setBad] = useState(false)
  if (!src || bad) return null
  return (
    <figure className="mt-12">
      <div className="overflow-hidden rounded-xl border border-white/10 bg-panel">
        <div className="flex gap-1.5 border-b border-white/10 px-4 py-3" aria-hidden="true">
          {[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-white/15" />)}
        </div>
        <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className="block w-full" />
      </div>
      <figcaption className="mt-3 text-sm text-mute">{caption}</figcaption>
    </figure>
  )
}

function ProjectDetail({ slug }) {
  const p = PROJECTS.find((x) => x.slug === slug && x.details)
  useEffect(() => {
    document.title = p ? `${p.name} | FRS KAMPANY` : 'Project not found | FRS KAMPANY'
    window.scrollTo(0, 0)
  }, [slug])
  const d = p?.details
  return (
    <>
      <Navbar base="/" />
      <main className="px-5 pb-16 pt-24 md:pt-28">
        <article className="mx-auto max-w-4xl">
          <a href="/projects" className="text-sm text-mute transition hover:text-gold">← All projects</a>
          {!p ? (
            <p className="mt-10 text-xl">This project could not be found.</p>
          ) : (
            <>
              <p className="mt-10 text-xs uppercase tracking-[0.2em] text-gold">{p.type}</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">{p.name}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">{d.overview}</p>
              <dl className="mt-10 grid gap-6 border-y border-white/10 py-6 sm:grid-cols-3">
                {[['Client', d.client], ['Location', d.location], ['Role', d.role]].map(([k, v]) => (
                  <div key={k}><dt className="text-xs uppercase tracking-[0.2em] text-mute">{k}</dt><dd className="mt-2">{v}</dd></div>
                ))}
              </dl>
              <Shot src={p.screenshot} alt={`${p.name} home page screenshot`} caption={`Home page of ${p.link.replace(/^https?:\/\//, '').replace(/\/$/, '')}`} />
              <Block title="The challenge"><p className="mt-6 leading-relaxed text-mute">{d.challenge}</p></Block>
              <Block title="The solution"><Dashes items={d.solution} /></Block>
              <Block title="Key features"><Dashes items={d.features} /></Block>
              <Block title="Search visibility"><Dashes items={d.seo} /></Block>
              <Block title="Outcomes"><Dashes items={d.outcomes} /></Block>
              <Block title="Tech stack">
                <ul className="mt-6 flex flex-wrap gap-3">
                  {d.stack.map((t) => <li key={t} className="rounded-full border border-white/15 px-4 py-1.5 text-sm text-mute">{t}</li>)}
                </ul>
              </Block>
              {p.link && (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-14 inline-flex items-center gap-2 rounded-md bg-gold px-7 py-3.5 font-semibold text-ink transition hover:brightness-110">
                  Visit live website <ArrowUpRight size={18} />
                </a>
              )}
            </>
          )}
        </article>
      </main>
      <Footer base="/" />
    </>
  )
}

function ProjectsPage() {
  useEffect(() => { document.title = 'Projects | FRS KAMPANY'; window.scrollTo(0, 0) }, [])
  return (
    <>
      <Navbar base="/" />
      <main className="px-5 pb-24 pt-32">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Projects</h1>
          <div className="mt-4 h-px w-16 bg-gold" />
          {PROJECTS.length ? <ProjectList items={PROJECTS} /> : <ComingSoon />}
        </div>
      </main>
      <Footer base="/" />
    </>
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
    <section id="contact" className="bg-panel px-5 py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-14">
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
            <button type="submit" className="cta-button w-full rounded-full bg-gold px-7 py-3.5 font-semibold text-ink transition hover:brightness-110 sm:w-auto">Send Message</button>
            {status && <p role="status" className="text-sm text-mute">{status}</p>}
            <p className="text-xs leading-relaxed text-mute">This form opens your email app. If it does not open, write to <a className="text-gold underline underline-offset-4" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Footer({ base = '' }) {
  return (
    <footer className="border-t border-white/10 px-5 py-12 md:py-14">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3 md:gap-10">
        <div>
          <img src="/assets/frs-minimal-wordmark.svg" alt="FRS KAMPANY" className="h-20 w-auto" />
          <p className="mt-3 text-sm text-white/70">Technology &amp; Innovation</p>
        </div>
        <ul className="space-y-3 text-sm text-mute">
          {LINKS.map(([t, h]) => <li key={t}><a href={base + h} className="transition hover:text-white">{t}</a></li>)}
        </ul>
        <div className="text-sm text-mute">
          <a href={`mailto:${EMAIL}`} className="break-all transition hover:text-gold">{EMAIL}</a>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-6 md:mt-12 text-xs text-mute">© {new Date().getFullYear()} FRS KAMPANY. All rights reserved.</p>
    </footer>
  )
}

export default function App() {
  const [introDone, setIntroDone] = useState(() => {
    try { return sessionStorage.getItem('frs-intro-seen') === '1' } catch { return false }
  })
  useEffect(() => {
    if (introDone) return undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => {
      try { sessionStorage.setItem('frs-intro-seen', '1') } catch { /* storage may be disabled */ }
      setIntroDone(true)
    }, reduced ? 120 : 1200)
    return () => window.clearTimeout(timer)
  }, [introDone])
  const path = window.location.pathname.replace(/\/+$/, '')
  let page
  if (path === '/projects') page = <ProjectsPage />
  else if (path.startsWith('/projects/')) page = <ProjectDetail slug={path.slice(10)} />
  else if (path === '' || path === '/') page = (
    <>
      <Navbar />
      <main><Hero /><About /><Services /><Projects /><Contact /></main>
      <Footer />
    </>
  )
  else page = <main className="mx-auto min-h-screen max-w-3xl px-5 py-40"><h1 className="text-4xl font-semibold">Page not found</h1><p className="mt-4 text-mute">The page you’re looking for isn’t here.</p><a className="mt-8 inline-block rounded-full bg-gold px-6 py-3 font-semibold text-ink" href="/">Back to home</a></main>
  return introDone ? <>{page}<PointerGlow /></> : <Intro />
}
