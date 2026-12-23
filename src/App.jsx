import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll } from 'motion/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Braces, BriefcaseBusiness, CalendarDays,
  Code2, Download, Github, Landmark, Layers3, LayoutDashboard, Linkedin, Mail, Megaphone,
  Menu, MessagesSquare, Moon, Ship, Sparkles, Sun, UsersRound, X,
} from 'lucide-react'
import reactLogo from 'simple-icons/icons/react.svg'
import javascriptLogo from 'simple-icons/icons/javascript.svg'
import typescriptLogo from 'simple-icons/icons/typescript.svg'
import htmlLogo from 'simple-icons/icons/html5.svg'
import cssLogo from 'simple-icons/icons/css.svg'
import bootstrapLogo from 'simple-icons/icons/bootstrap.svg'
import sassLogo from 'simple-icons/icons/sass.svg'
import materialLogo from 'simple-icons/icons/mui.svg'
import wordpressLogo from 'simple-icons/icons/wordpress.svg'
import nextLogo from 'simple-icons/icons/nextdotjs.svg'
import { experience, projects, skills } from './data'

gsap.registerPlugin(ScrollTrigger)

const links = [
  ['About', '#about'],
  ['Expertise', '#expertise'],
  ['Experience', '#experience'],
  ['Projects', '#work'],
]

const chapters = [
  ['Intro', 'top'],
  ['About', 'about'],
  ['Expertise', 'expertise'],
  ['Experience', 'experience'],
  ['Projects', 'work'],
  ['Contact', 'contact'],
]

const tickerSkills = [
  { name: 'React.js', logo: reactLogo, color: '#81dffa' },
  { name: 'JavaScript', logo: javascriptLogo, color: '#f1da75' },
  { name: 'TypeScript', logo: typescriptLogo, color: '#8bbcff' },
  { name: 'HTML5', logo: htmlLogo, color: '#f69c7b' },
  { name: 'CSS3', logo: cssLogo, color: '#9aafff' },
  { name: 'Bootstrap', logo: bootstrapLogo, color: '#c4a4ff' },
  { name: 'SCSS', logo: sassLogo, color: '#f1add3' },
  { name: 'Material UI', logo: materialLogo, color: '#79baff' },
  { name: 'WordPress', logo: wordpressLogo, color: '#a3cbe3' },
  { name: 'Next.js', logo: nextLogo, color: '#e9d8ec' },
]

function Reveal({ children, className = '', delay = 0, distance = 30 }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionLabel({ number, children }) {
  return <div className="section-label"><span className="section-number">{number} /</span><span>{children}</span><span className="label-line" /></div>
}

function Header({ theme, onToggleTheme, activeSection }) {
  const [open, setOpen] = useState(false)
  const headerRef = useRef(null)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const handleOutsidePointer = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    document.addEventListener('pointerdown', handleOutsidePointer)
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.removeEventListener('pointerdown', handleOutsidePointer)
    }
  }, [open])

  return (
    <header className="header" ref={headerRef}>
      <a className="brand" href="#top" onClick={() => setOpen(false)} aria-label="Shamikh ul Amin, back to top"><span className="brand-mark">S<span>.</span></span><span>Shamikh<span className="brand-period">.</span></span></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href} aria-current={activeSection === href.slice(1) ? 'location' : undefined}>{label}</a>)}
      </nav>
      <a className="header-cta" href="#contact" aria-current={activeSection === 'contact' ? 'location' : undefined}>Let's talk <ArrowUpRight size={16} /></a>
      <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
        {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
      </button>
      <button className="menu-toggle" ref={menuButtonRef} onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav">
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <motion.nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation" initial={false} animate={open ? 'open' : 'closed'} variants={{ open: { opacity: 1, y: 0, visibility: 'visible' }, closed: { opacity: 0, y: -12, transitionEnd: { visibility: 'hidden' } } }} transition={{ duration: 0.25 }}>
        {[...links, ['Contact', '#contact']].map(([label, href], index) => <a key={href} href={href} aria-current={activeSection === href.slice(1) ? 'location' : undefined} onClick={() => setOpen(false)}><span>0{index + 1}</span>{label}<ArrowUpRight size={20} /></a>)}
      </motion.nav>
    </header>
  )
}

