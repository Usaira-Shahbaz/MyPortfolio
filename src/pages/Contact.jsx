import { useState } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import useScrollReveal from '../hooks/useScrollReveal'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = e => {
    e.preventDefault()
    const { name, email, subject, message } = form
    const mailto = `mailto:usairashahbaz152@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`
    window.open(mailto)
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const revealHeader = useScrollReveal()
  const revealInfo = useScrollReveal()
  const revealForm = useScrollReveal()

  return (
    <div className="contact page-enter">
      <section className="section">
        <div className="container">
          <div className="reveal reveal-up" ref={revealHeader}>
            <h1 className="section-title">Get In <span>Touch</span></h1>
            <p className="section-subtitle">Let's collaborate, hire, or just have a chat!</p>
          </div>

          <div className="contact__grid">
            {/* Info Cards */}
            <div className="contact__info reveal reveal-left" ref={revealInfo}>
              <div className="contact__info-intro glass-card">
                <h3>Let&apos;s Work Together</h3>
                <p>
                  I&apos;m open to full-time roles, internships, freelance projects, and
                  collaborations. Feel free to reach out — I&apos;d love to connect!
                </p>
              </div>

              {[
                { icon: <Mail size={20} color="var(--c3)" />, label: 'Email', val: 'usairashahbaz152@gmail.com', href: 'mailto:usairashahbaz152@gmail.com', id: 'contact-email' },
                { icon: <Mail size={20} color="var(--c4)" />, label: 'University Email', val: 'bscs22f27@namal.edu.pk', href: 'mailto:bscs22f27@namal.edu.pk', id: 'contact-uni-email' },
                { icon: <Phone size={20} color="var(--c5)" />, label: 'Phone', val: '+92 303 8159211', href: 'tel:+923038159211', id: 'contact-phone' },
                { icon: <FaLinkedin size={20} color="var(--c3)" />, label: 'LinkedIn', val: 'linkedin.com/in/usaira-shahbaz', href: 'https://www.linkedin.com/in/usaira-shahbaz', id: 'contact-linkedin' },
                { icon: <FaGithub size={20} color="var(--c4)" />, label: 'GitHub', val: 'github.com/Usaira-Shahbaz', href: 'https://github.com/Usaira-Shahbaz', id: 'contact-github' },
                { icon: <MapPin size={20} color="var(--c5)" />, label: 'Location', val: 'Chakwal, Punjab, Pakistan', id: 'contact-location' },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href || undefined}
                  id={item.id}
                  target={item.href?.startsWith('http') ? '_blank' : undefined}
                  rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="contact__info-item glass-card"
                  style={{ cursor: item.href ? 'pointer' : 'default' }}
                >
                  <span className="ci-icon">{item.icon}</span>
                  <div>
                    <div className="ci-label">{item.label}</div>
                    <div className="ci-val">{item.val}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Form */}
            <div className="contact__form-wrap reveal reveal-up d2" ref={revealForm}>
              <form className="contact__form glass-card" onSubmit={handleSubmit} id="contact-form">
                <h3>Send a Message</h3>
                {sent && (
                  <div className="contact__success">
                    ✅ Message opened in your email client!
                  </div>
                )}
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="cf-name">Name</label>
                    <input id="cf-name" name="name" type="text" placeholder="Your Name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cf-email">Email</label>
                    <input id="cf-email" name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="cf-subject">Subject</label>
                  <input id="cf-subject" name="subject" type="text" placeholder="Job Offer / Collaboration / Hello" value={form.subject} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="cf-message">Message</label>
                  <textarea id="cf-message" name="message" rows={6} placeholder="Write your message here..." value={form.message} onChange={handleChange} required />
                </div>
                <button type="submit" id="contact-submit-btn" className="btn btn-primary contact__submit">
                  Send Message →
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
