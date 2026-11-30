// src/App.jsx
import React, { useState } from 'react';
import './App.css';

// --- SVG ICONS (Zero-Dependency) ---
const GithubIcon = () => (
  <svg className="svg-icon" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.921.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path></svg>
);

const CopyIcon = () => (
  <svg className="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
);

const MailIcon = () => (
  <svg className="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
);

const TerminalIcon = () => (
  <svg className="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>
);

// --- DATA & CONTENT ---
const portfolioData = {
  profile: {
    name: "Gino Balista",
    title: "2nd-Year BSIT Student",
    status: "Available for Opportunities",
    bio: "Currently a 2nd-year BS Information Technology student still learning the ropes of both frontend and backend development. Right now, I'm building my foundation in HTML, CSS, JavaScript, React, and Next.js, alongside C++, Java, and MySQL—taking things step by step and eager to keep improving through hands-on projects.",
    snapshot: [
      { key: "role", type: "string", value: "BSIT Student & Aspiring Developer" },
      { key: "stack", type: "array", value: ["React", "Next.js", "Java", "C++", "MySQL"] },
      { key: "goal", type: "string", value: "Full-Stack Developer" }
    ]
  },
  skills: [
    { name: "CSS (Learning)", category: "Frontend", icon: "🎨" },
    { name: "JavaScript (Learning)", category: "Frontend", icon: "📜" },
    { name: "HTML (Learning)", category: "Frontend", icon: "🌐" },
    { name: "React (Learning)", category: "Frontend", icon: "⚛️" },
    { name: "Next.js (Learning)", category: "Frontend", icon: "▲" },
    { name: "Figma (Learning)", category: "Frontend", icon: "🖌️" },
    { name: "C++ (Learning)", category: "Backend", icon: "⚙️" },
    { name: "Java (Learning)", category: "Backend", icon: "☕" },
    { name: "MySQL (Learning)", category: "Backend", icon: "🗄️" },
    { name: "Firebase (Practicing)", category: "Backend", icon: "🔥" },
  ],
  projects: [
    {
      title: "BorrowBuddy",
      description: "An Android mobile app built with Java and Firebase to track borrowed items, history logs, due dates, and return statuses in real time.",
      tech: ["Java", "Android", "Firebase"],
      github: "https://github.com/ginobalista-beep/BorrowBuddy",
      live: ""
    },
    {
      title: "TaskZen",
      description: "A desktop task management application built with Java Swing and AWT that lets users organize, prioritize, and track daily tasks with deadlines.",
      tech: ["Java", "Java Swing"],
      github: "https://github.com/ginobalista-beep/TaskZen",
      live: ""
    },
    {
      title: "Personal Portfolio Website",
      description: "A responsive developer portfolio built with React and Vite to showcase my projects, technical skills, and growth as a student.",
      tech: ["React", "JavaScript", "CSS"],
      github: "https://github.com/ginobalista-beep/my-portfolio",
      live: "#hero"
    }
  ],
  contact: {
    email: "balistagino@gmail.com",
    eduEmail: "gino.balista@hcdc.edu.ph",
    github: "https://github.com/ginobalista-beep"
  }
};