function ChapterNavigation({ activeSection }) {
  return (
    <nav className="chapter-nav" aria-label="Section navigation">
      {chapters.map(([label, id]) => (
        <a key={id} href={`#${id}`} aria-label={label} aria-current={activeSection === id ? 'location' : undefined}>
          <span className="chapter-name">{label}</span><span className="chapter-dot" />
        </a>
      ))}
    </nav>
  )
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="visual-glow" />
      <div className="visual-orbit orbit-outer" />
      <div className="visual-orbit orbit-inner" />
      <div className="visual-sphere sphere-one" />
      <div className="visual-sphere sphere-two" />
      <div className="visual-cross cross-one">+</div><div className="visual-cross cross-two">✳</div>
      <div className="code-window">
        <div className="window-bar"><div className="window-dots"><i /><i /><i /></div><span>creative-developer.jsx</span><Braces size={15} /></div>
        <div className="code-body">
          <div className="code-line"><span>01</span><code><b>const</b> <em>developer</em> = {'{'}</code></div>
          <div className="code-line"><span>02</span><code>&nbsp;&nbsp;name: <i>'Shamikh'</i>,</code></div>
          <div className="code-line"><span>03</span><code>&nbsp;&nbsp;focus: <i>'frontend'</i>,</code></div>
          <div className="code-line"><span>04</span><code>&nbsp;&nbsp;craft: [</code></div>
          <div className="code-line"><span>05</span><code>&nbsp;&nbsp;&nbsp;&nbsp;<i>'design'</i>, <i>'code'</i>, <i>'detail'</i></code></div>
          <div className="code-line"><span>06</span><code>&nbsp;&nbsp;],</code></div>
          <div className="code-line"><span>07</span><code>&nbsp;&nbsp;mindset: <i>'keep creating'</i></code></div>
          <div className="code-line"><span>08</span><code>{'}'};</code></div>
          <div className="code-spacer" />
          <div className="code-line"><span>09</span><code><b>export default</b> <em>developer</em><span className="code-caret">_</span></code></div>
        </div>
        <div className="window-footer"><span><span className="tiny-dot" /> ALL SYSTEMS CREATIVE</span><span>JSX ✳</span></div>
      </div>
      <div className="floating-badge badge-code"><span className="badge-icon"><Code2 size={19} /></span><span><strong>Thoughtful code</strong><small>Built for real people</small></span></div>
      <div className="floating-badge badge-design"><span className="badge-spark"><Sparkles size={18} /></span><span>IDEAS <b>→</b> INTERFACES</span></div>
      <div className="visual-coordinate">24° 51' N<br />67° 00' E</div>
    </div>
  )
}

function Hero() {
  const root = useRef(null)
  const visual = useRef(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return undefined
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', { y: 35, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out', delay: 0.1 })
      gsap.from('.hero-visual', { opacity: 0, scale: 0.94, y: 20, duration: 1.2, ease: 'power3.out', delay: 0.35 })
    }, root)
    return () => ctx.revert()
  }, [reduce])

  function moveVisual(event) {
    if (reduce || event.pointerType !== 'mouse' || !visual.current) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    gsap.to(visual.current, { x: x * 18, y: y * 14, rotateY: x * 5, rotateX: -y * 5, duration: 1.2, ease: 'power3.out' })
  }

  function resetVisual() {
    if (visual.current) gsap.to(visual.current, { x: 0, y: 0, rotateY: 0, rotateX: 0, duration: 1, ease: 'power3.out' })
  }

  return (
    <section className="hero" ref={root} onPointerMove={moveVisual} onPointerLeave={resetVisual}>
      <div className="hero-grid" />
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-reveal hero-kicker"><span className="status-dot" /> FRONTEND DEVELOPER <span className="kicker-divider" /> KARACHI, PAKISTAN</div>
          <div className="hero-reveal hero-hello">HELLO, WORLD <span>✳</span> I'M</div>
          <h1 className="hero-reveal">Shamikh<span className="gradient-text">.</span><br /><span className="gradient-text">ul Amin</span></h1>
          <p className="hero-reveal hero-role">Building for the web,<br /><span>with a little more intention.</span></p>
          <p className="hero-reveal hero-description">I turn ideas into scalable, responsive digital experiences — combining thoughtful interfaces with clean, reusable code.</p>
          <div className="hero-reveal hero-actions"><a className="btn btn-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a><a className="btn btn-secondary" href="/Shamikh-ul-Amin-Resume.pdf" download><Download size={17} /> Download CV</a></div>
          <div className="hero-reveal hero-social"><span>FIND ME ON</span><a href="https://github.com/syedmuhammadshamikh" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href="https://linkedin.com/in/syed-muhammad-shamikh-ul-amin" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><span className="social-line" /><span>REACT / WORDPRESS</span></div>
        </div>
        <div className="hero-art-wrap" ref={visual}><HeroVisual /></div>
      </div>
      <div className="hero-bottom"><a className="scroll-cue" href="#about"><span><ArrowDown size={16} /></span> SCROLL TO EXPLORE</a><span>DESIGNED TO CONNECT <span className="bottom-star">✳</span> BUILT TO LAST</span><span>PORTFOLIO / {new Date().getFullYear()}</span></div>
      <div className="ticker" role="img" tabIndex={reduce ? 0 : undefined} aria-label={`Technologies: ${tickerSkills.map((skill) => skill.name).join(', ')}`}>
        <div className="ticker-track" aria-hidden="true">{[0, 1].map((copy) => <div className="ticker-group" key={copy}>{tickerSkills.map((skill) => <span className="ticker-entry" key={skill.name}><span className="ticker-item"><span className="ticker-logo" style={{ '--logo': `url("${skill.logo}")`, '--logo-color': skill.color }} />{skill.name}</span><span className="ticker-separator">✳</span></span>)}</div>)}</div>
      </div>
    </section>
  )
}

