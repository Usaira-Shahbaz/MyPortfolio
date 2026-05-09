import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { Image, Lock, MessageSquare, Home, BarChart, Settings, Code, Cloud, Box, Database, LineChart, Zap, Globe, Laptop, Sun, Atom, Code2, BarChart2, Binary } from 'lucide-react';
import './Projects.css'

const projects = [
  {
    name: 'Parallel Image Classification',
    desc: 'Built a parallel image classification system using deep learning for large-scale datasets. Applied parallel computing techniques to optimize model training speed and scalability.',
    tech: ['Python', 'Deep Learning', 'Parallel Computing', 'Jupyter Notebook'],
    year: '2026',
    url: 'https://github.com/Usaira-Shahbaz/Parallel_Image_Classification',
    icon: <Image size={20} />,
    category: 'AI/ML',
  },
  {
    name: 'RSA Key Generator',
    desc: 'Cryptographic RSA key generation system implementing public-key cryptography algorithms in JavaScript.',
    tech: ['JavaScript', 'Cryptography'],
    year: '2026',
    url: 'https://github.com/Usaira-Shahbaz/RSA_Key_Generator',
    icon: <Lock size={20} />,
    category: 'Security',
  },
  {
    name: 'Real-Time Chat Application',
    desc: 'Developed a secure real-time messaging platform with chat rooms, user tracking, and Socket.io-based delivery.',
    tech: ['JavaScript', 'Socket.io', 'Node.js', 'Express'],
    year: '2025',
    url: 'https://github.com/Usaira-Shahbaz/Chat_Application',
    icon: <MessageSquare size={20} />,
    category: 'Full Stack',
  },
  {
    name: 'Wanderlust Clone (Vrbo)',
    desc: 'Full MERN-stack property rental application with booking functionality, Google Maps API integration, and secure authentication.',
    tech: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'EJS'],
    year: '2025',
    url: 'https://github.com/Usaira-Shahbaz/Vrbo',
    icon: <Home size={20} />,
    category: 'Full Stack',
  },
  {
    name: 'Dashboard – Data Analysis & Visualization',
    desc: 'Interactive data dashboard with rich visualizations for data analysis built with TypeScript and Angular.',
    tech: ['TypeScript', 'Angular', 'Power BI', 'Data Visualization'],
    year: '2025',
    url: 'https://github.com/Usaira-Shahbaz/DashBoard-of-Data-Analysis-and-Visualization',
    icon: <BarChart size={20} />,
    category: 'Data',
  },
  {
    name: '.NET Core Web APIs',
    desc: 'RESTful API collection built with ASP.NET Core following Web API and MVC patterns, developed during internship at Speridian Technologies.',
    tech: ['C#', 'ASP.NET Core', 'Web API', 'MVC'],
    year: '2025',
    url: 'https://github.com/Usaira-Shahbaz/.Net-Core-Web-APIs',
    icon: <Settings size={20} />,
    category: 'Backend',
  },
  {
    name: 'Angular Projects',
    desc: 'Collection of Angular-based projects exploring TypeScript, component architecture, routing, and services.',
    tech: ['TypeScript', 'Angular', 'RxJS'],
    year: '2025',
    url: 'https://github.com/Usaira-Shahbaz/Angular-Projects',
    icon: <Code size={20} />,
    category: 'Frontend',
  },
  {
    name: 'Cloud System',
    desc: 'Cloud computing system demonstrating cloud deployment patterns and web hosting on cloud platforms.',
    tech: ['HTML', 'Cloud Computing', 'Microsoft Azure'],
    year: '2025',
    url: 'https://github.com/Usaira-Shahbaz/cloudsystem',
    icon: <Cloud size={20} />,
    category: 'Cloud',
  },
  {
    name: 'Docker Deployment',
    desc: 'Containerized Python application with Docker deployment configuration and CI/CD setup.',
    tech: ['Python', 'Docker', 'CI/CD'],
    year: '2025',
    url: 'https://github.com/Usaira-Shahbaz/docker-deployment',
    icon: <Box size={20} />,
    category: 'DevOps',
  },
  {
    name: 'SQL Learning',
    desc: 'Comprehensive T-SQL learning repository covering advanced queries, stored procedures, and database design.',
    tech: ['T-SQL', 'Microsoft SQL Server', 'SSMS'],
    year: '2025',
    url: 'https://github.com/Usaira-Shahbaz/SQL-Learning',
    icon: <Database size={20} />,
    category: 'Database',
  },
  {
    name: 'Data Analysis & Visualization Project',
    desc: 'Jupyter Notebook-based data analysis and visualization project with Python libraries.',
    tech: ['Python', 'Jupyter Notebook', 'Pandas', 'Matplotlib'],
    year: '2025',
    url: 'https://github.com/Usaira-Shahbaz/Data-Analysis-and-Visualization-Project',
    icon: <LineChart size={20} />,
    category: 'Data',
  },
  {
    name: 'Compiler Construction Project',
    desc: 'Implementation of a compiler featuring lexical analysis, parsing, and code generation in Python.',
    tech: ['Python', 'Compiler Design'],
    year: '2025',
    url: 'https://github.com/Usaira-Shahbaz/Compiler_Construction_Project',
    icon: <Zap size={20} />,
    category: 'Systems',
  },
  {
    name: 'Networking Project',
    desc: 'Computer networks project implementing networking protocols and concepts.',
    tech: ['Networking', 'Protocols'],
    year: '2025',
    url: 'https://github.com/Usaira-Shahbaz/Networking_Project',
    icon: <Globe size={20} />,
    category: 'Systems',
  },
  {
    name: 'Operating System Project',
    desc: 'OS concepts implementation covering process scheduling, memory management, and synchronization.',
    tech: ['C++', 'Operating Systems'],
    year: '2025',
    url: 'https://github.com/Usaira-Shahbaz/Operating_System_Project',
    icon: <Laptop size={20} />,
    category: 'Systems',
  },
  {
    name: 'React Weather App',
    desc: 'Mini React weather application fetching live weather data from an API with a clean UI.',
    tech: ['JavaScript', 'React', 'Weather API'],
    year: '2025',
    url: 'https://github.com/Usaira-Shahbaz/React_Weather_Mini_Proejct',
    icon: <Sun size={20} />,
    category: 'Frontend',
  },
  {
    name: 'Only React',
    desc: 'React learning repository with multiple component-based mini-projects and hooks exploration.',
    tech: ['JavaScript', 'React'],
    year: '2025',
    url: 'https://github.com/Usaira-Shahbaz/OnlyReact',
    icon: <Atom size={20} />,
    category: 'Frontend',
  },
  {
    name: 'C-Python Projects',
    desc: 'Collection of Python small and large projects covering various domains and problem-solving techniques.',
    tech: ['Python'],
    year: '2025',
    url: 'https://github.com/Usaira-Shahbaz/C-Python',
    icon: <Code2 size={20} />,
    category: 'Backend',
  },
  {
    name: 'Web Development',
    desc: 'HTML/CSS/JS web development portfolio repository with multiple web projects and experiments.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    year: '2024',
    url: 'https://github.com/Usaira-Shahbaz/Web-Development',
    icon: <Globe size={20} />,
    category: 'Frontend',
  },
  {
    name: 'Database Project',
    desc: 'Database design and implementation project covering normalization, queries, and stored procedures.',
    tech: ['SQL', 'Database Design'],
    year: '2024',
    url: 'https://github.com/Usaira-Shahbaz/Database_project',
    icon: <Database size={20} />,
    category: 'Database',
  },
  {
    name: 'Data Analysis & Visualization',
    desc: 'Python-based data analysis and visualization project exploring datasets with charts and insights.',
    tech: ['Python', 'Data Analysis'],
    year: '2024',
    url: 'https://github.com/Usaira-Shahbaz/Data-analysis-and-visualization',
    icon: <BarChart2 size={20} />,
    category: 'Data',
  },
  {
    name: 'Assembly Language',
    desc: 'Low-level Assembly language programs covering arithmetic, I/O, and system calls.',
    tech: ['Assembly', 'x86'],
    year: '2024',
    url: 'https://github.com/Usaira-Shahbaz/Assembly-Language',
    icon: <Binary size={20} />,
    category: 'Systems',
  },
]