// --- MAIN COMPONENT ---
function App() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [copied, setCopied] = useState(false);

  const skillCategories = ['All', ...new Set(portfolioData.skills.map(s => s.category))];
  const filteredSkills = activeFilter === 'All'
    ? portfolioData.skills
    : portfolioData.skills.filter(s => s.category === activeFilter);

  const copyEmail = () => {
    navigator.clipboard.writeText(portfolioData.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <div className="container flex-between">
          <a href="#hero" className="nav-logo">{portfolioData.profile.name}</a>
          <div className="nav-links">
            <a href="#hero">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="hero" className="hero section">
        <div className="container hero-content">
          <div>
            <span className="hero-badge">
              <span className="pulse"></span>
              {portfolioData.profile.status}
            </span>
            <h1 className="hero-title text-serif">
              I'm {portfolioData.profile.name}.<br />
              <span className="accent">{portfolioData.profile.title}</span>
            </h1>
            <p className="hero-subtitle text-muted">
              {portfolioData.profile.bio}
            </p>
            <blockquote style={{ borderLeft: '3px solid var(--accent, #646cff)', paddingLeft: '12px', margin: '16px 0 24px', fontStyle: 'italic', opacity: 0.85 }}>
              "Programming is not about typing, it's about thinking." — Rich Hickey
            </blockquote>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">View My Work</a>
              <a href="/Balista_resume.pdf" download="Balista_resume.pdf" className="btn btn-secondary">Download Resume</a>
              <a href="#contact" className="btn btn-secondary">Get in Touch</a>
            </div>
          </div>

          <div className="dev-card">
            <div className="card-header">
              <span>dev_snapshot.json</span>
              <div className="status-dot"></div>
            </div>
            <div className="code-block">
              <div><span className="keyword">const</span> <span className="prop">profile</span> = {`{`}</div>
              <div style={{ paddingLeft: '16px' }}>
                {portfolioData.profile.snapshot.map((item, index) => (
                  <div key={item.key}>
                    <span className="prop">{item.key}</span>:{' '}
                    {item.type === 'string'
                      ? <span className="string">"{item.value}"</span>
                      : `[${item.value.map(v => `"${v}"`).join(', ')}]`}
                    {index < portfolioData.profile.snapshot.length - 1 && ','}
                  </div>
                ))}
              </div>
              <div>{`};`}</div>
            </div>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="about section">
        <div className="container">
          <h2>About Me</h2>
          <div className="grid about-content">
            <p className="text-muted">
              I'm <name>{portfolioData.profile.name}</name>, an IT student focused on learning how software is built from the ground up. I spend my time practicing frontend and backend fundamentals working with tools like React, Java, and Firebase and steadily sharpening my problem-solving skills with the goal of becoming a full-stack developer.
            </p>
            <div className="about-card">
              <p className="text-muted">
                As an IT student, I spend most of my time practicing what we cover in class and figuring out how things work behind the scenes. I'm still early in my journey, but I enjoy learning new tools, fixing my own bugs, and getting better at coding one step at a time.
              </p>
              <a href="#projects" className="btn btn-secondary" style={{ marginTop: '16px', display: 'inline-block' }}>
                View My Projects
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills section">
        <div className="container">
          <h2>Technical Skills</h2>
          <div className="skills-filter">
            {skillCategories.map(category => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="grid skills-grid">
            {filteredSkills.map((skill) => (
              <div key={skill.name} className="skill-card">
                <div className="skill-header">
                  <span className="skill-icon-placeholder">{skill.icon}</span>
                  <h3>{skill.name}</h3>
                </div>
                <span className="tag">{skill.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects section">
        <div className="container">
          <h2>Projects Showcase</h2>
          <div className="grid projects-grid">
            {portfolioData.projects.map((project, index) => (
              <article key={project.title} className="project-card">
                <div className="project-img-placeholder">
                  Project 0{index + 1}
                </div>
                <div className="project-info">
                  <div className="project-tech">
                    {project.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
                  </div>
                  <h3 className="project-title text-serif">{project.title}</h3>
                  <p className="project-desc text-muted">{project.description}</p>
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer"><GithubIcon /> Code</a>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer"><TerminalIcon /> Live Demo</a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact section">
        <div className="container">
          <h2>Let's Connect</h2>
          <div className="contact-card">
            <p className="text-serif" style={{ fontSize: '24px', maxWidth: '600px', margin: '0 auto' }}>
              I'm open to connecting with fellow developers, mentors, and entry-level opportunities. Feel free to reach out!
            </p>
            <div className="contact-links-container">
              <a href={portfolioData.contact.github} target="_blank" rel="noreferrer" className="contact-link">
                <div className="icon-circle">
                  <GithubIcon />
                </div>
                GitHub
              </a>
              <div className="contact-link" style={{ cursor: 'default' }}>
                <div className="icon-circle">
                  <MailIcon />
                </div>
                <span style={{ fontSize: '12px' }}>{portfolioData.contact.email}</span>
              </div>
              {portfolioData.contact.eduEmail && (
                <div className="contact-link" style={{ cursor: 'default' }}>
                  <div className="icon-circle">
                    <MailIcon />
                  </div>
                  <span style={{ fontSize: '12px' }}>{portfolioData.contact.eduEmail}</span>
                </div>
              )}
              <button onClick={copyEmail} className="contact-link copy-btn">
                <div className="icon-circle">
                  <CopyIcon />
                </div>
                {copied ? 'Copied!' : 'Copy Email'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} {portfolioData.profile.name}. Built with React and Plain CSS.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;