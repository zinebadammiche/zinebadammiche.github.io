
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
