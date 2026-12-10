import { StrictMode, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  categories,
  projects,
  experience,
  publications,
  education,
  certifications,
  skills,
} from './data';
import type { Category, Project } from './data';
import './styles.css';

const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;

const links = {
  github: 'https://github.com/zinebadammiche',
  linkedin: 'https://www.linkedin.com/in/zineb-adammiche/',
  email: 'mailto:zinebadammiche03@gmail.com',
};

const nav = [
  ['projects', 'Work'],
  ['experience', 'Experience'],
  ['research', 'Research'],
  ['education', 'Education'],
  ['skills', 'Skills'],
  ['certifications', 'Certificates'],
  ['contact', 'Contact'],
] as const;

const filters = ['All', ...categories] as const;
const filterLabels: Record<typeof filters[number], string> = {
  All: 'All', AI: 'AI Engineering', ML: 'Data Science & ML', Data: 'Data Engineering',
  BI: 'Analytics & BI', Research: 'Research', IoT: 'IoT', Software: 'Software',
};
const portraitFiles = ['profile.jpg', 'profile.png', 'profile.jpeg', 'profile.webp'];
type Theme = 'light' | 'dark';

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

function SectionHeading({ eyebrow, title, description }: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}

function ProjectItem({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project" id={`project-${project.id}`}>
      <span className="project-number" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div>
        <p className="meta">{project.context}</p>
        <h3>{project.title}</h3>
        <p className="summary">{project.summary}</p>
        <details>
          <summary>Project details</summary>
          <div className="details">
            <h4>Approach</h4>
            <p>{project.approach}</p>
            <h4>Technical contributions</h4>
            <ul style={{ paddingInlineStart: '1.15rem', margin: '8px 0 14px', color: 'var(--muted)', fontSize: '.9rem' }}>
              {project.contributions?.map((item) => <li key={item} style={{ marginBottom: '7px' }}>{item}</li>)}
            </ul>
            <h4>Results &amp; deliverables</h4>
            <p>{project.result}</p>
            {project.link && (
              <External href={project.link}>{project.linkLabel ?? 'Project link'}</External>
            )}
          </div>
        </details>
        <p className="tools">{project.tools.join(' · ')}</p>
      </div>
    </article>
  );
}

