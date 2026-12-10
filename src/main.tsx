import {StrictMode, useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {projects, experience, publications, education, certifications, skills} from './data';
import type {Category, Project} from './data';
import './styles.css';
const asset = (name:string) => `${import.meta.env.BASE_URL}assets/${name}`;
const links = {github:'https://github.com/zinebadammiche',linkedin:'https://www.linkedin.com/in/zineb-adammiche/',email:'mailto:zinebadammiche03@gmail.com'};
const nav = [['projects','Work'],['experience','Experience'],['research','Research'],['education','Education'],['skills','Skills'],['certifications','Certificates'],['contact','Contact']];
function External({href,children}:{href:string;children:React.ReactNode}) {return <a href={href} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>}
function ProjectItem({project,index}:{project:Project;index:number}) {return <article className="project" id={`project-${project.id}`}><span className="project-number">{String(index+1).padStart(2,'0')}</span><div><p className="meta">{project.context}</p><h3>{project.title}</h3><p className="summary">{project.summary}</p><details><summary>Project details</summary><div className="details"><h4>Approach</h4><p>{project.approach}</p><h4>Outcome</h4><p>{project.result}</p>{project.link && <External href={project.link}>{project.linkLabel ?? 'Project link'}</External>}</div></details><p className="tools">{project.tools.join(' · ')}</p></div></article>}
function App(){
 const [theme,setTheme]=useState<'light'|'dark'>(()=>{try{return localStorage.getItem('portfolio-theme')==='dark'?'dark':'light'}catch{return 'light'}});
 const [filter,setFilter]=useState<Category|'All'>('All');
 const [query,setQuery]=useState('');
 const [photo,setPhoto]=useState(true);
 const [cv,setCv]=useState(false);
 const [menu,setMenu]=useState(false);
 useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('portfolio-theme',theme)}catch{}},[theme]);
 useEffect(()=>{const controller=new AbortController();fetch(asset('cv.pdf'),{method:'HEAD',signal:controller.signal}).then(r=>setCv(r.ok&&/pdf|octet-stream/i.test(r.headers.get('content-type')??''))).catch(()=>{});return ()=>controller.abort()},[]);
 const visible=projects.filter(p=>(filter==='All'||p.categories.includes(filter))&&[p.title,p.summary,p.approach,p.result,...p.tools].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
 function showProject(id:string){setFilter('All');setQuery('');requestAnimationFrame(()=>requestAnimationFrame(()=>{const element=document.getElementById(`project-${id}`);if(element){element.querySelector('details')?.setAttribute('open','');element.scrollIntoView({behavior:'smooth',block:'start'});}}))}
 return <><a className="skip" href="#content">Skip to content</a><header className="header"><div className="shell nav"><a className="brand" href="#home">Zineb Adammiche<span>.</span></a><button className="menu-button" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-controls="nav-links">Menu</button><nav id="nav-links" className={menu?'nav-links open':'nav-links'} aria-label="Main navigation">{nav.map(([id,label])=><a key={id} href={`#${id}`} onClick={()=>setMenu(false)}>{label}</a>)}</nav><button className="theme" onClick={()=>setTheme(theme==='light'?'dark':'light')} aria-label={`Switch to ${theme==='light'?'dark':'light'} mode`}>{theme==='light'?'Dark':'Light'}</button></div></header>
 <main id="content" className="shell"><section id="home" className="hero"><div className="intro"><p className="eyebrow">Rabat, Morocco · INPT graduate</p><h1>Zineb<br/>Adammiche<span>.</span></h1><p className="role">AI Engineer &amp; Researcher</p><p className="lead">I work on machine learning and compound AI systems, with a particular interest in reliable large language models, privacy-preserving AI and data-intensive applications.</p><p className="bio">Master of Engineering in IoT &amp; Big Data. My work spans research, software development and applied data science, from model evaluation to deployment.</p><div className="hero-actions"><a className="primary" href="#projects">Selected work <span aria-hidden="true">↓</span></a>{cv&&<a className="plain" href={asset('cv.pdf')} target="_blank" rel="noopener noreferrer">Download CV ↗</a>}</div><div className="social"><External href={links.github}>GitHub</External><External href={links.linkedin}>LinkedIn</External><a href={links.email}>Email ↗</a></div></div><figure className="portrait clean-portrait">
  {photo ? (
    <img
      className="portrait-image"
      src={asset('profile.jpg')}
      alt="Zineb Adammiche, professional portrait"
      onError={() => setPhoto(false)}
    />
  ) : (
    <div className="initials portrait-fallback" aria-label="Zineb Adammiche">ZA</div>
  )}
  <figcaption className="portrait-caption">
    Rabat, Morocco <span>INPT · Class of 2026</span>
  </figcaption>
</figure></section>
 <section className="section" id="projects"><div className="heading"><div><p className="eyebrow">Portfolio</p><h2>Selected work</h2></div><p>Research, engineering and academic projects.</p></div><div className="filters"><div className="filter-group" aria-label="Filter projects">{(['All','AI & ML','Data & IoT','Software'] as const).map(item=><button key={item} aria-pressed={filter===item} onClick={()=>setFilter(item)}>{item}</button>)}</div><label className="search"><span className="sr-only">Search projects</span><input type="search" placeholder="Search projects…" value={query} onChange={e=>setQuery(e.target.value)}/></label></div><p className="count" aria-live="polite">{visible.length} of {projects.length} projects</p><div>{visible.map(p=><ProjectItem key={p.id} project={p} index={projects.indexOf(p)}/>)}{visible.length===0&&<p className="empty">No projects match your search.</p>}</div></section>
 <section className="section" id="experience"><div className="heading"><div><p className="eyebrow">Career</p><h2>Experience</h2></div></div>{experience.map(job=><article className="timeline" key={job.org}><div className="time">{job.period}<span>{job.place}</span></div><div><h3>{job.role}</h3><p className="institution">{job.org}</p><p>{job.text}</p>{job.project&&<button className="text-button" onClick={()=>showProject(job.project!)}>Related project ↗</button>}</div></article>)}</section>
 <section className="section" id="research"><div className="heading"><div><p className="eyebrow">Academic work</p><h2>Research &amp; publications</h2></div></div>{publications.map(p=><article className="publication" key={p.title}><p className="meta">{p.type}</p><h3>{p.title}</h3><p className="authors">{p.authors}</p><p>{p.note}</p>{p.url&&<External href={p.url}>Read on HAL</External>}</article>)}</section>
 <section className="section" id="education"><div className="heading"><div><p className="eyebrow">Background</p><h2>Education</h2></div></div>{education.map(e=><article className="timeline" key={e.date}><div className="time">{e.date}</div><div><h3>{e.title}</h3><p>{e.school}</p></div></article>)}<div className="honors"><h3>Honors</h3><p>Ranked first in the 2024 graduating class — EST Salé, Mohammed V University.</p><p>Second prize — AI &amp; Finance Hackathon, INSEA (2025).</p></div></section>
 <section className="section" id="skills"><div className="heading"><div><p className="eyebrow">Toolkit</p><h2>Technical skills</h2></div></div><dl className="skill-grid">{skills.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><p className="language"><strong>Languages:</strong> Arabic (native), French (B2), English (professional), Spanish (beginner).</p></section>
 <section className="section" id="certifications"><div className="heading"><div><p className="eyebrow">Professional learning</p><h2>Certificates</h2></div></div><div className="certificate-list">{certifications.map(c=><article key={c.title}><div className="meta">{c.issuer}</div><div><h3>{c.title}</h3>{c.url&&<External href={c.url}>Verify credential</External>}</div><span className="time">{c.date}</span></article>)}</div></section>
 <section id="contact" className="section contact"><div><p className="eyebrow">Get in touch</p><h2>Contact</h2><p>Open to AI engineering, data science and research opportunities.</p></div><div className="contact-links"><a href={links.email}>zinebadammiche03@gmail.com ↗</a><External href={links.linkedin}>LinkedIn</External><External href={links.github}>GitHub</External></div></section></main><footer className="shell footer"><span>© {new Date().getFullYear()} Zineb Adammiche</span><a href="#home">Back to top ↑</a></footer></>;
}
createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>);
