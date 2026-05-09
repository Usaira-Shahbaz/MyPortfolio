import useScrollReveal from '../hooks/useScrollReveal'
import { BrainCircuit, Star, Cloud, Lightbulb, Zap, Hash, Database, BarChart, FileCode2, Code2 } from 'lucide-react'
import './Certifications.css'

const certs = [
  {
    title: 'Generative AI Application Developer Certified',
    issuer: 'ULEFUSA – UETians Lahore Endowment Foundation USA',
    date: 'Mar 2026',
    credId: 'da632dd738b76a91',
    skills: ['Generative AI', 'GenAI Development'],
    icon: <BrainCircuit size={20} color="var(--bg)" />,
    color: 'var(--c3)',
    link: 'https://www.linkedin.com/in/usaira-shahbaz',
  },
  {
    title: 'Aspire Leader Program',
    issuer: 'Aspire Institute',
    date: 'Dec 2025',
    skills: ['Communication', 'Leadership'],
    icon: <Star size={20} color="var(--bg)" />,
    color: 'var(--c2)',
    link: 'https://www.linkedin.com/in/usaira-shahbaz',
  },
  {
    title: 'Certified OCI Generative AI Professional',
    issuer: 'Oracle',
    date: 'Oct 2025',
    skills: ['LLMs', 'OCI', 'GenAI', 'Cloud AI'],
    icon: <Cloud size={20} color="var(--bg)" />,
    color: 'var(--c3)',
    link: 'https://www.linkedin.com/in/usaira-shahbaz',
  },
  {
    title: 'Gemini Certified Student',
    issuer: 'Google',
    date: 'Nov 2025',
    skills: ['Prompt Engineering', 'Gemini AI'],
    icon: <Lightbulb size={20} color="var(--bg)" />,
    color: 'var(--c2)',
    link: 'https://www.linkedin.com/in/usaira-shahbaz',
  },
  {
    title: 'Nvidia Certified GenAI Practice',
    issuer: 'NVIDIA',
    date: 'Oct 2025',
    skills: ['AI', 'Machine Learning', 'GenAI', 'Deep Learning'],
    icon: <Zap size={20} color="var(--bg)" />,
    color: 'var(--c3)',
    link: 'https://www.linkedin.com/in/usaira-shahbaz',
  },
  {
    title: 'Foundational C# with Microsoft',
    issuer: 'freeCodeCamp',
    date: 'Jan 2024',
    credId: 'fccc5889f8c-1c94-4a7b-ac75-c77fd9e5ab81-fcswm',
    skills: ['C#', '.NET'],
    icon: <Hash size={20} color="var(--bg)" />,
    color: 'var(--c2)',
    link: 'https://www.linkedin.com/in/usaira-shahbaz',
  },
  {
    title: 'HackerRank SQL (Intermediate)',
    issuer: 'HackerRank',
    date: 'Jul 2024',
    credId: '7244800398F4',
    skills: ['MySQL', 'SQL'],
    icon: <Database size={20} color="var(--bg)" />,
    color: 'var(--c3)',
    link: 'https://www.linkedin.com/in/usaira-shahbaz',
  },
  {
    title: 'HackerRank SQL (Basic)',
    issuer: 'HackerRank',
    date: 'Feb 2024',
    credId: 'A4E8FAE7CA2E',
    skills: ['MySQL', 'SQL Basics'],
    icon: <Database size={20} color="var(--bg)" />,
    color: 'var(--c2)',
    link: 'https://www.linkedin.com/in/usaira-shahbaz',
  },
  {
    title: 'IBM Cognos Analytics Administrator V11',
    issuer: 'IBM',
    date: 'Jan 2024',
    skills: ['Data Visualization', 'IBM Cognos'],
    icon: <BarChart size={20} color="var(--bg)" />,
    color: 'var(--c3)',
    link: 'https://www.linkedin.com/in/usaira-shahbaz',
  },
  {
    title: 'Introduction to Programming Using Python',
    issuer: 'Kaggle',
    date: '2024',
    skills: ['Python'],
    icon: <FileCode2 size={20} color="var(--bg)" />,
    color: 'var(--c2)',
    link: 'https://www.linkedin.com/in/usaira-shahbaz',
  },
  {
    title: 'CS107: C++ Programming',
    issuer: 'Saylor University',
    date: 'Jan 2024',
    credId: '8170449684US',
    skills: ['C++'],
    icon: <Code2 size={20} color="var(--bg)" />,
    color: 'var(--c3)',
    link: 'https://www.linkedin.com/in/usaira-shahbaz',
  },
]

export default function Certifications() {
  const revealHeader = useScrollReveal()
  const revealGrid = useScrollReveal()

  return (
    <div className="certs page-enter">
      <section className="section">
        <div className="container">
          <div className="reveal reveal-up" ref={revealHeader}>
            <h1 className="section-title">Certifications & <span>Credentials</span></h1>
            <p className="section-subtitle">
              {certs.length} professional certifications — click any card to view on LinkedIn
            </p>
          </div>

          <div className="certs__grid" ref={revealGrid}>
            {certs.map((c, i) => (
              <a
                key={i}
                href={c.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`cert-card glass-card reveal reveal-up d${Math.min(i%5+1,5)}`}
                id={`cert-${i}`}
                title={`View ${c.title} on LinkedIn`}
              >
                <div className="cert-top">
                  <div className="cert-icon" style={{ borderColor: c.color }}>{c.icon}</div>
                  <div className="cert-date">{c.date}</div>
                </div>
                <h3 className="cert-title">{c.title}</h3>
                <div className="cert-issuer">
                  <span className="cert-by">by</span> {c.issuer}
                </div>
                {c.credId && (
                  <div className="cert-cred">ID: {c.credId}</div>
                )}
                <div className="cert-skills">
                  {c.skills.map(s => <span key={s} className="tag">{s}</span>)}
                </div>
                <div className="cert-view-link">
                  View Credential on LinkedIn →
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