function Portrait() {
  const [photoIndex, setPhotoIndex] = useState(0);
  const filename = portraitFiles[photoIndex];

  return (
    <figure className="portrait clean-portrait">
      {filename ? (
        <img
          key={filename}
          className="portrait-image"
          src={asset(filename)}
          alt="Zineb Adammiche, professional portrait"
          fetchPriority="high"
          decoding="async"
          style={{ width: '100%', maxWidth: 420, maxHeight: 560, height: 'auto', objectFit: 'contain' }}
          onError={() => setPhotoIndex((current) => current + 1)}
        />
      ) : (
        <div className="initials portrait-fallback" aria-label="Zineb Adammiche">ZA</div>
      )}
    </figure>
  );
}

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [filter, setFilter] = useState<Category | 'All'>('All');
  const [query, setQuery] = useState('');
  const [cv, setCv] = useState(false);
  const [menu, setMenu] = useState(false);
  const [targetProject, setTargetProject] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // The theme still works when storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    const controller = new AbortController();
    fetch(asset('cv.pdf'), { method: 'HEAD', signal: controller.signal })
      .then((response) => {
        if (!controller.signal.aborted) {
          const contentType = response.headers.get('content-type') ?? '';
          setCv(response.ok && /pdf|octet-stream/i.test(contentType));
        }
      })
      .catch(() => { /* Hide the CV link if the file cannot be verified. */ });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!menu) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenu(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [menu]);

  useEffect(() => {
    if (!targetProject) return;
    const element = document.getElementById(`project-${targetProject}`);
    if (element) {
      const details = element.querySelector('details');
      if (details) details.open = true;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      element.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
    setTargetProject(null);
  }, [targetProject]);

  const normalizedQuery = query.trim().toLowerCase();
  const visible = projects.filter((project) => {
    const matchesCategory = filter === 'All' || project.categories.includes(filter);
    const searchableText = [
      project.title, project.context, project.summary, project.approach,
      project.result, ...project.contributions, ...project.tools, ...project.categories,
    ].join(' ').toLowerCase();
    return matchesCategory && searchableText.includes(normalizedQuery);
  });

  function showProject(id: string) {
    setFilter('All');
    setQuery('');
    setTargetProject(id);
  }

  return (
    <>
      <a className="skip" href="#content">Skip to content</a>

      <header className="header">
        <div className="shell nav">
          <a className="brand" href="#home" onClick={() => setMenu(false)}>
            Zineb Adammiche<span>.</span>
          </a>
          <button
            type="button"
            className="menu-button"
            onClick={() => setMenu((current) => !current)}
            aria-expanded={menu}
            aria-controls="nav-links"
          >
            {menu ? 'Close' : 'Menu'}
          </button>
          <nav id="nav-links" className={menu ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>
            ))}
          </nav>
          <button
            type="button"
            className="theme"
            onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </div>
      </header>

      <main id="content" className="shell">
        <section id="home" className="hero" aria-label="Introduction">
          <div className="intro">
            <p className="eyebrow">Rabat, Morocco</p>
            <h1>Zineb<br />Adammiche<span>.</span></h1>
            <p className="role">AI Engineer | Data Scientist | Researcher</p>
            <p className="lead">
              I develop AI and data-driven applications, with a research focus on reliable large
              language models, agentic systems and privacy-preserving machine learning.
            </p>
            <div className="hero-actions">
              <a className="primary" href="#projects">Explore projects <span aria-hidden="true">↓</span></a>
              {cv && <a className="plain" href={asset('cv.pdf')} target="_blank" rel="noopener noreferrer">Download CV ↗</a>}
            </div>
            <div className="social">
              <External href={links.github}>GitHub</External>
              <External href={links.linkedin}>LinkedIn</External>
              <a href={links.email}>Email ↗</a>
            </div>
          </div>
          <Portrait />
        </section>

        <section id="projects" className="section">
          <SectionHeading eyebrow="Portfolio" title="Projects" description="Explore my academic, research and professional work by field." />
          <div className="filters">
            <div className="filter-group" role="group" aria-label="Filter projects">
              {filters.map((item) => (
                <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
                  {filterLabels[item]}
                </button>
              ))}
            </div>
            <label className="search">
              <span className="sr-only">Search projects</span>
              <input type="search" placeholder="Search projects…" value={query} onChange={(event) => setQuery(event.target.value)} />
            </label>
          </div>
          <p className="count" aria-live="polite">{visible.length} of {projects.length} projects</p>
          <div className="project-grid">
            {visible.map((project) => (
              <ProjectItem key={project.id} project={project} index={projects.indexOf(project)} />
            ))}
            {visible.length === 0 && <p className="empty">No projects match your search.</p>}
          </div>
        </section>

        <section id="experience" className="section">
          <SectionHeading eyebrow="Career" title="Experience" />
          {experience.map((job) => {
            const projectId = job.project;
            return (
              <article className="timeline" key={job.org}>
                <div className="time">{job.period}<span>{job.place}</span></div>
                <div>
                  <h3>{job.role}</h3>
                  <p className="institution">{job.org}</p>
                  <p>{job.text}</p>
                  <ul style={{ paddingInlineStart: '1.15rem', margin: '12px 0', color: 'var(--muted)', fontSize: '.93rem' }}>
                    {job.responsibilities?.map((item) => <li key={item} style={{ marginBottom: '6px' }}>{item}</li>)}
                  </ul>
                  <p className="tools">{job.tools?.join(' · ')}</p>
                  {projectId && <button type="button" className="text-button" onClick={() => showProject(projectId)}>Related project ↗</button>}
                </div>
              </article>
            );
          })}
        </section>

        <section id="research" className="section">
          <SectionHeading eyebrow="Academic work" title="Research & publications" />
          {publications.map((publication) => (
            <article className="publication" key={publication.title}>
              <p className="meta">{publication.type}</p>
              <h3>{publication.title}</h3>
              <p className="authors">{publication.authors}</p>
              <p>{publication.note}</p>
              {publication.url && <External href={publication.url}>Read on HAL</External>}
            </article>
          ))}
        </section>

        <section id="education" className="section">
          <SectionHeading eyebrow="Background" title="Education" />
          {education.map((degree) => (
            <article className="timeline" key={degree.date}>
              <div className="time">{degree.date}</div>
              <div>
                <h3>{degree.title}</h3>
                <p>{degree.school}</p>
              </div>
            </article>
          ))}
          <div className="honors">
            <h3>Honors</h3>
            <p>Ranked first in the 2024 graduating class — EST Salé, Mohammed V University.</p>
            <p>Second prize — AI &amp; Finance Hackathon, INSEA (2025).</p>
          </div>
        </section>

        <section id="skills" className="section">
          <SectionHeading eyebrow="Toolkit" title="Technical skills" />
          <dl className="skill-grid">
            {skills.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <p className="language"><strong>Languages:</strong> Arabic (native), French (B2), English (professional), Spanish (beginner).</p>
        </section>

        <section id="certifications" className="section">
          <SectionHeading eyebrow="Professional learning" title="Certificates" />
          <div className="certificate-list">
            {certifications.map((certificate) => (
              <article key={certificate.title}>
                <div className="meta">{certificate.issuer}</div>
                <div>
                  <h3>{certificate.title}</h3>
                  {certificate.instructors && <p>{certificate.instructors}</p>}
                  {certificate.duration && <p>{certificate.duration}</p>}
                  {certificate.url && <External href={certificate.url}>Verify credential</External>}
                </div>
                <span className="time">{certificate.date}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2>Contact</h2>
            <p>Open to AI engineering, data science and research opportunities.</p>
          </div>
          <div className="contact-links">
            <a href={links.email}>zinebadammiche03@gmail.com ↗</a>
            <External href={links.linkedin}>LinkedIn</External>
            <External href={links.github}>GitHub</External>
          </div>
        </section>
      </main>

      <footer className="shell footer">
        <span>© {new Date().getFullYear()} Zineb Adammiche</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element in index.html');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