const projectVisuals = {
  club: { Icon: UsersRound, label: 'CLUB APPLICATION', heading: 'A place for your club.', mark: 'c.' },
  dashboard: { Icon: LayoutDashboard, label: 'NORTHSTAR DASHBOARD', heading: 'A clearer view.', mark: 'n.' },
  yacht: { Icon: Ship, label: 'TOP YACHT DASHBOARD', heading: 'A different perspective.', mark: 't.' },
  employee: { Icon: BriefcaseBusiness, label: 'EMPLOYEE APPLICATION', heading: 'For the people behind it.', mark: 'e.' },
  campaign: { Icon: Megaphone, label: 'CAMPAIGN MODULE', heading: 'Ideas worth sharing.', mark: 'c.' },
  chatbot: { Icon: MessagesSquare, label: 'AVA CHATBOT', heading: 'Start a conversation.', mark: 'a.' },
  bank: { Icon: Landmark, label: 'BANK RECONCILIATION', heading: 'Details in perspective.', mark: 'b.' },
  activity: { Icon: CalendarDays, label: 'CLUB ACTIVITY', heading: 'Made for activity.', mark: 'a.' },
}

function ProjectArt({ type, name }) {
  const { Icon, label, heading, mark } = projectVisuals[type]
  return (
    <div className={`project-art art-${type}`} aria-hidden="true">
      <div className="project-art-glow" /><div className="project-art-orbit" />
      <Icon className="project-art-symbol" strokeWidth={1} />
      <span className="art-top-label">SELECTED WORK <span>✳</span> {label}</span>
      <div className="project-browser">
        <div className="browser-bar"><div className="window-dots"><i /><i /><i /></div><span>{name.toLowerCase().replaceAll(' ', '-')} / interface concept</span><ArrowUpRight size={13} /></div>
        <div className="browser-content">
          <div className="browser-sidebar"><span className="browser-logo">{mark}</span><i className="side-active" /><i /><i /><i /><i /></div>
          <div className="browser-main">
            <div className="browser-eyebrow"><span>{label}</span><span>✳</span></div>
            <strong>{heading}</strong>
            <div className="browser-subline" />
            <div className="mock-grid">
              <div className="mock-panel mock-main"><span>INTERFACE CONCEPT</span><div className="mock-symbol"><Icon strokeWidth={1.6} /></div><div className="mock-lines"><i /><i /></div></div>
              <div className="mock-panel mock-side"><span>OVERVIEW</span><div className="mock-circle" /><div className="mock-lines"><i /><i /><i /></div></div>
            </div>
          </div>
        </div>
      </div>
      <div className="art-chip"><span>✳</span> INTERFACE STUDY</div>
      <span className="art-bottom-label">A CONCEPTUAL VISUAL, NOT A PRODUCT SCREENSHOT</span>
    </div>
  )
}

function Project({ project, index }) {
  const card = useRef(null)
  const reduce = useReducedMotion()
  function handleMove(event) {
    if (reduce || event.pointerType !== 'mouse' || !card.current) return
    const rect = card.current.getBoundingClientRect()
    gsap.to(card.current, { rotateY: ((event.clientX - rect.left) / rect.width - 0.5) * 4, rotateX: -((event.clientY - rect.top) / rect.height - 0.5) * 4, duration: 0.7, ease: 'power2.out' })
  }
  function reset() {
    if (card.current) gsap.to(card.current, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'power2.out' })
  }
  return (
    <Reveal className={`project project-${index + 1}`}>
      <div className="project-image-wrap" onPointerMove={handleMove} onPointerLeave={reset}><div className="project-image" ref={card}><ProjectArt type={project.visual} name={project.name} /></div></div>
      <div className="project-content">
        <div className="project-meta"><span>{project.category}</span><span>{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span></div>
        <div className="project-title-row"><h3>{project.name}</h3><span className="project-arrow" aria-hidden="true"><Sparkles size={19} /></span></div>
        <p className="project-type">{project.type}</p>
        <p className="project-description">{project.description}</p>
        <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <span className="concept-note">Concept illustration</span>
      </div>
    </Reveal>
  )
}

