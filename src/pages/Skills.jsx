import useScrollReveal from '../hooks/useScrollReveal'
import { Layout, Server, Database, Cloud, Bot, Wrench } from 'lucide-react'
import './Skills.css'

const skillGroups = [
  {
    title: 'Frontend',
    icon: <Layout size={20} />,
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Redux', 'Angular', 'Bootstrap', 'Tailwind CSS']
  },
  {
    title: 'Backend',
    icon: <Server size={20} />,
    skills: ['Node.js', 'Express.js', 'C#', 'ASP.NET Core', 'Python', 'Flask', 'C++']
  },
  {
    title: 'Database',
    icon: <Database size={20} />,
    skills: ['MongoDB', 'SQL Server', 'MySQL', 'PostgreSQL']
  },
  {
    title: 'Cloud & DevOps',
    icon: <Cloud size={20} />,
    skills: ['Microsoft Azure', 'Docker', 'CI/CD Pipelines']
  },
  {
    title: 'AI & Data',
    icon: <Bot size={20} />,
    skills: ['Machine Learning', 'GenAI', 'NLP', 'Data Analysis', 'Power BI', 'Jupyter', 'Pandas']
  },
  {
    title: 'Tools & Others',
    icon: <Wrench size={20} />,
    skills: ['Git', 'GitHub', 'VS Code', 'Azure Data Studio', 'SSMS', 'Figma']
  }
]

const levels = [
  { name: 'JavaScript / TypeScript', pct: 90 },
  { name: 'React.js', pct: 88 },
  { name: 'Python', pct: 85 },
  { name: 'Node.js / Express', pct: 82 },
  { name: 'ASP.NET Core / C#', pct: 78 },
  { name: 'SQL / Databases', pct: 85 },
  { name: 'Machine Learning', pct: 70 },
  { name: 'Microsoft Azure', pct: 72 },
]

export default function Skills() {
  const revealHeader = useScrollReveal()
  const revealGroups = useScrollReveal()
  const revealBars = useScrollReveal()

  return (
    <div className="skills page-enter">
      <section className="section">
        <div className="container">
          <div className="reveal reveal-up" ref={revealHeader}>
            <h1 className="section-title">My <span>Skills</span></h1>
            <p className="section-subtitle">Technologies and tools I work with</p>
          </div>

          {/* Skill Groups */}
          <div className="skills__groups" ref={revealGroups}>
            {skillGroups.map((g, i) => (
              <div key={i} className={`skill-group glass-card reveal reveal-up d${Math.min(i+1,5)}`}>
                <div className="sg-header">
                  <span className="sg-icon">{g.icon}</span>
                  <h3 className="sg-title">{g.title}</h3>
                </div>
                <div className="sg-chips">
                  {g.skills.map(s => (
                    <span key={s} className="skill-chip">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Proficiency Bars */}
          <div className="skills__bars reveal reveal-up d3" ref={revealBars}>
            <h2 className="section-title" style={{marginBottom:'32px'}}>Proficiency <span>Levels</span></h2>
            <div className="bars-grid">
              {levels.map((l, i) => (
                <div key={i} className="bar-item">
                  <div className="bar-label">
                    <span>{l.name}</span>
                    <span className="bar-pct">{l.pct}%</span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ '--w': `${l.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
