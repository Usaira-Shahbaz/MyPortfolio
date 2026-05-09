import useScrollReveal from '../hooks/useScrollReveal'
import { Briefcase, GraduationCap, MonitorPlay, Sparkles, TerminalSquare } from 'lucide-react'
import './Experience.css'

const experiences = [
  {
    role: 'Full Stack Engineer',
    company: 'Blizzup Technologies PVT Ltd',
    period: 'Apr 2026 – Present',
    type: 'Contract · Remote',
    icon: <Sparkles size={20} color="var(--bg)" />,
    color: 'var(--c3)',
    tasks: [
      'Worked on projects for GPO (Government Production Operations)',
      'Applied modern technologies and software engineering practices',
      'Contributed to full-stack development workflows in a professional environment',
    ],
    skills: ['Full Stack Development', 'Modern Technologies'],
  },
  {
    role: 'Instructor (Teaching Assistant)',
    company: 'Namal University, Mianwali',
    period: 'Mar 2024 - Present',
    type: 'Part-time · On-site',
    icon: <GraduationCap size={20} color="var(--bg)" />,
    color: 'var(--c4)',
    tasks: [
      'Leading Object-Oriented Programming (OOP) and Database System labs.',
      'Providing technical assistance to 40+ students and grading assignments.',
    ],
    skills: ['Teaching', 'Communication', 'Mentoring'],
  },
  {
    role: 'ASP .NET Core Intern',
    company: 'Speridian Technologies',
    period: 'Jul 2024 – Sep 2024',
    type: 'Internship · On-site',
    icon: <MonitorPlay size={20} color="var(--bg)" />,
    color: 'var(--c2)',
    tasks: [
      'Developed full-stack web applications using JavaScript, TypeScript, and C# ASP.NET Core',
      'Built RESTful APIs with ASP.NET Web API and MVC patterns',
      'Worked with Microsoft SQL Server and Azure Data Studio',
    ],
    skills: ['ASP.NET Core', 'TypeScript', 'Microsoft SQL Server', 'Azure', 'SSMS'],
  },
  {
    role: 'Python Programming Intern',
    company: 'CipherByte Technologies',
    period: 'Mar 2024 – Apr 2024',
    type: 'Internship · Remote',
    icon: <TerminalSquare size={20} color="var(--bg)" />,
    color: 'var(--c3)',
    tasks: [
      'Completed a 1-month virtual internship in Python programming',
      'Gained hands-on experience developing Python applications',
      'Worked on real-world projects with experienced developers',
      'Enhanced skills in coding, debugging, and problem-solving',
    ],
    skills: ['Python'],
  },
]

export default function Experience() {
  const revealHeader = useScrollReveal()
  const revealTimeline = useScrollReveal()

  return (
    <div className="experience page-enter">
      <section className="section">
        <div className="container">
          <div className="reveal reveal-up" ref={revealHeader}>
            <h1 className="section-title">Work <span>Experience</span></h1>
            <p className="section-subtitle">My professional journey and roles</p>
          </div>

          <div className="timeline" ref={revealTimeline}>
            {experiences.map((exp, i) => (
              <div key={i} className={`timeline__item reveal reveal-up d${Math.min(i+1,5)}`}>
                <div className="timeline__dot" style={{ borderColor: exp.color }}>
                  <span>{exp.icon}</span>
                </div>
                <div className="timeline__line" />
                <div className="timeline__card glass-card">
                  <div className="exp-header">
                    <div>
                      <h3 className="exp-role">{exp.role}</h3>
                      <div className="exp-company">{exp.company}</div>
                      <div className="exp-meta">
                        <span className="exp-period">{exp.period}</span>
                        <span className="exp-type tag">{exp.type}</span>
                      </div>
                    </div>
                    <div className="exp-number">0{i + 1}</div>
                  </div>
                  <div className="exp-tasks">
                    {exp.tasks.map((t, j) => (
                      <div key={j} className="exp-task">
                        <span className="exp-bullet" style={{ color: exp.color }}>▸</span>
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>
                  <div className="exp-skills">
                    {exp.skills.map(s => <span key={s} className="tag">{s}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