function Work() {
  const section = useRef(null)
  const track = useRef(null)
  const nextButton = useRef(null)
  const pendingProject = useRef(null)
  const selectedProject = useRef(null)
  const transition = useRef(null)
  const layoutOrigin = useRef(null)
  const changingLayout = useRef(false)
  const restoreFocus = useRef(false)
  const reduce = useReducedMotion()
  const [exploring, setExploring] = useState(false)
  const [gallery, setGallery] = useState({ index: 0, atStart: true })

  function updateGallery() {
    const element = track.current
    if (!element) return 0
    const trackRect = element.getBoundingClientRect()
    const center = trackRect.left + trackRect.width / 2
    const slides = Array.from(element.children)
    const atStart = element.scrollLeft <= 1
    const atEnd = element.scrollLeft >= element.scrollWidth - element.clientWidth - 1
    const distance = (slide) => {
      const rect = slide.getBoundingClientRect()
      return Math.abs(rect.left + rect.width / 2 - center)
    }
    const closest = slides.reduce((current, slide, candidate) => distance(slide) < distance(slides[current]) ? candidate : current, 0)
    const index = selectedProject.current ?? (atStart ? 0 : atEnd ? slides.length - 1 : closest)
    setGallery({
      index,
      atStart,
    })
    return index
  }

  useEffect(() => {
    const element = track.current
    if (!element) return undefined
    const observer = new ResizeObserver(updateGallery)
    observer.observe(element)
    updateGallery()
    return () => observer.disconnect()
  }, [])

  function projectScrollLeft(element, slide) {
    const slideRect = slide.getBoundingClientRect()
    const trackRect = element.getBoundingClientRect()
    return element.scrollLeft + slideRect.left + slideRect.width / 2 - trackRect.left - trackRect.width / 2
  }

  function scrollToProject(index) {
    const element = track.current
    const slide = element?.children[index]
    if (!slide) return
    selectedProject.current = index
    setGallery((current) => ({ ...current, index }))
    element.scrollTo({
      left: projectScrollLeft(element, slide),
      behavior: reduce ? 'auto' : 'smooth',
    })
  }

  useLayoutEffect(() => {
    if (exploring && pendingProject.current !== null && track.current) {
      const element = track.current
      const slide = element.children[pendingProject.current]
      selectedProject.current = pendingProject.current
      if (slide) element.scrollTo({ left: projectScrollLeft(element, slide), behavior: 'instant' })
      pendingProject.current = null
    } else if (!exploring) {
      selectedProject.current = null
      track.current?.scrollTo({ left: 0, behavior: 'instant' })
    }
    if (changingLayout.current && layoutOrigin.current) {
      changingLayout.current = false
      const controls = section.current.querySelector('.work-controls')
      const intro = section.current.querySelector('.work-intro')
      const trackRect = track.current.getBoundingClientRect()
      const controlsRect = controls.getBoundingClientRect()
      const origin = layoutOrigin.current
      const limit = window.matchMedia('(max-width: 860px)').matches ? 120 : Infinity
      const distance = (value) => gsap.utils.clamp(-limit, limit, value)
      layoutOrigin.current = null
      transition.current = gsap.timeline()
        .fromTo(track.current,
          { x: distance(origin.track.left - trackRect.left), y: distance(origin.track.top - trackRect.top) },
          { x: 0, y: 0, duration: 0.65, ease: 'power3.inOut', clearProps: 'transform' }, 0)
        .fromTo(controls,
          { x: distance(origin.controls.left - controlsRect.left), y: distance(origin.controls.top - controlsRect.top) },
          { x: 0, y: 0, duration: 0.65, ease: 'power3.inOut', clearProps: 'transform' }, 0)
        .fromTo(intro,
          { x: exploring ? 0 : -20, opacity: exploring ? 1 : 0, visibility: 'visible' },
          { x: exploring ? -20 : 0, opacity: exploring ? 0 : 1, duration: 0.65, ease: 'power3.inOut', clearProps: 'opacity,transform,visibility' }, 0)
    }
    updateGallery()
    if (!exploring && restoreFocus.current) {
      nextButton.current?.focus({ preventScroll: true })
      restoreFocus.current = false
    }
  }, [exploring, reduce])

  useEffect(() => () => {
    transition.current?.kill()
  }, [])

  function changeLayout(nextExploring) {
    if (changingLayout.current) return
    if (reduce) {
      setExploring(nextExploring)
      return
    }
    transition.current?.progress(1)
    changingLayout.current = true
    layoutOrigin.current = {
      track: track.current.getBoundingClientRect(),
      controls: section.current.querySelector('.work-controls').getBoundingClientRect(),
    }
    setExploring(nextExploring)
  }

  function openGallery(index) {
    if (changingLayout.current) return
    pendingProject.current = index
    changeLayout(true)
  }

  function goToProject(index) {
    if (!exploring) {
      openGallery(0)
      return
    }
    scrollToProject(index)
  }

  function previousProject() {
    goToProject(Math.max(0, (selectedProject.current ?? gallery.index) - 1))
  }

  function closeGallery() {
    if (changingLayout.current) return
    restoreFocus.current = section.current?.querySelector('.gallery-controls')?.contains(document.activeElement)
    pendingProject.current = null
    selectedProject.current = null
    setGallery({ index: 0, atStart: true })
    changeLayout(false)
  }

  function handleGalleryScroll() {
    const index = updateGallery()
    if (!exploring && track.current && track.current.scrollLeft > track.current.clientWidth * 0.2) {
      openGallery(Math.max(1, index))
    }
  }

  function handleGalleryKey(event) {
    if (event.target !== event.currentTarget) return
    if (event.key === 'ArrowRight' && gallery.index < projects.length - 1) {
      event.preventDefault()
      goToProject(Math.min(projects.length - 1, (selectedProject.current ?? gallery.index) + 1))
    } else if (event.key === 'ArrowLeft' && exploring && gallery.index === 0) {
      event.preventDefault()
      closeGallery()
    } else if (event.key === 'ArrowLeft' && gallery.index > 0) {
      event.preventDefault()
      previousProject()
    }
  }

  return (
    <section ref={section} className={`work section-pad${exploring ? ' is-exploring' : ''}`}>
      <div className="section-inner"><SectionLabel number="04">SELECTED WORK</SectionLabel>
        <div className="work-layout">
          <div className="work-intro" aria-hidden={exploring}>
            <Reveal className="work-heading"><span className="eyebrow">THE PROOF IS IN THE BUILD</span><h2>Ideas made <span className="gradient-text">real.</span></h2><p>A selection of projects where considered design meets practical, purposeful development.</p></Reveal>
          </div>
          <div className="work-controls">
            <div className="gallery-controls">
              <button type="button" aria-label={exploring && gallery.index === 0 ? 'Back to project overview' : 'Previous projects'} aria-controls="projects-gallery" disabled={!exploring && gallery.atStart} onClick={() => exploring && gallery.index === 0 ? closeGallery() : previousProject()}><ArrowLeft size={20} /></button>
              <button type="button" ref={nextButton} aria-label="Next projects" aria-controls="projects-gallery" disabled={exploring && gallery.index === projects.length - 1} onClick={() => goToProject(Math.min(projects.length - 1, (selectedProject.current ?? gallery.index) + 1))}><ArrowRight size={20} /></button>
              <span className="gallery-count" aria-live="polite"><strong>{String(gallery.index + 1).padStart(2, '0')}</strong> / {String(projects.length).padStart(2, '0')}</span>
              {exploring && <button className="gallery-overview" type="button" onClick={closeGallery}>Back to overview</button>}
            </div>
            <p className="gallery-hint">SWIPE OR USE THE ARROWS TO EXPLORE <span aria-hidden="true">→</span></p>
          </div>
          <div id="projects-gallery" className="projects-grid" ref={track} role="region" aria-label="Selected projects" aria-roledescription="carousel" tabIndex={0} onScroll={handleGalleryScroll} onKeyDown={handleGalleryKey} onPointerDown={() => { selectedProject.current = null }} onWheel={() => { selectedProject.current = null }}>
            {projects.map((project, index) => <div className="project-slide" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${projects.length}: ${project.name}`} aria-current={exploring && gallery.index === index ? 'true' : undefined} key={project.name}><Project project={project} index={index} /></div>)}
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about section-pad">
      <div className="section-inner"><SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>
        <div className="about-layout">
          <Reveal className="about-copy"><span className="eyebrow">BEHIND THE SCREEN</span><h2>Good code.<br /><span className="gradient-text">Better experiences.</span></h2><p className="about-lead">Hey, I'm Shamikh — a frontend developer who enjoys making the complex feel simple.</p><p>With 4+ years of experience, I bring interfaces to life using React, JavaScript, and WordPress. I enjoy turning designs into reusable, responsive experiences that work beautifully across devices.</p><p>From collaborating on APIs to understanding what a client really needs, I believe the best digital work happens when thoughtful design meets considered engineering.</p><a className="inline-link" href="#contact">A little more about working together <ArrowUpRight size={16} /></a></Reveal>
          <Reveal className="about-panel" delay={0.1}><div className="about-panel-top"><span><span className="tiny-dot" /> A LITTLE CONTEXT</span><span>01 / 03</span></div><div className="about-monogram">S<span>.</span><div className="monogram-ring" /></div><div className="about-info"><div><span>BASED IN</span><strong>Karachi, Pakistan</strong></div><div><span>THE FOCUS</span><strong>Frontend development</strong></div><div><span>THE APPROACH</span><strong>Thoughtful by design</strong></div></div><span className="about-panel-caption">A HUMAN BEHIND THE CODE <Sparkles size={14} /></span></Reveal>
        </div>
      </div>
    </section>
  )
}

const skillIcons = [Code2, Layers3, Braces]
function Expertise() {
  return (
    <section className="expertise section-pad">
      <div className="section-inner"><SectionLabel number="02">WHAT I BRING</SectionLabel>
        <Reveal className="section-heading" distance={0}><div><span className="eyebrow">THOUGHTFUL FROM THE INSIDE OUT</span><h2>The tools behind<br /><span className="gradient-text">the experience.</span></h2></div><p>A versatile toolkit for translating ideas into interfaces that work beautifully.</p></Reveal>
        <div className="skills-grid">{skills.map((skill, index) => {
          const Icon = skillIcons[index]
          return <Reveal className="skill-card" key={skill.number} delay={index * 0.08}><div className="skill-card-top"><span className="skill-icon"><Icon size={22} /></span><span>{skill.number} / 03</span></div><h3>{skill.title}</h3><p>{skill.description}</p><div className="skill-tags">{skill.items.map((item) => <span key={item}>{item}</span>)}</div><div className="skill-card-bottom">EXPLORE THE POSSIBILITIES <ArrowUpRight size={15} /></div></Reveal>
        })}</div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="experience section-pad">
      <div className="section-inner"><SectionLabel number="03">THE JOURNEY SO FAR</SectionLabel>
        <div className="experience-layout"><Reveal><span className="eyebrow">EVERY CHAPTER COUNTS</span><h2>Built through<br /><span className="gradient-text">experience.</span></h2><p className="experience-intro">Every project adds a new layer. Here's where some of that work happened.</p><div className="experience-stamp"><span>CRAFTED<br />WITH CARE</span><Sparkles size={25} /></div></Reveal>
          <div className="timeline">{experience.map((job, index) => <Reveal className="timeline-item" key={job.company}><div className="timeline-dot" /><span className="timeline-date">{job.period}</span><h3>{job.company}</h3><ol className="timeline-roles">{job.roles.map((role) => <li key={role.period}><div className="timeline-role-heading"><strong>{role.title}</strong>{role.period !== job.period && <span>{role.period}</span>}</div><ul className="timeline-role-points">{role.points.map((point) => <li key={point}>{point}</li>)}</ul></li>)}</ol><span className="timeline-index">0{index + 1}</span></Reveal>)}</div>
          <Reveal className="education"><div><span className="eyebrow">THE FOUNDATION / EDUCATION</span><h3>Always learning<span className="gradient-text">.</span></h3></div><div className="education-list"><div><strong>BS in Software Engineering</strong><p>Sir Syed University of Engineering & Technology, Karachi</p><span>2019 — 2023</span></div><div><strong>Intermediate, Pre-Engineering</strong><p>PECHS Government Degree & Science College, Karachi</p><span>2016 — 2018</span></div><div><strong>Matriculation, Science</strong><p>The Educators, Karachi</p><span>2014 — 2016</span></div></div><Sparkles size={24} /></Reveal>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [status, setStatus] = useState({ type: '', message: '' })
  const [sending, setSending] = useState(false)
  async function handleSubmit(event) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const data = new FormData(form)
    const name = data.get('name').trim()
    const email = data.get('email').trim()
    const message = data.get('message').trim()
    if (!name || !email || !message) {
      setStatus({ type: 'error', message: 'Please include your name, email and a message.' })
      return
    }
    setSending(true)
    setStatus({ type: '', message: 'Sending your message...' })
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      })
      const result = await response.json()
      if (!response.ok || result.ok !== true) {
        setStatus({ type: 'error', message: result.error || 'The message could not be sent. Please try again or use the email link.' })
        return
      }
      form.reset()
      setStatus({ type: 'success', message: 'Your message has been sent. Thank you for reaching out!' })
    } catch (error) {
      console.error('Contact request failed:', error)
      setStatus({ type: 'error', message: 'The message could not be sent. Please try again or use the email link.' })
    } finally {
      setSending(false)
    }
  }
  return (
    <section className="contact section-pad">
      <div className="section-inner"><SectionLabel number="05">LET'S CONNECT</SectionLabel>
        <div className="contact-layout"><Reveal><span className="eyebrow">HAVE SOMETHING IN MIND?</span><h2>Let's make<br /><span className="gradient-text">something</span><br />meaningful<span className="gradient-text">.</span></h2><p>Have a project in mind or just want to connect? My inbox is open.</p><a className="contact-email" href="mailto:smshamikhulamin@gmail.com"><Mail size={18} /> smshamikhulamin@gmail.com <ArrowUpRight size={17} /></a><a className="contact-phone" href="tel:+923322421586">+92 332 2421586</a></Reveal>
          <Reveal className="contact-form-wrap" delay={0.1}><div className="form-heading"><span className="form-icon"><Mail size={19} /></span><div><strong>Send a little hello.</strong><p>Tell me what's on your mind.</p></div><Sparkles size={17} /></div><form onSubmit={handleSubmit} aria-busy={sending}><label htmlFor="name">YOUR NAME</label><input id="name" name="name" autoComplete="name" placeholder="What should I call you?" required maxLength={100} /><label htmlFor="email">YOUR EMAIL</label><input id="email" name="email" type="email" autoComplete="email" placeholder="Where can I reach you?" required maxLength={254} /><label htmlFor="message">YOUR MESSAGE</label><textarea id="message" name="message" rows="3" placeholder="Tell me a little about your idea..." required maxLength={2000} /><button className="btn btn-primary submit-button" type="submit" disabled={sending}>{sending ? 'Sending...' : 'Start the conversation'} <ArrowUpRight size={17} /></button><p className="form-note" role="status" data-status={status.type}>{status.message || 'Your message will be sent directly to my inbox.'}</p></form></Reveal>
        </div>
        <footer className="footer"><div><a href="#top" className="footer-brand"><span className="brand-mark">S<span>.</span></span> Shamikh<span className="brand-period">.</span></a><p>THOUGHTFULLY MADE IN KARACHI, PAKISTAN.</p></div><div className="footer-links"><a href="https://github.com/syedmuhammadshamikh" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a><a href="https://linkedin.com/in/syed-muhammad-shamikh-ul-amin" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} /></a></div><a className="back-top" href="#top">BACK TO TOP <ArrowUpRight size={16} /></a></footer>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} SHAMIKH UL AMIN</span><span>DESIGNED WITH INTENTION <span>✳</span></span></div>
      </div>
    </section>
  )
}

export default function App() {
  const reduce = useReducedMotion()
  const mainRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const [activeSection, setActiveSection] = useState('top')
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')
  const [hasThemePreference, setHasThemePreference] = useState(() => {
    try {
      return ['dark', 'light'].includes(localStorage.getItem('portfolio-theme'))
    } catch (error) {
      console.warn('Theme preference could not be read:', error)
      return false
    }
  })

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    setHasThemePreference(true)
    try {
      localStorage.setItem('portfolio-theme', next)
    } catch (error) {
      console.warn('Theme preference could not be saved:', error)
    }
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f8f5f2' : '#100d1c')
  }, [theme])

  useEffect(() => {
    if (hasThemePreference) return undefined
    const preference = window.matchMedia('(prefers-color-scheme: light)')
    const updateTheme = (event) => setTheme(event.matches ? 'light' : 'dark')
    preference.addEventListener('change', updateTheme)
    return () => preference.removeEventListener('change', updateTheme)
  }, [hasThemePreference])

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.3
      const current = chapters.map(([, id]) => document.getElementById(id)).filter(Boolean)
        .reduce((active, section) => section.getBoundingClientRect().top <= marker ? section.id : active, 'top')
      setActiveSection(current)
    }
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    updateActiveSection()
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  useEffect(() => {
    if (reduce) return undefined
    const desktop = window.matchMedia('(min-width: 861px) and (hover: hover) and (pointer: fine)')
    const sections = chapters.map(([, id]) => document.getElementById(id)?.nextElementSibling).filter(Boolean)
    const updateStacking = () => {
      sections.forEach((section) => {
        section.toggleAttribute('data-stacked', desktop.matches && section.offsetHeight <= window.innerHeight + 1)
      })
    }
    const sectionObserver = new ResizeObserver(updateStacking)
    sections.forEach((section) => sectionObserver.observe(section))
    window.addEventListener('resize', updateStacking)
    desktop.addEventListener('change', updateStacking)
    updateStacking()
    let lockedUntil = 0
    let lenis
    const getScrollStops = () => {
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      const headerHeight = document.querySelector('.header')?.getBoundingClientRect().height || 0
      const step = Math.max(200, window.innerHeight - headerHeight - 80)
      const anchors = chapters.map(([, id]) => document.getElementById(id)).filter(Boolean)
      const stops = [0]
      sections.forEach((section, index) => {
        const content = section.querySelector(index === 0 ? '.hero-bottom' : '.section-inner')
        const contentOffset = content ? Number(gsap.getProperty(content, 'y')) || 0 : 0
        const sectionTop = anchors[index].getBoundingClientRect().top + window.scrollY
        const sectionRect = section.getBoundingClientRect()
        const sectionScale = section.offsetHeight ? sectionRect.height / section.offsetHeight : 1
        const contentBottom = content ? sectionTop + (content.getBoundingClientRect().bottom - sectionRect.top) / sectionScale - contentOffset : 0
        const next = anchors[index + 1]
        const end = next
          ? Math.max(0, Math.min(maxScroll, next.getBoundingClientRect().top + window.scrollY))
          : maxScroll
        let last = stops[stops.length - 1]
        while (last + window.innerHeight < contentBottom + 16 && end - last > 1) {
          last = Math.min(end, last + step, contentBottom + 16 - window.innerHeight)
          stops.push(last)
        }
        if (end - last > 1) stops.push(end)
      })
      return stops
    }
    lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.1,
      allowNestedScroll: true,
      virtualScroll: ({ event, deltaX, deltaY }) => {
        if (!desktop.matches || event.type !== 'wheel' || event.ctrlKey || event.shiftKey ||
          !event.cancelable || Math.abs(deltaY) <= Math.abs(deltaX) || !deltaY ||
          event.target.closest?.('input, textarea, select, [contenteditable="true"], [data-lenis-prevent]')) return true
        const nestedScroller = event.composedPath().some((element) => {
          if (!(element instanceof HTMLElement) || element === document.body || element === document.documentElement) return false
          const overflow = getComputedStyle(element).overflowY
          return /auto|scroll/.test(overflow) && element.scrollHeight > element.clientHeight + 1
        })
        if (nestedScroller) return true
        event.preventDefault()
        if (performance.now() < lockedUntil) return false
        const stops = getScrollStops()
        const current = window.scrollY
        const target = deltaY > 0
          ? stops.find((stop) => stop > current + 24)
          : [...stops].reverse().find((stop) => stop < current - 24)
        if (target !== undefined) {
          lockedUntil = performance.now() + 1050
          lenis.scrollTo(target, { duration: 1.05, easing: (progress) => 1 - (1 - progress) ** 4 })
        }
        return false
      },
    })
    lenis.on('scroll', ScrollTrigger.update)
    const context = gsap.context(() => {
      gsap.utils.toArray('.section-pad').forEach((section) => {
        gsap.fromTo(section.querySelector('.section-inner'), { y: 65 }, {
          y: 0,
          ease: 'none',
          scrollTrigger: { trigger: section.previousElementSibling, start: 'top bottom', end: 'top 30%', scrub: true },
        })
      })
      const desktopMotion = gsap.matchMedia()
      desktopMotion.add('(min-width: 861px) and (hover: hover) and (pointer: fine)', () => {
        sections.slice(0, -1).forEach((section) => {
          gsap.fromTo(section, { '--chapter-scale': 1 }, {
            '--chapter-scale': 0.91,
            ease: 'none',
            scrollTrigger: { trigger: section.nextElementSibling, start: 'top bottom', end: 'top top', scrub: true },
          })
        })
      })
      desktopMotion.add('(min-width: 861px)', () => {
        gsap.utils.toArray('.section-pad').forEach((section) => {
          gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: section.previousElementSibling, start: 'top bottom', end: 'top 30%', scrub: true },
          })
            .fromTo(section, { '--section-glow': 0 }, { '--section-glow': 1, duration: 0.35 }, 0)
            .to(section, { '--section-glow': 0, duration: 0.65 }, 0.35)
        })
        gsap.utils.toArray('.project-image-wrap').forEach((image) => {
          gsap.fromTo(image, { clipPath: 'inset(8% 3% 8% 3% round 20px)' }, {
            clipPath: 'inset(0% 0% 0% 0% round 15px)',
            ease: 'none',
            scrollTrigger: { trigger: image, start: 'top bottom', end: 'top 45%', scrub: 0.7 },
          })
        })
      })
      gsap.to('.hero-grid', {
        y: 100,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.utils.toArray('.label-line').forEach((line) => {
        gsap.from(line, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: line, start: 'top 90%', once: true },
        })
      })
      gsap.utils.toArray('.skill-tags, .project-tags').forEach((group) => {
        gsap.from(group.children, {
          opacity: 0,
          y: 10,
          duration: 0.5,
          stagger: 0.045,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: { trigger: group, start: 'top 90%', once: true },
        })
      })
      gsap.to('.about-monogram', {
        y: -25,
        ease: 'none',
        scrollTrigger: { trigger: '.about-panel', start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.utils.toArray('.project-art-orbit').forEach((orbit) => {
        gsap.to(orbit, {
          y: -45,
          ease: 'none',
          scrollTrigger: { trigger: orbit.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
      return () => desktopMotion.revert()
    }, mainRef)
    return () => {
      context.revert()
      lenis.destroy()
      sectionObserver.disconnect()
      window.removeEventListener('resize', updateStacking)
      desktop.removeEventListener('change', updateStacking)
      sections.forEach((section) => section.removeAttribute('data-stacked'))
    }
  }, [reduce])
  return <><a href="#main" className="skip-link">Skip to content</a><motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" /><Header theme={theme} onToggleTheme={toggleTheme} activeSection={activeSection} /><ChapterNavigation activeSection={activeSection} /><main id="main" ref={mainRef}><span className="chapter-anchor" id="top" aria-hidden="true" /><Hero /><span className="chapter-anchor" id="about" aria-hidden="true" /><About /><span className="chapter-anchor" id="expertise" aria-hidden="true" /><Expertise /><span className="chapter-anchor" id="experience" aria-hidden="true" /><Experience /><span className="chapter-anchor" id="work" aria-hidden="true" /><Work /><span className="chapter-anchor" id="contact" aria-hidden="true" /><Contact /></main></>
}
