import { useEffect, useState, useRef, type PointerEvent } from 'react'
import {
  siBootstrap,
  siCss,
  siGit,
  siGoogleanalytics,
  siHtml5,
  siJavascript,
  siMui,
  siReact,
  siShopify,
  siTypescript,
} from 'simple-icons'
import './App.css'

const focusAreas = [
  {
    number: '01',
    name: 'Retail systems',
    type: 'POS · ERP · Data operations',
    mark: '↗',
  },
  {
    number: '02',
    name: 'E-commerce',
    type: 'Shopify · Product content · UI/UX',
    mark: '↗',
  },
  {
    number: '03',
    name: 'Web applications',
    type: 'React · TypeScript · API integration',
    mark: '</>',
  },
]

const featuredProjects = [
  {
    name: 'Nexdia Media',
    type: 'Website · Video production · Photography',
    description:
      'A digital home for a Dubai-based creative studio, bringing its cinematic portfolio and photography services together.',
    url: 'https://www.nexdiamedia.com/',
    image: '/project-nexdia.png',
    imageAlt: 'Screenshot of the Nexdia Media homepage',
  },
  {
    name: 'EON Global',
    type: 'Website · Electrical & industrial supply',
    description:
      'A product-focused website for an electrical and industrial supplier serving projects from Dubai, UAE.',
    url: 'https://eon-global.vercel.app/',
    image: '/project-eon-global.png',
    imageAlt: 'Screenshot of the EON Global homepage',
  },
  {
    name: 'RAS Advertising Gifts',
    type: 'Website · Wholesale · Printing',
    description:
      'A promotional-products storefront featuring custom gifts, print services, product ranges, and enquiry links.',
    url: 'https://ad-ras-store.vercel.app/',
    image: '/project-ras-store-preview.png',
    imageAlt: 'Screenshot of the RAS Advertising Gifts website homepage',
  },
]

const skillGroups = [
  {
    name: 'Frontend & UI',
    technologies: [
      { name: 'React', category: 'Library', icon: siReact },
      { name: 'Web3', category: 'Emerging tech', mark: 'web3' },
      { name: 'TypeScript', category: 'Language', icon: siTypescript },
      { name: 'JavaScript', category: 'Language', icon: siJavascript },
      { name: 'HTML5', category: 'Markup', icon: siHtml5 },
      { name: 'CSS3', category: 'Styling', icon: siCss },
      { name: 'Bootstrap', category: 'Framework', icon: siBootstrap },
      { name: 'Material UI', category: 'Component library', icon: siMui },
    ],
  },
  {
    name: 'Data & analytics',
    technologies: [
      { name: 'SQL & Databases', category: 'Data', mark: 'database' },
      { name: 'Power BI', category: 'Analytics', mark: 'powerbi' },
      { name: 'Google Analytics', category: 'Analytics', icon: siGoogleanalytics },
    ],
  },
  {
    name: 'Platforms & workflows',
    technologies: [
      { name: 'Dynamics NAV', category: 'ERP', mark: 'microsoft' },
      { name: 'Shopify', category: 'E-commerce', icon: siShopify },
      { name: 'POS Systems', category: 'Retail technology', mark: 'pos' },
      { name: 'API Integration', category: 'Development', mark: 'api' },
      { name: 'Git', category: 'Version control', icon: siGit },
      { name: 'AWS', category: 'Cloud workflows', mark: 'aws' },
      { name: 'Sanity', category: 'Headless CMS', mark: 'sanity' },
      { name: 'Vercel', category: 'Hosting & deployment', mark: 'vercel' },
    ],
  },
]

type Technology = (typeof skillGroups)[number]['technologies'][number]

