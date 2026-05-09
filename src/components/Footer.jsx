import { NavLink } from 'react-router-dom'
import { MapPin, Mail, Phone, Heart, Sparkles, ArrowRight } from 'lucide-react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__floating-cta glass-card">
          <div className="cta-content">
            <h2 className="cta-title">Ready to start your next project?</h2>
            <p className="cta-desc">Let&apos;s build something amazing together. I&apos;m currently available for freelance work and full-time opportunities.</p>
          </div>
          <NavLink to="/contact" className="btn btn-primary cta-btn">
            Let&apos;s Talk <ArrowRight size={18} />
          </NavLink>
        </div>

        <div className="footer__inner">
          <div className="footer__brand">
            <span className="footer__logo">
              <span style={{ color: 'var(--c3)' }}>&lt;</span>Usaira<span style={{ color: 'var(--c3)' }}>/&gt;</span>
            </span>
            <p className="footer__tagline">Crafting digital experiences with modern web technologies and AI.</p>
            <p className="footer__location">
              <MapPin size={16} className="inline-icon" style={{ marginRight: '6px', color: 'var(--c4)' }} />
              Chakwal, Punjab, Pakistan
            </p>
          </div>

          <div className="footer__nav">
            <h4>Quick Links</h4>
            <ul>
              {[['/', 'Home'], ['/about', 'About'], ['/projects', 'Projects'], ['/skills', 'Skills']].map(([to, label]) => (
                <li key={to}><NavLink to={to}>{label}</NavLink></li>
              ))}
            </ul>
          </div>

          <div className="footer__contact">
            <h4>Connect</h4>
            <div className="footer__socials">
              <a href="https://www.linkedin.com/in/usaira-shahbaz" target="_blank" rel="noopener noreferrer" className="social-circle" title="LinkedIn">
                <FaLinkedin size={20} />
              </a>
              <a href="https://github.com/Usaira-Shahbaz" target="_blank" rel="noopener noreferrer" className="social-circle" title="GitHub">
                <FaGithub size={20} />
              </a>
              <a href="mailto:usairashahbaz152@gmail.com" className="social-circle" title="Email">
                <Mail size={20} />
              </a>
              <a href="tel:+923038159211" className="social-circle" title="Phone">
                <Phone size={20} />
              </a>
            </div>
            <div className="footer__availability">
              <span className="status-dot"></span> Available for Work
            </div>
          </div>
        </div>


      </div>
    </footer>
  )
}
