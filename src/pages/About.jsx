import { Link } from 'react-router-dom'
import { MapPin, Cake, Mail, Phone, Download, Award, Medal, ShieldCheck } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa'
import useScrollReveal from '../hooks/useScrollReveal'
import './About.css'

export default function About() {
  const revealHeader = useScrollReveal()
  const revealLeft = useScrollReveal()
  const revealRight = useScrollReveal()

  return (
    <div className="about page-enter">
      <section className="section">
        <div className="container">
          <div className="about__header reveal reveal-up" ref={revealHeader}>
            <h1 className="section-title">About <span>Me</span></h1>
            <p className="section-subtitle">Know more about who I am and what drives me</p>
          </div>

          <div className="about__grid">
            <div className="about__left reveal reveal-left" ref={revealLeft}>
              <div className="about__avatar-card glass-card">
                <div className="about__avatar" style={{ overflow: 'hidden' }}>
                  <img src="https://raw.githubusercontent.com/Usaira-Shahbaz/Resume/f3041591c568b5c8a114cb4a508b71beb660d71a/Photo.png" alt="Usaira Shahbaz" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                </div>
                <h2 className="about__name">Usaira Shahbaz Zahid</h2>
                <p className="about__role-tag">Software Engineer</p>
                <div className="about__info-list">
                  <div className="info-item">
                    <span className="info-label"><MapPin size={14} className="inline-icon" /> Location</span>
                    <span className="info-value">Chakwal, Punjab, Pakistan</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label"><Cake size={14} className="inline-icon" /> Birthday</span>
                    <span className="info-value">March 24</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label"><Mail size={14} className="inline-icon" /> Email</span>
                    <span className="info-value">usairashahbaz152@gmail.com</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label"><Phone size={14} className="inline-icon" /> Phone</span>
                    <span className="info-value">+92 303 8159211</span>
                  </div>
                </div>
                <div className="about__cta-row">
                  <a
                    href="https://raw.githubusercontent.com/Usaira-Shahbaz/Resume/main/My%20CV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    id="about-resume-btn"
                  >
                    <Download size={18} /> Download Resume
                  </a>
                  <a href="https://www.linkedin.com/in/usaira-shahbaz" target="_blank" rel="noopener noreferrer" className="btn btn-outline" id="about-linkedin-btn"><FaLinkedin size={18} /> LinkedIn</a>
                </div>
              </div>
            </div>

            <div className="about__right reveal reveal-up d2" ref={revealRight}>
              <div className="about__bio glass-card">
                <h3>Who I Am</h3>
                <p>
                  I&apos;m a passionate Software Engineer currently pursuing my Bachelor of Science
                  in Computer Science at Namal University, Mianwali. With over 2 years of hands-on
                  experience, I specialize in creating AI-powered applications and robust digital
                  solutions using modern technologies.
                </p>
                <p>
                  My journey spans full-stack development with the MERN stack, .NET Core APIs,
                  Angular, and cloud deployments on Microsoft Azure. I&apos;m equally comfortable
                  on the backend and frontend, with a deep curiosity for machine learning and
                  generative AI.
                </p>
                <p>
                  Beyond coding, I serve as a Teaching Assistant at Namal University, guiding
                  students through labs and coursework — a role that strengthens my communication
                  and leadership skills.
                </p>
              </div>

              <div className="about__edu glass-card">
                <h3>🎓 Education</h3>
                <div className="edu-item">
                  <div className="edu-degree">Bachelor of Science in Computer Science</div>
                  <div className="edu-institution">Namal University, Mianwali</div>
                  <div className="edu-period">Sep 2022 – Present</div>
                  <div className="edu-fyp">
                    <strong>Final Year Project:</strong> AI-powered advertisement generation and
                    editing application with image segmentation.
                  </div>
                  <div className="edu-courses">
                    <span className="tag">Data Structures</span>
                    <span className="tag">Computer Networks</span>
                    <span className="tag">Databases</span>
                    <span className="tag">OS</span>
                    <span className="tag">OOP</span>
                    <span className="tag">Cyber Security</span>
                    <span className="tag">Cloud Computing</span>
                    <span className="tag">AI</span>
                    <span className="tag">Machine Learning</span>
                    <span className="tag">Software Engineering</span>
                  </div>
                </div>
              </div>

              <div className="about__achievements glass-card">
                <h3>🏆 Achievements</h3>
                <div className="achieve-list">
                  <div className="achieve-item">
                    <span className="achieve-icon" style={{color: 'var(--c3)'}}><Award size={24} /></span>
                    <div>
                      <div className="achieve-title">1st Position – Intermediate (FSc)</div>
                      <div className="achieve-sub">Academic Excellence</div>
                    </div>
                  </div>
                  <div className="achieve-item">
                    <span className="achieve-icon" style={{color: 'var(--c4)'}}><Medal size={24} /></span>
                    <div>
                      <div className="achieve-title">96 Percentile – NSCT</div>
                      <div className="achieve-sub">Higher Education Commission Pakistan · ~40,784 students, 199 universities, 112 cities</div>
                    </div>
                  </div>
                  <div className="achieve-item">
                    <span className="achieve-icon" style={{color: 'var(--c5)'}}><ShieldCheck size={24} /></span>
                    <div>
                      <div className="achieve-title">7th Position – 3-Day CTF Workshop</div>
                      <div className="achieve-sub">Team RDX · Namal University · OSINT, Red Teaming, Reverse Engineering</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
