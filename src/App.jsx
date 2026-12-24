import { useEffect, useState } from 'react'
import { profile, skills, experience, projects, education } from './data.js'

const SECTIONS = [
  { id: 'top', label: 'Overview', icon: '⌂' },
  { id: 'about', label: 'About', icon: '◎' },
  { id: 'skills', label: 'Skills', icon: '◇' },
  { id: 'projects', label: 'Projects', icon: '▦' },
  { id: 'experience', label: 'Experience', icon: '◷' },
  { id: 'contact', label: 'Contact', icon: '✉' },
]

const SOCIAL_ICONS = {
  github: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4V9Z"/></svg>
  ),
  twitter: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M18.2 2h3.4l-7.4 8.5L23 22h-6.8l-5.3-7-6.1 7H1.4l7.9-9L1 2h7l4.8 6.4L18.2 2Zm-1.2 18h1.9L7.1 3.9H5.1L17 20Z"/></svg>
  ),
  email: <span style={{ fontSize: 15 }}>@</span>,
}

const initials = name => name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

function useActiveSection() {
  const [active, setActive] = useState('top')
  useEffect(() => {
    const atBottom = () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
    const io = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(atBottom() ? 'contact' : e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })
    // The contact footer is short, so mark it active once the page is scrolled to the bottom
    const onScroll = () => {
      if (atBottom()) setActive('contact')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])
  return active
}

function SocialIcons() {
  const links = [
    ...Object.entries(profile.socials).filter(([, url]) => url),
    ['email', `mailto:${profile.email}`],
  ]
  return (
    <div className="social-icons">
      {links.map(([name, url]) => (
        <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name} title={name}>
          {SOCIAL_ICONS[name] || name[0]}
        </a>
      ))}
    </div>
  )
}

function Avatar({ size = 'sm' }) {
  const [failed, setFailed] = useState(false)
  return (
    <span className={`avatar avatar-${size}`}>
      {profile.avatar && !failed
        ? <img src={profile.avatar} alt={profile.name} onError={() => setFailed(true)} />
        : initials(profile.name)}
    </span>
  )
}

function Sidebar({ active, open, close }) {
  const [first, ...rest] = profile.name.split(' ')
  return (
    <aside className={open ? 'sidebar open' : 'sidebar'}>
      <a href="#top" className="brand" onClick={close}>
        <Avatar />
        <span className="brand-name">{first}<br />{rest.join(' ')}</span>
      </a>
      <p className="sidebar-blurb">{profile.tagline}</p>

      <p className="sidebar-label">Explore</p>
      <nav className="side-nav">
        {SECTIONS.map(s => (
          <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'active' : ''} onClick={close}>
            <span className="nav-icon">{s.icon}</span>{s.label}
          </a>
        ))}
      </nav>

      <div className="sidebar-foot">
        <p className="sidebar-label">Find me online</p>
        <SocialIcons />
        <p className="sidebar-location">{profile.location}</p>
      </div>
    </aside>
  )
}

function SectionHead({ n, kicker, title, intro }) {
  return (
    <header className="section-head">
      <p className="kicker">{String(n).padStart(2, '0')} / {kicker}</p>
      <h2>{title}</h2>
      {intro && <p className="intro">{intro}</p>}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-text">
        <p className="eyebrow"><span className="dot" />Personal portfolio</p>
        <h1>
          {profile.headline.map(h => (
            <span key={h.text} className={h.accent ? 'accent' : ''}>{h.text} </span>
          ))}
        </h1>
        <p className="hero-lead">I'm {profile.name}. {profile.about[0]}</p>
        <div className="chips">{profile.highlights.map(h => <span key={h} className="chip">{h}</span>)}</div>
        <div className="hero-links">
          <a href="#projects" className="link-accent">See my projects ↓</a>
          {profile.resumeUrl && <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="link-accent">Resume ↗</a>}
        </div>
      </div>
      <figure className="polaroid">
        <div className="polaroid-img"><Avatar size="lg" /></div>
        <figcaption>{profile.location}</figcaption>
        <p className="polaroid-note">{profile.photoCaption}</p>
      </figure>
    </section>
  )
}

export default function App() {
  const active = useActiveSection()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="layout">
      <button className="menu-btn" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">☰</button>
      <Sidebar active={active} open={menuOpen} close={() => setMenuOpen(false)} />

      <main className="content">
        <Hero />

        <section id="about" className="section">
          <SectionHead n={1} kicker="A little about me" title="About" />
          <div className="about-grid">
            <div>{profile.about.map((p, i) => <p key={i} className="body">{p}</p>)}</div>
            <div className="stack">
              {education.map(e => (
                <article key={e.degree} className="card">
                  <div className="card-labels"><span>Education</span><span>{e.period}</span></div>
                  <h3>{e.degree}</h3>
                  <p className="muted">{e.school}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <SectionHead n={2} kicker="Toolbox" title="Skills" intro="Languages, frameworks and tools I use to get things built." />
          <div className="grid">
            {skills.map(s => (
              <article key={s.group} className="card">
                <div className="card-labels"><span>{s.group}</span><span>{s.items.length} tools</span></div>
                <div className="chips">{s.items.map(i => <span key={i} className="chip">{i}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <SectionHead n={3} kicker="Selected work" title="Projects" intro="Things I've designed, built and shipped." />
          <div className="grid">
            {projects.map(p => (
              <article key={p.title} className="card project">
                <div className="card-labels"><span>{p.tech[0]}</span><span>Project</span></div>
                <h3>{p.title}</h3>
                <p className="muted">{p.description}</p>
                <div className="chips">{p.tech.map(t => <span key={t} className="chip">{t}</span>)}</div>
                <div className="project-links">
                  {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="link-accent">Code ↗</a>}
                  {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="link-accent">Live demo ↗</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <SectionHead n={4} kicker="Where I've worked" title="Experience" />
          <div className="timeline">
            {experience.map(x => (
              <article key={x.role + x.company} className="timeline-item">
                <p className="kicker small">{x.period}</p>
                <h3>{x.role} <span className="accent-text">· {x.company}</span></h3>
                <ul>{x.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <footer id="contact" className="contact">
          <div className="contact-row">
            <div>
              <p className="kicker">05 / Say hello</p>
              <h2>Let's connect.</h2>
              <p className="intro">Have a question, an opportunity, or an interesting problem to work on?</p>
            </div>
            <a href={`mailto:${profile.email}`} className="btn-outline">Get in touch ↗</a>
          </div>
          <div className="footer-bar">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <span>Built with React.</span>
          </div>
        </footer>
      </main>
    </div>
  )
}
