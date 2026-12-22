import { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import portfolioDataRaw from './data/portfolio.json';
import type { AudienceMode, PortfolioData, PortfolioProject } from './types/portfolio';
import { ProjectDetailModal } from './components/ProjectDetailModal';

const data = portfolioDataRaw as PortfolioData;

export function App() {
  const { profile, projects } = data;
  const [audience, setAudience] = useState<AudienceMode>('recruiter');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  return (
    <div>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="dot" />
            <span>{profile.handle}</span>
          </div>

          <div className="topbar-actions">
            <a href="#proyectos" className="text-link">
              Proyectos
            </a>
            <a href="#quien-soy" className="text-link">
              Quién soy
            </a>

            <div className="mode-switch">
              <button
                type="button"
                className={`mode-btn ${audience === 'recruiter' ? 'active' : ''}`}
                onClick={() => setAudience('recruiter')}
              >
                Recruiter
              </button>
              <button
                type="button"
                className={`mode-btn ${audience === 'freelance' ? 'active' : ''}`}
                onClick={() => setAudience('freelance')}
              >
                Freelance
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero-clean">
          <div>
            <div className="eyebrow">● {profile.role}</div>
            <h1>
              {profile.headlinePrefix}{' '}
              <span className="serif">{profile.headlineAccent}</span>{' '}
              {profile.headlineSuffix}
            </h1>
          </div>

          <div className="hero-right">
            <p className="hero-lead">{profile.heroSummary[audience]}</p>

            <div className="hero-meta-row">
              {profile.kpis.map((kpi) => (
                <span key={kpi.label} className="meta-chip">
                  <strong>{kpi.value}</strong> · {kpi.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="section-block" id="proyectos">
          <div className="section-header">
            <h2>Proyectos &amp; Arquitecturas</h2>
            <span className="section-hint">
              Haz clic en un caso para abrir su pipeline y terminal en vivo
            </span>
          </div>

          <div className="cards-grid">
            {projects.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                className="proj-card"
                onClick={() => setActiveProject(proj)}
              >
                <div>
                  <div className="proj-card-top">
                    <div>
                      <span className="proj-domain">{proj.domain}</span>
                      <span className="proj-badge">{proj.badge}</span>
                    </div>
                    <span className="proj-index">0{idx + 1}</span>
                  </div>
                  <h3>{proj.name}</h3>
                  <p className="proj-summary">{proj.summary[audience]}</p>
                </div>

                <div className="proj-card-foot">
                  <div className="mini-stack">
                    {proj.stack.slice(0, 3).map((tech) => (
                      <span key={tech} className="mini-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="open-cta">
                    Ver pipeline <ArrowRight size={14} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="section-block" id="quien-soy">
          <div className="section-header">
            <h2>Quién soy &amp; Qué hago</h2>
            <span className="section-hint">{profile.location}</span>
          </div>

          <div className="about-split">
            <div className="bio-paragraphs">
              {profile.bioParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="stack-box">
              <div>
                <div className="stack-label">Core diario en producción</div>
                <div className="tag-cloud">
                  {profile.primaryStack.map((item) => (
                    <span key={item} className="tag-dark">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="stack-label">Lenguajes &amp; Ecosistemas</div>
                <div className="tag-cloud">
                  {profile.secondaryStack.map((item) => (
                    <span key={item} className="tag-light">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pillars-row">
            {profile.pillars.map((pillar) => (
              <article key={pillar.code} className="pillar-item">
                <div className="pillar-code">{pillar.code}</div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="footer-clean">
          <div>
            <h2 style={{ fontSize: '1.6rem', letterSpacing: '-0.02em', marginBottom: 4 }}>
              ¿Conversamos?
            </h2>
            <p className="mono" style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
              {profile.availability}
            </p>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-dark"
            >
              LinkedIn <ExternalLink size={14} />
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              GitHub (@sebaactis) <ExternalLink size={13} />
            </a>
          </div>
        </footer>
      </main>

      {activeProject && (
        <ProjectDetailModal
          project={activeProject}
          audience={audience}
          onClose={() => setActiveProject(null)}
        />
      )}
    </div>
  );
}

export default App;