const categories = ['All', 'AI/ML', 'Full Stack', 'Frontend', 'Backend', 'Data', 'Database', 'Cloud', 'DevOps', 'Security', 'Systems', 'Other']

export default function Projects() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)
  
  const revealHeader = useScrollReveal()
  const revealFilters = useScrollReveal()
  const revealGrid = useScrollReveal()

  return (
    <div className="projects page-enter">
      <section className="section">
        <div className="container">
          <div className="reveal reveal-up" ref={revealHeader}>
            <h1 className="section-title">My <span>Projects</span></h1>
            <p className="section-subtitle">All {projects.length} GitHub repositories — from AI to full-stack to systems</p>
          </div>

          {/* Filter */}
          <div className="projects__filters reveal reveal-up d1" ref={revealFilters}>
            {categories.map(c => (
              <button
                key={c}
                id={`filter-${c.toLowerCase().replace('/','')}`}
                className={`filter-btn ${active === c ? 'filter-btn--active' : ''}`}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="projects__count reveal reveal-up d2">
            Showing <strong>{filtered.length}</strong> projects
          </div>

          <div className="projects__grid" ref={revealGrid}>
            {filtered.map((p, i) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`project-card glass-card reveal reveal-up d${Math.min(i%5+1, 5)}`}
                id={`project-${p.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`}
              >
                <div className="project-card__top">
                  <div className="project-icon">{p.icon}</div>
                  <div className="project-meta">
                    <span className="tag project-category">{p.category}</span>
                    <span className="project-year">{p.year}</span>
                  </div>
                </div>
                <h3 className="project-name">{p.name}</h3>
                <p className="project-desc">{p.desc}</p>
                <div className="project-tech">
                  {p.tech.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
                <div className="project-link">
                  View on GitHub <span>→</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
