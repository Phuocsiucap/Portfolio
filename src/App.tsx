import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  X,
} from 'lucide-react'
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
} from 'react'
import {
  AmbientWaterRipples,
  OuterWingCosmos,
  UpperCosmosLayer,
} from './components/CosmicWaterBackdrop'
import { CosmicHeroTitle } from './components/CosmicHeroTitle'
import { ProjectShowcase } from './components/ProjectShowcase'
import { ProjectThumbnail, type ProjectKind } from './components/ProjectThumbnail'
import { COMPANY, CONTACT, PROFILE, PROJECTS, SKILLS, TENURE, type Locale } from './data/portfolioData'

const LOCALE_KEY = 'portfolio-locale'

function readSavedLocale(): Locale {
  try {
    return localStorage.getItem(LOCALE_KEY) === 'vi' ? 'vi' : 'en'
  } catch {
    return 'en'
  }
}

const POSTER_COPY = {
  en: {
    headerLeftTop: 'BASED IN HANOI',
    headerLeftBottom: 'VIETNAM',
    portfolioWord: 'PORTFOLIO',
    heroLine1: 'NGUYEN',
    heroLine2: 'VAN PHUOC',
    heroRole: 'BACKEND DEVELOPER · AI INTEGRATION',
    heroIntro: 'I have a year of experience building and deploying APIs with Python, NestJS and PostgreSQL. I use AI to help hotel teams find customers and editors produce videos.',
    selectedTitle: 'Selected projects',
    selectedDesc: 'Open a project to explore its architecture, sample code and interactive demo.',
    closeProject: 'Close',
    sourceBtn: 'GitHub',
    skillsHeading: 'Skills & tools',
    impactHeading: 'Experience & education',
    figures: { months: 'Months at 3Nest', gpa: 'GPA out of 4', prize: '2nd', prizeLabel: 'University prize' },
    connectTop: 'LET’S',
    connectBottom: 'CONNECT',
    connectDesc: 'I’m open to backend development and AI integration roles in Hanoi or remotely.',
    locationLabel: 'Location',
    locationValue: 'Hanoi, Vietnam',
    emailAction: 'Send me an email',
  },
  vi: {
    headerLeftTop: 'HÀ NỘI',
    headerLeftBottom: 'VIỆT NAM',
    portfolioWord: 'HỒ SƠ NĂNG LỰC',
    heroLine1: 'NGUYỄN',
    heroLine2: 'VĂN PHƯỚC',
    heroRole: 'LẬP TRÌNH VIÊN BACKEND · TÍCH HỢP AI',
    heroIntro: 'Tôi có một năm kinh nghiệm xây dựng và triển khai API với Python, NestJS và PostgreSQL. Tôi ứng dụng AI để giúp khách sạn tìm khách hàng và hỗ trợ biên tập viên sản xuất video.',
    selectedTitle: 'Dự án tiêu biểu',
    selectedDesc: 'Chọn một dự án để xem kiến trúc, mã minh họa và thử mô phỏng.',
    closeProject: 'Đóng',
    sourceBtn: 'GitHub',
    skillsHeading: 'Kỹ năng & công cụ',
    impactHeading: 'Kinh nghiệm & học vấn',
    figures: { months: 'Tháng tại 3Nest', gpa: 'GPA thang 4', prize: 'Nhì', prizeLabel: 'Giải cấp trường' },
    connectTop: 'KẾT NỐI',
    connectBottom: 'CÙNG TÔI',
    connectDesc: 'Tôi đang tìm cơ hội phát triển backend và tích hợp AI tại Hà Nội hoặc làm việc từ xa.',
    locationLabel: 'Địa điểm',
    locationValue: 'Hà Nội, Việt Nam',
    emailAction: 'Gửi email cho tôi',
  },
}

