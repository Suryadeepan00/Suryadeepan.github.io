import React, { useEffect, useState } from 'react';
import './App.css';
import portraitImg from './assets/portraitUri';
import {
  blogPosts,
  certifications,
  education,
  experience,
  profile,
  projects,
  skillCategories
} from './data/portfolioData';
import {
  IconArrowUpRight,
  IconAward,
  IconBookOpen,
  IconCheck,
  IconCopy,
  IconGitHub,
  IconLayers,
  IconLinkedIn,
  IconMail,
  IconMapPin,
  IconMenu,
  IconMoon,
  IconPhone,
  IconPrinter,
  IconSun,
  IconX
} from './components/Icons';
import QueueWiseSandbox from './components/QueueWiseSandbox';
import ProjectModal from './components/ProjectModal';
import BlogModal from './components/BlogModal';
import Reveal from './components/Reveal';

const PROJECT_FILTERS = ['All', 'Java & Spring Boot', 'SQL / MySQL', 'Python & AI', 'Full Stack'];
const BLOG_FILTERS = ['All', 'Java & Spring Boot', 'Database & SQL', 'Python & AI'];
const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#resume', label: 'Resume' },
  { href: '#blog', label: 'Field Notes' },
  { href: '#contact', label: 'Contact' }
];

const MARQUEE_STACK = [
  'Java',
  'Spring Boot',
  'Spring MVC',
  'Spring Data JPA',
  'MySQL',
  'REST APIs',
  'Server-Sent Events',
  'React',
  'Node.js',
  'Python',
  'Flask',
  'Maven',
  'Postman',
  'Git'
];