function TechnologyLogo({ technology }: { technology: Technology }) {
  if ('icon' in technology && technology.icon) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d={technology.icon.path} fill={`#${technology.icon.hex}`} />
      </svg>
    )
  }

  switch ('mark' in technology ? technology.mark : '') {
    case 'database':
      return (
        <svg className="tech-vector" aria-hidden="true" viewBox="0 0 40 40" fill="none">
          <ellipse cx="20" cy="10" rx="11" ry="5" />
          <path d="M9 10v17c0 2.8 4.9 5 11 5s11-2.2 11-5V10M9 18c0 2.8 4.9 5 11 5s11-2.2 11-5M9 26c0 2.8 4.9 5 11 5s11-2.2 11-5" />
        </svg>
      )
    case 'powerbi':
      return (
        <svg className="tech-vector" aria-hidden="true" viewBox="0 0 40 40" fill="none">
          <path d="M8 29V19h6v10M17 29V12h6v17M26 29V7h6v22" />
          <path d="M7 33h27" />
        </svg>
      )
    case 'microsoft':
      return (
        <svg aria-hidden="true" viewBox="0 0 40 40">
          <path fill="#f35325" d="M5 5h14v14H5z" />
          <path fill="#81bc06" d="M21 5h14v14H21z" />
          <path fill="#05a6f0" d="M5 21h14v14H5z" />
          <path fill="#ffba08" d="M21 21h14v14H21z" />
        </svg>
      )
    case 'pos':
      return (
        <svg className="tech-vector" aria-hidden="true" viewBox="0 0 40 40" fill="none">
          <rect x="6" y="7" width="28" height="21" rx="3" />
          <path d="M13 33h14M20 28v5M12 14h16M12 20h8" />
        </svg>
      )
    case 'api':
      return (
        <svg className="tech-vector" aria-hidden="true" viewBox="0 0 40 40" fill="none">
          <path d="M15 25 12 28a6 6 0 0 1-8-9l7-7a6 6 0 0 1 9 1M25 15l3-3a6 6 0 0 1 8 9l-7 7a6 6 0 0 1-9-1M13 27l14-14" />
        </svg>
      )
    case 'web3':
      return (
        <svg className="tech-vector" aria-hidden="true" viewBox="0 0 40 40" fill="none">
          <path d="M8 30 20 8l12 22M20 8v12m-8.5 0h17" />
        </svg>
      )
    case 'sanity':
      return (
        <svg className="tech-vector" aria-hidden="true" viewBox="0 0 40 40" fill="none">
          <path d="M27 6c0 6.6 9 8.5 9 15.5C36 28 30.6 34 23.5 34S10 28.4 10 21.5C10 15 17 11.5 17 11.5S25 15.4 25 23" />
          <path d="M31.5 24c0 4.4-3.6 7.5-8 7.5" />
        </svg>
      )
    case 'vercel':
      return (
        <svg aria-hidden="true" viewBox="0 0 40 40">
          <path fill="#1a1a1a" d="M20 7 35 32H5z" />
        </svg>
      )
    case 'aws':
      return (
        <svg className="tech-vector tech-wordmark" aria-hidden="true" viewBox="0 0 40 40">
          <text x="4" y="24">aws</text>
          <path d="M9 29c7 5 17 5 24 0" />
        </svg>
      )
    default:
      return null
  }
}

const processSteps = [
  {
    number: '01',
    title: 'Understand the ground truth',
    description:
      'Map the real workflow first — the data, the people, and the edge cases — before writing a single line.',
  },
  {
    number: '02',
    title: 'Build small, test hard',
    description:
      'Ship in focused increments, verify against real usage, and keep the system predictable at every step.',
  },
  {
    number: '03',
    title: 'Deploy without drama',
    description:
      'Clean handovers, documented data, and calm rollouts — whether it is a store launch or a live website.',
  },
  {
    number: '04',
    title: 'Support & sharpen',
    description:
      'Stay close after launch: monitor, fix, and refine so things keep running long after go-live.',
    accent: true,
  },
]

const experience = [
  {
    role: 'Software Developer',
    company: 'Paris Group',
    location: 'Dubai, UAE',
    dates: 'Sep 2024 — Present',
    mark: 'PG',
    current: true,
    details: [
      'Configure, test, and deploy POS databases for new retail store launches across the brand network.',
      'Manage critical POS data — product catalog, pricing structures, and staff records — with high accuracy.',
      'Monitor and validate data synchronization processes to keep operations accurate across 150+ retail outlets in the GCC.',
      'Provide L1 support for Microsoft Dynamics NAV and manage staff card issuance and activation.',
      'Maintain Shopify products, categories, and content with synchronized web and mobile deployments.',
    ],
    brands: 'Gianfranco Ferré · Louis Féraud · Alessandro Dell’Acqua · Pierre Cardin · Balmain · Canali',
  },
  {
    role: 'Front-end Developer',
    company: 'Voeux Information Technology',
    location: 'Dubai, UAE',
    dates: 'Jun 2023 — Sep 2024',
    mark: 'VX',
    details: [
      'Built responsive web applications with React, TypeScript, and JavaScript.',
      'Translated UI/UX designs into maintainable interfaces and integrated frontend components with backend APIs.',
      'Collaborated across teams, optimized application performance, and maintained Git and AWS workflows.',
    ],
  },
  {
    role: 'Junior Front-end Developer',
    company: 'Cyberia Software Pvt. Ltd.',
    location: 'Technopark, India',
    dates: 'Oct 2022 — May 2023',
    mark: 'CY',
    details: [
      'Built React UI components and contributed responsive, interactive web features.',
      'Assisted with frontend/backend integration, code reviews, and debugging.',
    ],
  },
]