function AnimatedMetric({
  target,
  decimals,
  locale,
  active,
}: {
  target: number
  decimals: number
  locale: Locale
  active: boolean
}) {
  const [value, setValue] = useState<number>(target)

  useEffect(() => {
    if (!active) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setValue(target)
      return
    }

    let rafId = 0
    const duration = 1050
    const start = performance.now()
    setValue(0)

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(target * eased)
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setValue(target)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [active, target])

  return <>{value.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</>
}

export function App() {
  const [locale, setLocale] = useState<Locale>(readSavedLocale)
  const [selectedProject, setSelectedProject] = useState<ProjectKind | null>(null)
  const drawerRef = useRef<HTMLElement>(null)
  const [skillsVisible, setSkillsVisible] = useState(false)
  const [projectsVisible, setProjectsVisible] = useState(false)
  const [footerVisible, setFooterVisible] = useState(false)

  const posterRef = useRef<HTMLDivElement | null>(null)
  const projectsRef = useRef<HTMLElement | null>(null)
  const experienceRef = useRef<HTMLElement | null>(null)
  const footerRef = useRef<HTMLElement | null>(null)

  const copy = POSTER_COPY[locale]
  const profile = PROFILE[locale]
  const [emailLocal, emailDomain] = CONTACT.email.split('@')

  const activeProject = PROJECTS.find(project => project.kind === selectedProject)
  useEffect(() => {
    document.documentElement.lang = locale
    try {
      localStorage.setItem(LOCALE_KEY, locale)
    } catch {
      // Storage can be unavailable in private browsing; the switch still works.
    }
  }, [locale])

  useEffect(() => {
    if (selectedProject) {
      drawerRef.current?.focus({ preventScroll: true })
      drawerRef.current?.scrollIntoView({ block: 'start' })
    }
  }, [selectedProject])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setProjectsVisible(true)
      setSkillsVisible(true)
      setFooterVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          if (entry.target === projectsRef.current) setProjectsVisible(true)
          if (entry.target === experienceRef.current) setSkillsVisible(true)
          if (entry.target === footerRef.current) setFooterVisible(true)
        }
      },
      { threshold: 0.12 }
    )

    if (projectsRef.current) observer.observe(projectsRef.current)
    if (experienceRef.current) observer.observe(experienceRef.current)
    if (footerRef.current) observer.observe(footerRef.current)

    // Safety fallback so full-page captures or non-scrolling large viewports always animate in
    const fallbackTimer = window.setTimeout(() => {
      setProjectsVisible(true)
      setSkillsVisible(true)
      setFooterVisible(true)
    }, 850)

    return () => {
      observer.disconnect()
      window.clearTimeout(fallbackTimer)
    }
  }, [])

  const handlePosterMouseMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    const el = posterRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  const toggleProject = (kind: ProjectKind) => {
    setSelectedProject(prev => (prev === kind ? null : kind))
  }

  const closeProject = () => {
    document.getElementById('project-' + selectedProject)?.focus()
    setSelectedProject(null)
  }

  return (
    <div className="site-shell" lang={locale}>
      <OuterWingCosmos />
      <AmbientWaterRipples variant="outer" />

      <div className="ceiling-lamp-wrap" aria-hidden="true">
        <span className="celestial-beacon-glow" />
        <div className="ceiling-room-beam" />
      </div>

      <div
        className="poster-sheet"
        ref={posterRef}
        onMouseMove={handlePosterMouseMove}
      >
        <div className="poster-cursor-glow" aria-hidden="true" />
        <UpperCosmosLayer />
        <AmbientWaterRipples variant="poster" />

        <div className="poster-spotlight" aria-hidden="true">
          <div className="poster-spotlight-vignette" />
          <div className="poster-spotlight-cone" />
          <div className="poster-spotlight-rays" />
          <div className="poster-spotlight-pool" />
          <span className="light-mote light-mote--1" />
          <span className="light-mote light-mote--2" />
          <span className="light-mote light-mote--3" />
          <span className="light-mote light-mote--4" />
        </div>

        <header className="topbar section-wrap">
          <a className="brand" href="#home" aria-label="Nguyen Van Phuoc, home">
            <span>{copy.headerLeftTop}</span>
            <strong>{copy.headerLeftBottom}</strong>
          </a>

          <a className="header-monogram" href="#home" aria-label="Nguyen Van Phuoc monogram">
            <span className="monogram-top">N</span>
            <i className="monogram-slash" aria-hidden="true" />
            <span className="monogram-bottom">P</span>
          </a>

          <div className="portfolio-label">
            <span>{copy.portfolioWord}</span>
            <div className="portfolio-meta-row">
              <strong className="year-gold">2026</strong>
              <span className="locale-dot" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                className="locale-switch"
                onClick={() => setLocale(prev => (prev === 'en' ? 'vi' : 'en'))}
                aria-label={locale === 'en' ? 'Chuyển sang tiếng Việt' : 'Switch to English'}
              >
                {locale === 'en' ? 'VI' : 'EN'}
              </button>
            </div>
          </div>
        </header>

        <main className="poster section-wrap">
          <section className="hero-section" id="home" aria-labelledby="hero-title">
            <div className="hero-copy">
              <CosmicHeroTitle
                line1={copy.heroLine1}
                line2={copy.heroLine2}
                locale={locale}
              />

              <p className="availability-pill hero-anim hero-anim--3">
                <span className="status-pulse-dot" aria-hidden="true" />
                <span>{copy.heroRole}</span>
              </p>

              <p className="hero-intro hero-anim hero-anim--4">{copy.heroIntro}</p>

              <div className="hero-actions hero-anim hero-anim--5">
                <a href="#projects">{copy.selectedTitle}<ArrowRight size={15} /></a>
                <a href={CONTACT.github} target="_blank" rel="noreferrer">GitHub<ArrowUpRight size={15} /></a>
                <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn<ArrowUpRight size={15} /></a>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="portrait-circle" />
              <svg className="portrait-orbit-ring" viewBox="0 0 200 200">
                <defs>
                  <linearGradient id="portraitOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6ed6e8" stopOpacity="0.52" />
                    <stop offset="50%" stopColor="#3ad0a2" stopOpacity="0.44" />
                    <stop offset="100%" stopColor="#e8bf74" stopOpacity="0.5" />
                  </linearGradient>
                </defs>
                <circle
                  cx="100"
                  cy="100"
                  r="98.5"
                  fill="none"
                  stroke="url(#portraitOrbitGrad)"
                  strokeWidth="0.95"
                  strokeDasharray="3.14 4.19"
                  strokeLinecap="round"
                />
              </svg>
              <div className="portrait-figure">
                <img
                  className="hero-portrait"
                  src="/profile-cutout.webp"
                  alt=""
                  loading="eager"
                  decoding="sync"
                />
              </div>
            </div>
          </section>

          <section
            ref={projectsRef}
            className={`selected-work-section reveal-section ${projectsVisible ? 'is-visible' : ''}`}
            id="projects"
            aria-labelledby="projects-title"
          >
            <div className="selected-work-header">
              <h2 id="projects-title" className="section-heading">{copy.selectedTitle}</h2>
              <p>{copy.selectedDesc}</p>
            </div>

            <div className="featured-project-grid">
              {PROJECTS.map((project, idx) => {
                const isSelected = selectedProject === project.kind
                return (
                  <button
                    type="button"
                    id={'project-' + project.kind}
                    className={`featured-project-card tone--${project.tone} ${
                      isSelected ? 'is-selected' : ''
                    }`}
                    style={{ '--stagger': `${idx * 90}ms` } as CSSProperties}
                    key={project.kind}
                    aria-controls={isSelected ? 'project-details' : undefined}
                    aria-expanded={isSelected}
                    onClick={() => toggleProject(project.kind)}
                  >
                    <ProjectThumbnail kind={project.kind} />

                    <span className="featured-project-meta">
                      <span className="featured-title-col">
                        <h3>{project.cardTitle}</h3>
                        <span>{project[locale].cardSubtitle}</span>
                      </span>
                      <span className="featured-project-arrow" aria-hidden="true">
                        <ArrowRight size={18} strokeWidth={1.75} />
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          {activeProject && (
            <section
              className={`case-studies-drawer tone--${activeProject.tone}`}
              id="project-details"
              tabIndex={-1}
              ref={drawerRef}
              onKeyDown={event => { if (event.key === 'Escape') closeProject() }}
              aria-label={activeProject[locale].detailTitle}
              key={activeProject.kind}
            >
              <article className="case-study-item">
                <div className="case-study-info">
                  <div className="case-study-header-row">
                    <div className="case-study-badges">
                      <span className="case-study-period">
                        {activeProject.employer && activeProject.employer + ' · '}
                        {activeProject.period}{activeProject.kind === 'ai' && ' – ' + profile.present}
                      </span>
                      <span className="case-study-highlight-pill">{activeProject.role}</span>
                    </div>

                    <button
                      type="button"
                      className="case-studies-close"
                      onClick={closeProject}
                    >
                      <X size={14} aria-hidden="true" />
                      <span>{copy.closeProject}</span>
                    </button>
                  </div>

                  <h4>{activeProject[locale].detailTitle}</h4>
                  <p className="case-study-summary">{activeProject[locale].summary}</p>

                  <ul className="case-study-bullets">
                    {activeProject[locale].bullets.map(bullet => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="case-study-stack">
                    {activeProject.stack.map(tech => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {activeProject.liveUrl && (
                      <a className="case-study-repo" href={activeProject.liveUrl} target="_blank" rel="noreferrer">
                        {profile.visit}<ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                    {activeProject.repoUrl && (
                      <a className="case-study-repo" href={activeProject.repoUrl} target="_blank" rel="noreferrer">
                        <Github size={15} aria-hidden="true" />{copy.sourceBtn}
                      </a>
                    )}
                    {!activeProject.liveUrl && !activeProject.repoUrl && (
                      <span className="case-study-internal-note">
                        <Building2 size={14} aria-hidden="true" />{profile.internal}
                      </span>
                    )}
                  </div>
                </div>

                <ProjectShowcase
                  key={activeProject.kind}
                  kind={activeProject.kind}
                  locale={locale}
                  tabsLabel={profile.tabs}
                />
              </article>
            </section>
          )}

          <section
            ref={experienceRef}
            className={`experience-band reveal-section ${skillsVisible ? 'is-visible' : ''}`}
            id="experience"
          >
            <div className="history-panel" role="group" aria-labelledby="impact-title">
              <h2 id="impact-title" className="section-heading">{copy.impactHeading}</h2>

              <div className="history-list">
                <article className="history-row tone--emerald">
                  <p className="history-figure">
                    <strong>
                      <AnimatedMetric target={12} decimals={0} locale={locale} active={skillsVisible} />
                    </strong>
                    <span>{copy.figures.months}</span>
                  </p>
                  <div>
                    <span className="history-period">{TENURE} · {copy.locationValue}</span>
                    <h3>{COMPANY}</h3>
                    <p>{profile.work}</p>
                  </div>
                </article>

                <article className="history-row tone--gold">
                  <p className="history-figure">
                    <strong>
                      <AnimatedMetric target={3.33} decimals={2} locale={locale} active={skillsVisible} />
                    </strong>
                    <span>{copy.figures.gpa}</span>
                  </p>
                  <div>
                    <span className="history-period">2022 – 2026 · {profile.degree}</span>
                    <h3>{profile.school}</h3>
                    <p>{locale === 'vi' ? 'Ngoại ngữ' : 'Languages'}: {profile.languages}</p>
                  </div>
                </article>

                <article className="history-row tone--cyan">
                  <p className="history-figure">
                    <strong>{copy.figures.prize}</strong>
                    <span>{copy.figures.prizeLabel}</span>
                  </p>
                  <div>
                    <span className="history-period">{profile.awardLabel}</span>
                    <h3>{profile.award}</h3>
                    <p>{profile.awardDetail}</p>
                    <p>{profile.certificate}</p>
                  </div>
                </article>
              </div>
            </div>

            <div className="skills-panel" role="group" aria-labelledby="skills-title">
              <h2 id="skills-title" className="section-heading">{copy.skillsHeading}</h2>

              <ul className="toolkit-list">
                {SKILLS.map(({ [locale]: label, tools, tone, Icon }, idx) => (
                  <li
                    className={`toolkit-row tone--${tone}`}
                    style={{ '--stagger': `${idx * 80}ms` } as CSSProperties}
                    key={label}
                  >
                    <strong className="toolkit-label">
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                      {label}
                    </strong>
                    <p className="toolkit-tools">{tools}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>

        <footer
          ref={footerRef}
          className={`contact-band reveal-section ${footerVisible ? 'is-visible' : ''}`}
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="contact-inner section-wrap">
            <div className="contact-copy">
              <h2 id="contact-title" className="section-heading">
                {copy.connectTop} {copy.connectBottom}
              </h2>
              <p>{copy.connectDesc}</p>
              <a className="contact-cta" href={`mailto:${CONTACT.email}`}>
                {copy.emailAction}
                <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>

            <div className="contact-cards">
              <a className="contact-tile" href={`mailto:${CONTACT.email}`}>
                <Mail size={22} strokeWidth={1.35} aria-hidden="true" />
                <span>
                  <small>Email</small>
                  <strong>
                    {emailLocal}
                    <wbr />@{emailDomain}
                  </strong>
                </span>
              </a>

              <a
                className="contact-tile"
                href={CONTACT.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={22} strokeWidth={1.35} aria-hidden="true" />
                <span>
                  <small>GitHub</small>
                  <strong>{CONTACT.githubHandle}</strong>
                </span>
              </a>

              <a className="contact-tile" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={22} strokeWidth={1.35} aria-hidden="true" />
                <span>
                  <small>LinkedIn</small>
                  <strong>Nguyễn Văn Phước</strong>
                </span>
              </a>

              <div className="contact-tile">
                <MapPin size={22} strokeWidth={1.35} aria-hidden="true" />
                <span>
                  <small>{copy.locationLabel}</small>
                  <strong>{copy.locationValue}</strong>
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