function App() {
  const [theme, setTheme] = useState('light');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState('All');
  const [blogFilter, setBlogFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [copiedField, setCopiedField] = useState('');
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [formFeedback, setFormFeedback] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleCopy = async (label, value) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      }
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 2000);
    }
  };

  const handlePrintResume = () => {
    window.print();
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setFormFeedback('Please fill in your name, email address, and message.');
      return;
    }
    const mailtoSubject = encodeURIComponent(
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim()}`
    );
    const mailtoBody = encodeURIComponent(
      `Hi ${profile.shortName},\n\n${formState.message.trim()}\n\nBest regards,\n${formState.name.trim()}\n(${formState.email.trim()})`
    );
    setFormFeedback(
      `Thanks ${formState.name.trim()}! Opening your email client to send directly to ${profile.email}.`
    );
    window.location.href = `mailto:${profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  const visibleProjects =
    projectFilter === 'All'
      ? projects
      : projects.filter((p) => p.filterTags.includes(projectFilter) || p.category === projectFilter);

  const visiblePosts =
    blogFilter === 'All' ? blogPosts : blogPosts.filter((post) => post.category === blogFilter);

  return (
    <div className="portfolio-shell">
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <header className="site-header">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <span className="brand-stamp">S</span>
            <span>{profile.name}</span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm desktop-only"
              onClick={handlePrintResume}
            >
              <IconPrinter size={15} /> Print Resume
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <IconMoon /> : <IconSun />}
            </button>
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <IconX /> : <IconMenu />}
            </button>
          </div>
        </div>

        <nav className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`} aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ marginTop: 6 }}
            onClick={() => {
              setMobileMenuOpen(false);
              handlePrintResume();
            }}
          >
            <IconPrinter size={15} /> Print / Save Resume PDF
          </button>
        </nav>
      </header>

      <main id="top">
        {/* Editorial Hero with Portrait */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <p className="hero-greeting">
                <span className="wave-hand" aria-hidden="true">👋</span>
                <span>Hi, I&apos;m {profile.name} — {profile.degreeHeadline}</span>
              </p>

              <h1 className="hero-title">
                Building dependable{' '}
                <span className="hero-italic">
                  Java backend
                  <svg
                    className="hand-underline"
                    viewBox="0 0 220 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10.5C58 3.2 142 2.4 217 9.8"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{' '}
                &amp; full-stack software.
              </h1>

              <p className="hero-tagline">{profile.tagline}</p>

              <div className="hero-ctas">
                <a href="#projects" className="btn btn-primary">
                  Explore Projects <IconArrowUpRight size={17} />
                </a>
                <a href="#resume" className="btn btn-secondary">
                  Read Resume
                </a>
                <a href="#contact" className="btn btn-ghost">
                  Say Hello
                </a>
              </div>

              <div className="hero-socials">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-chip"
                >
                  <IconGitHub size={16} /> GitHub ({profile.githubHandle})
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-chip"
                >
                  <IconLinkedIn size={16} /> LinkedIn
                </a>
                <a href={`mailto:${profile.email}`} className="social-chip">
                  <IconMail size={16} /> {profile.email}
                </a>
              </div>
            </div>

            <div className="portrait-stage">
              <div className="portrait-backdrop" aria-hidden="true" />
              <div className="portrait-frame">
                <img
                  src={portraitImg}
                  alt="Portrait of Suryadeepan S, Java Backend and Full Stack Developer"
                  className="portrait-img"
                />
                <div className="portrait-caption">
                  <span className="portrait-status">
                    <span className="pulse-dot" /> Open to Java / Full Stack Roles
                  </span>
                  <span className="mono" style={{ color: 'var(--text-muted)' }}>
                    {profile.countryCode}
                  </span>
                </div>
              </div>

              <div className="floating-note">
                <div className="mono" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                  {profile.graduationBadge}
                </div>
                <div style={{ color: 'var(--text-secondary)' }}>
                  CGPA {profile.cgpa}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Flowing Stack Marquee */}
        <div className="marquee-band" aria-label="Core Technologies">
          <div className="marquee-track">
            {[...MARQUEE_STACK, ...MARQUEE_STACK].map((tech, idx) => (
              <span className="marquee-item" key={`${tech}-${idx}`}>
                <span>{tech}</span>
                <span className="marquee-sep" aria-hidden="true">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* About / Short Bio */}
        <section id="about" className="section">
          <div className="container">
            <Reveal>
              <div className="section-header">
                <div>
                  <p className="section-kicker">About Me</p>
                  <h2 className="section-title">From Hands-On Mechanics to Clean Backend Systems</h2>
                </div>
              </div>
            </Reveal>

            <div className="about-grid">
              <Reveal delay={80}>
                <div>
                  <blockquote className="bio-pullquote">
                    &ldquo;I enjoy turning real operational workflows—waiting queues, student bookings,
                    and predictive health tools—into clear, layered APIs that stay predictable under load.&rdquo;
                  </blockquote>
                  <div className="bio-copy">
                    {profile.bioParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={160}>
                <aside className="bio-ledger" aria-label="Quick Profile Facts">
                  <h3>At a Glance</h3>
                  <div className="fact-list">
                    <div className="fact-item">
                      <span className="fact-key">Degree</span>
                      <span className="fact-val">B.Tech AI &amp; Data Science</span>
                    </div>
                    <div className="fact-item">
                      <span className="fact-key">College</span>
                      <span className="fact-val">{profile.college} ({profile.cgpa} CGPA)</span>
                    </div>
                    <div className="fact-item">
                      <span className="fact-key">Internship</span>
                      <span className="fact-val">VEI Technologies (May 2025)</span>
                    </div>
                    <div className="fact-item">
                      <span className="fact-key">Backend Stack</span>
                      <span className="fact-val">Java, Spring Boot, JPA, MySQL</span>
                    </div>
                    <div className="fact-item">
                      <span className="fact-key">Web &amp; AI</span>
                      <span className="fact-val">React, Node.js, Python, Flask</span>
                    </div>
                    <div className="fact-item">
                      <span className="fact-key">Languages</span>
                      <span className="fact-val">{profile.languages.join(', ')}</span>
                    </div>
                  </div>
                </aside>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section section-alt">
          <div className="container">
            <Reveal>
              <div className="section-header">
                <div>
                  <p className="section-kicker">Selected Work</p>
                  <h2 className="section-title">Projects in Java, Spring Boot, SQL &amp; Python</h2>
                  <p className="section-subtitle">
                    REST APIs with real-time Server-Sent Events, relational MySQL persistence, and
                    Python machine learning &amp; LLM utilities.
                  </p>
                </div>

                <div className="filter-bar" role="tablist" aria-label="Filter projects by technology">
                  {PROJECT_FILTERS.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={projectFilter === filter}
                      className={`filter-pill ${projectFilter === filter ? 'active' : ''}`}
                      onClick={() => setProjectFilter(filter)}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="projects-grid">
              {visibleProjects.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 70}>
                  <article className="project-card" style={{ height: '100%' }}>
                    <div className="project-top">
                      <span className="project-category">{project.category}</span>
                      <span className="project-date">{project.date}</span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-summary">{project.summary}</p>

                    <ul className="project-bullets">
                      {project.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>

                    <div className="chip-row">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => setSelectedProject(project)}
                      >
                        <IconLayers size={15} /> Architecture &amp; API
                      </button>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-sm"
                      >
                        <IconGitHub size={15} /> GitHub
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <QueueWiseSandbox />
            </Reveal>
          </div>
        </section>

        {/* Resume Section */}
        <section id="resume" className="section">
          <div className="container">
            <Reveal>
              <div className="section-header no-print">
                <div>
                  <p className="section-kicker">Curriculum Vitae</p>
                  <h2 className="section-title">Resume</h2>
                  <p className="section-subtitle">
                    Education, internship experience, core competencies, and verified certifications.
                  </p>
                </div>
                <button type="button" className="btn btn-primary" onClick={handlePrintResume}>
                  <IconPrinter size={17} /> Print / Save Resume PDF
                </button>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="resume-paper">
                <div className="resume-banner">
                  <div className="resume-banner-identity">
                    <img
                      src={portraitImg}
                      alt="Suryadeepan S"
                      className="resume-thumb no-print"
                    />
                    <div>
                      <h3 style={{ fontSize: '1.7rem', fontWeight: 700 }}>{profile.name}</h3>
                      <p style={{ color: 'var(--accent)', fontWeight: 600, marginTop: 4 }}>
                        {profile.degreeHeadline} · {profile.role}
                      </p>
                      <div className="resume-meta">
                        <span>{profile.phone}</span>
                        <span>·</span>
                        <span>{profile.email}</span>
                        <span>·</span>
                        <span>github.com/{profile.githubHandle}</span>
                        <span>·</span>
                        <span>linkedin.com/in/{profile.linkedinHandle}</span>
                        <span>·</span>
                        <span>{profile.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="resume-objective">
                  <strong>Career Objective: </strong>
                  {profile.careerObjective}
                </div>

                <div className="resume-grid">
                  <div>
                    <div className="resume-block">
                      <h4 className="resume-block-title">Experience</h4>
                      {experience.map((exp) => (
                        <div className="timeline-item" key={exp.company}>
                          <div className="timeline-header">
                            <span className="timeline-role">{exp.role}</span>
                            <span className="timeline-period">{exp.period}</span>
                          </div>
                          <div className="timeline-org">{exp.company}</div>
                          <ul className="project-bullets" style={{ marginBottom: 10 }}>
                            {exp.points.map((pt) => (
                              <li key={pt}>{pt}</li>
                            ))}
                          </ul>
                          <div className="chip-row" style={{ marginBottom: 0 }}>
                            {exp.tech.map((t) => (
                              <span key={t} className="tech-chip">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="resume-block">
                      <h4 className="resume-block-title">Education</h4>
                      {education.map((edu) => (
                        <div className="timeline-item" key={edu.institution}>
                          <div className="timeline-header">
                            <span className="timeline-role">{edu.institution}</span>
                            <span className="timeline-period">{edu.period}</span>
                          </div>
                          <div className="timeline-org">
                            {edu.degree} — <strong>{edu.score}</strong>
                          </div>
                          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                            {edu.location}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="resume-block">
                      <h4 className="resume-block-title">Languages</h4>
                      <div className="chip-row" style={{ marginBottom: 0 }}>
                        {profile.languages.map((lang) => (
                          <span key={lang} className="tech-chip">
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="resume-block">
                      <h4 className="resume-block-title">Technical Skills</h4>
                      {skillCategories.map((cat) => (
                        <div className="skill-group" key={cat.id}>
                          <div className="skill-group-name">{cat.title}</div>
                          <div className="chip-row" style={{ marginBottom: 0 }}>
                            {cat.items.map((item) => (
                              <span key={item} className="tech-chip">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="resume-block">
                      <h4 className="resume-block-title">
                        <IconAward size={18} /> Achievements &amp; Certifications
                      </h4>
                      {certifications.map((cert) => (
                        <div className="cert-card" key={cert.title}>
                          <div className="cert-header">
                            <span className="cert-title">{cert.title}</span>
                            <span className="cert-status">{cert.status}</span>
                          </div>
                          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 4 }}>
                            {cert.issuer}
                          </div>
                          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                            {cert.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Technical Insights Blog */}
        <section id="blog" className="section section-alt">
          <div className="container">
            <Reveal>
              <div className="section-header">
                <div>
                  <p className="section-kicker">Field Notes</p>
                  <h2 className="section-title">Technical Blog &amp; Engineering Notes</h2>
                  <p className="section-subtitle">
                    Practical write-ups from building Spring Boot REST services, MySQL schemas, and
                    Python predictive apps.
                  </p>
                </div>

                <div className="filter-bar" role="tablist" aria-label="Filter blog posts by topic">
                  {BLOG_FILTERS.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={blogFilter === filter}
                      className={`filter-pill ${blogFilter === filter ? 'active' : ''}`}
                      onClick={() => setBlogFilter(filter)}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="blog-grid">
              {visiblePosts.map((post, idx) => (
                <Reveal key={post.id} delay={idx * 70}>
                  <article className="blog-card" style={{ height: '100%' }}>
                    <div className="blog-meta">
                      <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{post.category}</span>
                      <span>
                        {post.date} · {post.readTime}
                      </span>
                    </div>
                    <h3 className="blog-title">{post.title}</h3>
                    <p className="blog-excerpt">{post.excerpt}</p>

                    <div className="chip-row">
                      {post.tags.map((tag) => (
                        <span key={tag} className="tech-chip">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div style={{ marginTop: 'auto' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => setSelectedPost(post)}
                      >
                        <IconBookOpen size={15} /> Read Article
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section">
          <div className="container">
            <Reveal>
              <div className="section-header">
                <div>
                  <p className="section-kicker">Get in Touch</p>
                  <h2 className="section-title">Let&apos;s Work Together</h2>
                  <p className="section-subtitle">
                    Seeking entry-level Java Developer, Backend Developer, or Full Stack Developer
                    roles. Feel free to reach out directly.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="contact-grid">
              <Reveal delay={70}>
                <div className="contact-cards">
                  <div className="contact-card">
                    <div className="contact-card-left">
                      <div className="contact-icon">
                        <IconMail />
                      </div>
                      <div>
                        <div className="contact-label">Email</div>
                        <a href={`mailto:${profile.email}`} className="contact-value">
                          {profile.email}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleCopy('email', profile.email)}
                      aria-label="Copy email address"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <IconCheck size={14} /> Copied
                        </>
                      ) : (
                        <>
                          <IconCopy size={14} /> Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="contact-card">
                    <div className="contact-card-left">
                      <div className="contact-icon">
                        <IconPhone />
                      </div>
                      <div>
                        <div className="contact-label">Phone</div>
                        <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="contact-value">
                          {profile.phone}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleCopy('phone', profile.phone)}
                      aria-label="Copy phone number"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <IconCheck size={14} /> Copied
                        </>
                      ) : (
                        <>
                          <IconCopy size={14} /> Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="contact-card">
                    <div className="contact-card-left">
                      <div className="contact-icon">
                        <IconLinkedIn />
                      </div>
                      <div>
                        <div className="contact-label">LinkedIn</div>
                        <a
                          href={profile.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="contact-value"
                        >
                          {profile.linkedinHandle}
                        </a>
                      </div>
                    </div>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      Open <IconArrowUpRight size={14} />
                    </a>
                  </div>

                  <div className="contact-card">
                    <div className="contact-card-left">
                      <div className="contact-icon">
                        <IconGitHub />
                      </div>
                      <div>
                        <div className="contact-label">GitHub</div>
                        <a
                          href={profile.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="contact-value"
                        >
                          {profile.githubHandle}
                        </a>
                      </div>
                    </div>
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      Open <IconArrowUpRight size={14} />
                    </a>
                  </div>

                  <div className="contact-card">
                    <div className="contact-card-left">
                      <div className="contact-icon">
                        <IconMapPin size={18} />
                      </div>
                      <div>
                        <div className="contact-label">Location</div>
                        <div className="contact-value">{profile.location}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={140}>
                <form className="contact-form" onSubmit={handleContactSubmit} noValidate>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: 4 }}>Send a Direct Note</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                      Have an entry-level Java or Full Stack opportunity? Send a message directly.
                    </p>
                  </div>

                  <div className="form-row">
                    <div className="field">
                      <label htmlFor="contact-name">Your Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Recruiter or Hiring Manager"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="contact-email">Your Email</label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="you@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="Java Backend / Full Stack Developer Opportunity"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      rows="4"
                      placeholder="Tell me about the role, team, or project..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      required
                    />
                  </div>

                  {formFeedback && (
                    <div className="form-feedback" role="status">
                      {formFeedback}
                    </div>
                  )}

                  <div>
                    <button type="submit" className="btn btn-primary">
                      <IconMail size={16} /> Send Email
                    </button>
                  </div>
                </form>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {profile.name} · Java Backend &amp; Full Stack Developer
          </span>
          <span>Handcrafted with React · {profile.footerLocation}</span>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <BlogModal post={selectedPost} onClose={() => setSelectedPost(null)} />
    </div>
  );
}

export default App;