const education = [
  {
    abbreviation: 'MCA',
    level: 'POSTGRADUATE',
    degree: 'Master of Computer Applications',
    institution: 'C.H.M.M College for Advanced Studies',
    location: 'Trivandrum',
    years: '2020 — 2022',
  },
  {
    abbreviation: 'BCA',
    level: 'UNDERGRADUATE',
    degree: 'Bachelor of Computer Applications',
    institution: 'University Institute of Technology',
    location: 'Kollam',
    years: '2017 — 2020',
  },
]

const achievements = [
  {
    title: '150+ outlets, 6 countries',
    detail: 'Managed POS and data operations across UAE, Oman, Qatar, Kuwait, Saudi Arabia, and Bahrain.',
  },
  {
    title: 'End-to-end POS ownership',
    detail: 'Ran complete POS database operations for multi-brand stores, ensuring seamless daily continuity.',
  },
  {
    title: 'Centralized data control',
    detail: 'Improved operational efficiency with centralized product, pricing, and inventory data across all outlets.',
  },
  {
    title: 'Distributed technical support',
    detail: 'Key support point for resolving system and data issues across geographically spread retail locations.',
  },
]

const certifications = [
  {
    name: 'Data Visualization with Power BI',
    issuer: 'Great Learning',
    issued: 'Issued Apr 2026',
    credentialId: 'QWIHOBNO',
    credentialUrl: 'https://www.linkedin.com/in/sumi-mol-s/overlay/Certifications/1327698170/treasury/?profileId=ACoAADb9WD8B4P2CcysmpWCQDidG2Z6mh0wJ9iI',
    mark: 'GL',
    brand: 'great-learning',
  },
  {
    name: 'Cloud Computing',
    issuer: 'NPTEL',
    issued: 'Issued Apr 2021',
    credentialId: 'NPTEL21CS14523850078',
    mark: 'N',
    brand: 'nptel',
  },
  {
    name: 'Building Web Applications in PHP',
    issuer: 'University of Michigan',
    issued: 'Issued Dec 2022',
    credentialUrl: 'https://coursera.org/verify/AGQACK4YV4P2',
    mark: 'UM',
    brand: 'michigan',
  },
  {
    name: 'Data Science and Machine Learning Fundamentals',
    issuer: 'Corporate Finance Institute® (CFI)',
    issued: 'Issued Sep 2021',
    credentialId: '39045125',
    mark: 'CFI',
    brand: 'cfi',
  },
  {
    name: 'Communication Skills',
    issuer: 'TCS iON',
    issued: 'Issued Sep 2021',
    mark: 'TCS',
    brand: 'tcs',
  },
  {
    name: 'Google Analytics Certification',
    issuer: 'Google',
    issued: 'Issued 2024',
    credentialId: '180189375',
    mark: 'G',
    brand: 'google',
  },
  {
    name: 'Master In-Demand Professional Soft Skills',
    issuer: 'LinkedIn',
    issued: 'Issued Sep 2021',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/8d9c9459c2158a267fe1a57588441ca26cdfa08085e845e4d55fd37b54e89cae/?trk=backfilled_certificate',
    mark: 'in',
    brand: 'linkedin',
  },
]

function CountUp({ value, suffix = '', duration = 1400 }: { value: number; suffix?: string; duration?: number }) {
  const [display, setDisplay] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? value : 0,
  )
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setDisplay(Math.round(eased * value))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.4 })

    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, duration])

  return (
    <strong ref={ref}>
      {display}
      {suffix && <span>{suffix}</span>}
    </strong>
  )
}

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? 'arrow-icon arrow-icon--diagonal' : 'arrow-icon'}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  )
}

