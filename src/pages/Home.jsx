import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Trophy, Zap, Bot, Code2, Cpu, Cloud, BarChart3, ChevronDown, Download } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import useScrollReveal from '../hooks/useScrollReveal'
import './Home.css'

const roles = ['Software Engineer', 'Full Stack Developer', 'AI App Builder', 'MERN Stack Dev']

export default function Home() {
  const roleRef = useRef(null)
  const idx = useRef(0)
  const charIdx = useRef(0)
  const deleting = useRef(false)
  
  const revealHero = useScrollReveal({ threshold: 0.1 })
  const revealStats = useScrollReveal({ threshold: 0.2 })
  const revealOverview = useScrollReveal({ threshold: 0.15 })
  const revealGallery = useScrollReveal({ threshold: 0.15 })

  useEffect(() => {
    let timeout
    function type() {
      const el = roleRef.current
      if (!el) return
      const word = roles[idx.current]
      if (!deleting.current) {
        el.textContent = word.slice(0, charIdx.current + 1)
        charIdx.current++
        if (charIdx.current === word.length) {
          deleting.current = true
          timeout = setTimeout(type, 1800)
          return
        }
      } else {
        el.textContent = word.slice(0, charIdx.current - 1)
        charIdx.current--
        if (charIdx.current === 0) {
          deleting.current = false
          idx.current = (idx.current + 1) % roles.length
        }
      }
      timeout = setTimeout(type, deleting.current ? 60 : 100)
    }
    timeout = setTimeout(type, 400)
    return () => clearTimeout(timeout)
  }, [])

  return (
    <div className="home page-enter">
      {/* Hero */}
      <section className="hero" ref={revealHero}>
        <div className="container hero__inner">
          <div className="hero__content">
            <div className="hero__greeting reveal reveal-up">
              <span className="hero__hi">Hello, I&apos;m</span>
            </div>
            <h1 className="hero__name reveal reveal-up d1">
              Usaira Shahbaz<br />
              <span className="hero__name-accent">Zahid</span>
            </h1>
            <p className="hero__role reveal reveal-up d2">
              <span className="role-prefix">I am a </span>
              <span ref={roleRef} className="role-text"></span>
              <span className="role-cursor">|</span>
            </p>
            <p className="hero__bio reveal reveal-up d3">
              Software Engineer with 2+ years of experience in frontend & backend web development.
              Passionate about building AI-powered applications and practical digital solutions.
            </p>
            <div className="hero__actions reveal reveal-up d4">
              <Link to="/projects" className="btn btn-primary" id="hero-projects-btn">View Projects</Link>
              <Link to="/contact" className="btn btn-outline" id="hero-contact-btn">Hire Me</Link>
              <a
                href="https://raw.githubusercontent.com/Usaira-Shahbaz/Resume/main/My%20CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                id="hero-resume-btn"
              >
                <Download size={18} /> Resume
              </a>
            </div>
            <div className="hero__socials reveal reveal-up d5">
              <a href="https://github.com/Usaira-Shahbaz" target="_blank" rel="noopener noreferrer" id="hero-github" className="social-link"><FaGithub size={20} /></a>
              <span className="social-dot" />
              <a href="https://www.linkedin.com/in/usaira-shahbaz" target="_blank" rel="noopener noreferrer" id="hero-linkedin" className="social-link"><FaLinkedin size={20} /></a>
            </div>
          </div>

          <div className="hero__visual reveal reveal-fade d2">
            <div className="hero__avatar-wrap">
              <div className="hero__avatar animate-float">
                <img src="https://raw.githubusercontent.com/Usaira-Shahbaz/Resume/f3041591c568b5c8a114cb4a508b71beb660d71a/Photo.png" alt="Usaira Shahbaz" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              </div>
              <div className="hero__ring hero__ring-1" />
              <div className="hero__ring hero__ring-2" />
              <div className="hero__badge hero__badge-1 glass-card">
                <Trophy size={20} className="badge-icon" />
                <div>
                  <div className="badge-title">96 Percentile</div>
                  <div className="badge-sub">NSCT · HEC Pakistan</div>
                </div>
              </div>
              <div className="hero__badge hero__badge-2 glass-card">
                <Zap size={20} className="badge-icon" />
                <div>
                  <div className="badge-title">2+ Years</div>
                  <div className="badge-sub">Experience</div>
                </div>
              </div>
              <div className="hero__badge hero__badge-3 glass-card">
                <Bot size={20} className="badge-icon" />
                <div>
                  <div className="badge-title">Oracle Certified</div>
                  <div className="badge-sub">OCI GenAI Pro</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="container">
          <div className="hero__stats reveal reveal-up d3" ref={revealStats}>
            {[
              { n: '21+', l: 'GitHub Repos' },
              { n: '5+', l: 'Companies' },
              { n: '10+', l: 'Certifications' },
              { n: '2+', l: 'Years Exp' },
            ].map(s => (
              <div key={s.l} className="stat-card glass-card">
                <div className="stat-num">{s.n}</div>
                <div className="stat-label">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Overview */}
      <section className="section home__overview" ref={revealOverview}>
        <div className="container">
          <div className="overview-grid">
            {[
              { icon: <Code2 size={32} />, title: 'Full Stack Dev', desc: 'MERN Stack, ASP.NET Core, Angular – building end-to-end web solutions.' },
              { icon: <Bot size={32} />, title: 'AI & ML', desc: 'Building AI-powered apps, working with GenAI and deep learning models.' },
              { icon: <Cloud size={32} />, title: 'Cloud & DevOps', desc: 'Microsoft Azure Web Apps, CI/CD pipelines, Docker deployments.' },
              { icon: <BarChart3 size={32} />, title: 'Data Analysis', desc: 'Power BI dashboards, Python data analysis, SQL databases.' },
            ].map((item, i) => (
              <div key={i} className={`overview-card glass-card reveal reveal-up d${i+1}`}>
                <div className="overview-icon" style={{color: 'var(--c3)'}}>{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section home__gallery" ref={revealGallery}>
        <div className="container">
          <div className="reveal reveal-up">
            <h2 className="section-title" style={{textAlign: 'center', marginBottom: '40px'}}>Moments & <span>Highlights</span></h2>
          </div>
          <div className="gallery-grid">
            <div className="gallery-card glass-card reveal reveal-up d1">
              <div className="gallery-img-wrapper">
                <img src="https://raw.githubusercontent.com/Usaira-Shahbaz/Resume/main/1778301652972.jpg.jpeg" alt="Highlight 1" />
              </div>
            </div>
            <div className="gallery-card glass-card reveal reveal-up d2">
              <div className="gallery-img-wrapper">
                <img src="https://raw.githubusercontent.com/Usaira-Shahbaz/Resume/main/1778302091762.jpg.jpeg" alt="Highlight 2" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