function handleCardPointerMove(event: PointerEvent<HTMLElement>) {
  if (
    !window.matchMedia('(pointer: fine)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return
  }

  const bounds = event.currentTarget.getBoundingClientRect()
  const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
  const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1

  event.currentTarget.style.setProperty('--tilt-x', `${-y * 5}deg`)
  event.currentTarget.style.setProperty('--tilt-y', `${x * 5}deg`)
  event.currentTarget.style.setProperty('--spot-x', `${(x + 1) * 50}%`)
  event.currentTarget.style.setProperty('--spot-y', `${(y + 1) * 50}%`)
}

function resetCardTilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty('--tilt-x', '0deg')
  event.currentTarget.style.setProperty('--tilt-y', '0deg')
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const cursorRingRef = useRef<HTMLDivElement>(null)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const stored = localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark') return stored
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    const dot = cursorDotRef.current
    const ring = cursorRingRef.current
    if (!dot || !ring) return

    document.documentElement.classList.add('has-custom-cursor')

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let hovering = false
    let visible = false
    let frame = 0

    const onMove = (event: globalThis.PointerEvent) => {
      mouseX = event.clientX
      mouseY = event.clientY
      const target = event.target as HTMLElement | null
      hovering = !!target?.closest('a, button, .focus-card, .process-card, .tech-card, .certification-card, .education-card, .timeline-item')
      if (!visible) {
        visible = true
        dot.style.opacity = '1'
        ring.style.opacity = '1'
      }
    }

    const onLeave = () => {
      visible = false
      dot.style.opacity = '0'
      ring.style.opacity = '0'
    }

    const tick = () => {
      ringX += (mouseX - ringX) * 0.14
      ringY += (mouseY - ringY) * 0.14
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`
      ring.style.transform =
        `translate(${ringX}px, ${ringY}px) translate(-50%, -50%) scale(${hovering ? 1.9 : 1})`
      frame = window.requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    frame = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.cancelAnimationFrame(frame)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [])

  useEffect(() => {
    let frame = 0

    const updateProgress = () => {
      if (frame) return

      frame = window.requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight
        const scrollY = window.scrollY
        const progress =
          scrollableHeight > 0 ? scrollY / scrollableHeight : 0

        document.documentElement.style.setProperty(
          '--page-progress',
          String(Math.min(progress, 1)),
        )
        document.documentElement.style.setProperty('--scroll-y', `${scrollY}px`)
        document.documentElement.style.setProperty(
          '--scroll-progress',
          String(Math.min(progress, 1)),
        )
        frame = 0
      })
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
      window.cancelAnimationFrame(frame)
      document.documentElement.style.removeProperty('--page-progress')
    }
  }, [])

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('.scroll-reveal')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!('IntersectionObserver' in window) || reduceMotion) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return
    }

    document.documentElement.classList.add('has-scroll-reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0, rootMargin: '0px 0px -60px 0px' },
    )

    targets.forEach((target) => observer.observe(target))

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('has-scroll-reveal')
    }
  }, [])

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor-dot" ref={cursorDotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={cursorRingRef} aria-hidden="true" />
      <div className="depth-orb depth-orb--lime" aria-hidden="true" />
      <div className="depth-orb depth-orb--mint" aria-hidden="true" />
      <div className="depth-orb depth-orb--gold" aria-hidden="true" />
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Sumi Mol S, home" onClick={closeMenu}>
          sumi<span className="wordmark-dot">.</span>
        </a>
        <button
          className="theme-toggle"
          type="button"
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-pressed={theme === 'dark'}
          title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
          onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <span className={menuOpen ? 'menu-lines menu-lines--open' : 'menu-lines'} aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
        <nav
          className={menuOpen ? 'primary-navigation primary-navigation--open' : 'primary-navigation'}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <a href="#work" onClick={closeMenu}>My work</a>
          <a href="#process" onClick={closeMenu}>Process</a>
          <a href="#achievements" onClick={closeMenu}>Impact</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Get in touch <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero page-width depth-scene" id="home">
          <div className="hero-copy scroll-reveal scroll-reveal--left">
            <div className="eyebrow"><span className="status-dot" /> Software developer · Dubai, UAE</div>
            <h1>
              Building<br />
              reliable <span className="italic-word">digital</span><br />
              <span className="highlight-word">experiences.</span>
            </h1>
            <div className="hero-bottom">
              <p>
                I&apos;m Sumi — a software developer working across retail
                technology, data operations, and responsive web applications.
              </p>
              <a className="round-link" href="#experience" aria-label="Scroll to experience">
                <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="hero-art scroll-reveal scroll-reveal--right" aria-label="Decorative code illustration">
            <div className="art-sun" />
            <div className="art-caption art-caption--top">A PRACTICAL, PEOPLE-FIRST APPROACH</div>
            <div className="code-window" aria-hidden="true">
              <div className="code-window-bar"><i /><i /><i /><span>sumi.tsx</span></div>
              <div className="code-lines">
                <p><span className="code-muted">01</span> <b>const</b> developer = {'{'}</p>
                <p><span className="code-muted">02</span> &nbsp; focus: <em>&apos;reliable systems&apos;</em>,</p>
                <p><span className="code-muted">03</span> &nbsp; stack: [<em>&apos;React&apos;</em>, <em>&apos;TypeScript&apos;</em>],</p>
                <p><span className="code-muted">04</span> &nbsp; region: <em>&apos;GCC&apos;</em>,</p>
                <p><span className="code-muted">05</span> {'}'}</p>
                <p className="code-last"><span className="code-muted">06</span> <b>build</b>(goodThings)<span className="code-cursor" /></p>
              </div>
            </div>
          </div>
          <div className="hero-index"><span>SCROLL A LITTLE</span><span className="index-line" /></div>
        </section>

        <section className="achievements-section page-width" id="achievements">
          <div className="section-heading scroll-reveal">
            <div>
              <span className="section-kicker">PROUD OF THE NUMBERS</span>
              <h2>Achievements<span className="heading-period">.</span></h2>
            </div>
            <p>Impact across multi-brand retail<br />operations in the GCC.</p>
          </div>
          <div className="achievements-grid depth-scene">
            {achievements.map((item) => (
              <article
                className="achievement-card scroll-reveal"
                key={item.title}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={resetCardTilt}
              >
                <span className="achievement-mark" aria-hidden="true">✳</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))
            }
          </div>
        </section>

        <div className="ticker-band depth-scene" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((copy) => (
              <div className="ticker-group" key={copy}>
                {[
                  'Retail technology', 'React', 'TypeScript', 'POS systems',
                  'Data operations', 'Shopify', 'ERP support', 'UI engineering',
                ].map((word) => (
                  <span className="ticker-item" key={`${copy}-${word}`}>
                    {word}<i>✳</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="stats-row page-width scroll-reveal scroll-reveal--3d" aria-label="Career highlights">
          <div><CountUp value={5} suffix="+" /><p>years in software<br />&amp; technology</p></div>
          <div><CountUp value={150} suffix="+" /><p>retail outlets<br />supported</p></div>
          <div><CountUp value={6} /><p>GCC markets<br />UAE · Oman · Qatar · Kuwait · KSA · Bahrain</p></div>
          <div className="stats-note">Thoughtful solutions.<br />Dependable operations.</div>
        </section>

        <section className="featured-project-section page-width" id="work">
          <div className="section-heading scroll-reveal">
            <div>
              <span className="section-kicker">FEATURED WEBSITES</span>
              <h2>Work in the wild<span className="heading-period">.</span></h2>
            </div>
          </div>
          <div className="featured-project-grid depth-scene">
            {featuredProjects.map((project, index) => (
              <a
                className="featured-project-card scroll-reveal"
                href={project.url}
                target="_blank"
                rel="noreferrer"
                key={project.name}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={resetCardTilt}
              >
                <div className="featured-project-preview">
                  <img src={project.image} alt={project.imageAlt} loading="lazy" />
                </div>
                <div className="featured-project-details">
                  <span className="section-kicker">{String(index + 1).padStart(2, '0')} / LIVE WEBSITE SCREENSHOT</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <span className="featured-project-type">{project.type}</span>
                  <span className="featured-project-link">Visit website <ArrowIcon diagonal /></span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="process-section page-width" id="process">
          <div className="section-heading scroll-reveal">
            <div>
              <span className="section-kicker">HOW I WORK</span>
              <h2>From mess to method<span className="heading-period">.</span></h2>
            </div>
            <p>A simple, dependable loop<br />behind every project I touch.</p>
          </div>
          <div className="process-grid depth-scene">
            {processSteps.map((step) => (
              <article
                className={`process-card scroll-reveal scroll-reveal--3d${step.accent ? ' process-card--accent' : ''}`}
                key={step.number}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={resetCardTilt}
              >
                <span className="process-number" aria-hidden="true">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className="focus-card-rule" />
              </article>
            ))}
          </div>
        </section>

        <section className="work-section page-width" id="focus-areas">
          <div className="section-heading scroll-reveal">
            <div>
              <span className="section-kicker">WHERE I ADD VALUE</span>
              <h2>Focus areas<span className="heading-period">.</span></h2>
            </div>
            <p>Connecting reliable systems,<br />useful data, and good experiences.</p>
          </div>
          <div className="focus-card-grid depth-scene">
            {focusAreas.map((area) => (
              <article
                className="focus-card scroll-reveal"
                key={area.number}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={resetCardTilt}
              >
                <div className="focus-card-top"><span>{area.number} / 03</span><span aria-hidden="true">{area.mark}</span></div>
                <h3>{area.name}</h3>
                <p>{area.type}</p>
                <span className="focus-card-rule" />
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="skills">
          <div className="about-inner page-width">
            <span className="section-kicker">A LITTLE ABOUT HOW I WORK</span>
            <div className="about-content scroll-reveal">
              <h2>Good systems<br />make work<br /><span className="italic-word">feel easier.</span></h2>
              <div className="about-copy">
                <p>
                  I&apos;m a detail-oriented software developer with 5 years of
                  experience in data management, database systems, and retail
                  technology. I help keep multi-brand operations accurate,
                  connected, and moving.
                </p>
                <p>
                  My work spans POS and ERP support, e-commerce management, and
                  frontend development — with a focus on practical solutions,
                  clear communication, and reliable results.
                </p>
                <a className="text-link" href="#contact">Let&apos;s connect <ArrowIcon diagonal /></a>
              </div>
            </div>
            <div className="skills-block scroll-reveal scroll-reveal--3d">
              <div className="skills-heading">
                <div>
                  <span className="section-kicker">TOOLS &amp; TECHNOLOGIES</span>
                  <h3>My everyday stack<span className="heading-period">.</span></h3>
                </div>
                <p>Tools I use to build, connect, and support dependable digital experiences.</p>
              </div>
              <div className="skills-groups">
                {skillGroups.map((group) => (
                  <div className="skills-group" key={group.name}>
                    <h4>{group.name}</h4>
                    <div className="skills-list">
                      {group.technologies.map((technology) => (
                        <article className="tech-card" key={technology.name}>
                          <span className="tech-card-logo"><TechnologyLogo technology={technology} /></span>
                          <span className="tech-card-label">
                            <strong>{technology.name}</strong>
                            <small>{technology.category}</small>
                          </span>
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="experience-section page-width" id="experience">
          <div className="section-heading scroll-reveal">
            <div>
              <span className="section-kicker">THE PATH SO FAR</span>
              <h2>Experience<span className="heading-period">.</span></h2>
            </div>
            <p>Retail technology, data operations,<br />and frontend development.</p>
          </div>
          <div className="timeline depth-scene">
            {experience.map((job, index) => (
              <article
                className={`timeline-item scroll-reveal${job.current ? ' timeline-item--current' : ''}`}
                key={job.company}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={resetCardTilt}
              >
                <div className="timeline-date">
                  <span className="timeline-index">{String(index + 1).padStart(2, '0')}</span>
                  <span>{job.dates}</span>
                </div>
                <div className="timeline-content">
                  <div className="timeline-heading">
                    <span className="timeline-company-mark" aria-hidden="true">{job.mark}</span>
                    <div className="timeline-heading-copy">
                      <h3>{job.role}</h3>
                      <p>{job.company} <span>·</span> {job.location}</p>
                    </div>
                    {job.current && <span className="timeline-status"><i /> Current role</span>}
                  </div>
                  <ul>
                    {job.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                  {job.brands && <p className="brand-list"><strong>Brands supported</strong> {job.brands}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="credentials-section">
          <div className="credentials-inner page-width">
            <div className="credential-column education-panel scroll-reveal scroll-reveal--3d">
              <div className="credential-heading">
                <span className="section-kicker">LEARNING &amp; GROWING</span>
                <h2>Education<span className="heading-period">.</span></h2>
                <p>Academic foundations for a career in technology.</p>
              </div>
              <div className="education-list">
                {education.map((item) => (
                  <article
                    className="education-card"
                    key={item.abbreviation}
                    onPointerMove={handleCardPointerMove}
                    onPointerLeave={resetCardTilt}
                  >
                    <div className="education-card-top">
                      <span className="education-mark">{item.abbreviation}</span>
                      <span className="education-level">{item.level}</span>
                    </div>
                    <h3>{item.degree}</h3>
                    <p>{item.institution}</p>
                    <div className="education-card-footer">
                      <span>{item.location}</span>
                      <span>{item.years}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="credential-column certifications-panel scroll-reveal scroll-reveal--3d">
              <div className="credential-heading">
                <span className="section-kicker">ALWAYS BUILDING SKILLS</span>
                <h2>Certifications<span className="heading-period">.</span></h2>
                <p>Recognitions across analytics, data, cloud, and digital skills.</p>
                <a
                  className="credential-profile-link"
                  href="https://www.linkedin.com/in/sumi-mol-s/details/certifications/"
                  target="_blank"
                  rel="noreferrer"
                >
                  View credentials on LinkedIn <ArrowIcon diagonal />
                </a>
              </div>
              <ul className="certification-grid">
                {certifications.map((certification, index) => (
                  <li
                    className="certification-card"
                    key={`${certification.name}-${certification.issuer}`}
                    onPointerMove={handleCardPointerMove}
                    onPointerLeave={resetCardTilt}
                  >
                    <span className="certification-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <span className={`certification-mark certification-mark--${certification.brand}`} aria-hidden="true">
                      {certification.mark}
                    </span>
                    <span className="certification-copy">
                      <strong>{certification.name}</strong>
                      <small>{certification.issuer}</small>
                      <small>{certification.issued}</small>
                      {'credentialId' in certification && certification.credentialId && (
                        <small className="certification-id">Credential ID: {certification.credentialId}</small>
                      )}
                    </span>
                    {'credentialUrl' in certification && certification.credentialUrl && (
                      <a
                        className="certification-arrow"
                        href={certification.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View credential for ${certification.name}`}
                        title="View credential"
                      >
                        ↗
                      </a>
                    )}
                  </li>
                ))}
              </ul>
              <div className="language-note"><strong>Languages</strong><span>English · Malayalam · Tamil</span></div>
            </div>
          </div>
        </section>

        <section className="contact-section page-width depth-scene" id="contact">
          <div className="contact-topline scroll-reveal"><span>BASED IN DUBAI, UAE</span><span>OPEN TO WHAT&apos;S NEXT <i>↗</i></span></div>
          <h2 className="scroll-reveal">Let&apos;s build<br /><span>something useful.</span></h2>
          <div className="contact-actions scroll-reveal">
            <a className="contact-button" href="mailto:sumi.ms@outlook.com">
              Email me <ArrowIcon diagonal />
            </a>
            <a className="contact-detail" href="https://www.linkedin.com/in/sumi-mol-s" target="_blank" rel="noreferrer">
              LinkedIn <ArrowIcon diagonal />
            </a>
            <a className="contact-detail" href="https://github.com/SumiM0L" target="_blank" rel="noreferrer">
              GitHub <ArrowIcon diagonal />
            </a>
            <a className="contact-detail" href="/resume.pdf" download="Sumi-Mol-S-Resume.pdf">
              Résumé <ArrowIcon diagonal />
            </a>
          </div>
          <div className="contact-orbit" aria-hidden="true">✳</div>
        </section>
      </main>

      <footer className="site-footer page-width">
        <a className="wordmark" href="#home">sumi<span className="wordmark-dot">.</span></a>
        <span>Software developer · Dubai, UAE</span>
        <div className="footer-links">
          <a href="mailto:sumi.ms@outlook.com">Email</a>
          <a href="https://www.linkedin.com/in/sumi-mol-s" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
          <a href="https://github.com/SumiM0L" target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
          <a href="/resume.pdf" download="Sumi-Mol-S-Resume.pdf">Résumé</a>
        </div>
        <span className="copyright">© 2026 SUMI MOL S</span>
      </footer>
    </>
  )
}

export default App
