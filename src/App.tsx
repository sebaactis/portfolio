import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import portfolioDataRaw from './data/portfolio.json';
import type { PortfolioData, PortfolioProject } from './types/portfolio';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { CommandPalette, type PaletteSelection } from './components/CommandPalette';

const data = portfolioDataRaw as PortfolioData;

interface ActiveModalState {
  project: PortfolioProject;
  stepIndex: number | null;
  linkIndex: number | null;
  originPoint: { x: number; y: number } | null;
}

export function App() {
  const { profile, projects } = data;
  const [activeModal, setActiveModal] = useState<ActiveModalState | null>(null);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Subtle editorial scroll reveal
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleOpenCard = (
    proj: PortfolioProject,
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setActiveModal({
      project: proj,
      stepIndex: null,
      linkIndex: null,
      originPoint: {
        x: Math.round(rect.left + rect.width / 2),
        y: Math.round(rect.top + rect.height / 2),
      },
    });
  };

  const handlePaletteSelect = (selection: PaletteSelection) => {
    setIsPaletteOpen(false);
    setActiveModal({
      project: selection.project,
      stepIndex: selection.stepIndex ?? null,
      linkIndex: selection.linkIndex ?? null,
      originPoint: null,
    });
  };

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

            <button
              type="button"
              className="search-trigger"
              onClick={() => setIsPaletteOpen(true)}
            >
              <Search size={13} />
              <span className="search-label">Buscar stack…</span>
              <kbd className="kbd-chip">Ctrl K</kbd>
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero-clean">
          <div className="reveal" data-reveal>
            <div className="eyebrow">● {profile.role}</div>
            <h1>
              {profile.headlinePrefix}{' '}
              <span className="serif">{profile.headlineAccent}</span>{' '}
              {profile.headlineSuffix}
            </h1>
          </div>

          <div className="hero-right reveal" data-reveal style={{ transitionDelay: '80ms' }}>
            <p className="hero-lead">{profile.heroSummary}</p>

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
          <div className="section-header reveal" data-reveal>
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
                className="proj-card reveal"
                data-reveal
                style={{ transitionDelay: `${idx * 65}ms` }}
                onClick={(e) => handleOpenCard(proj, e)}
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
                  <p className="proj-summary">{proj.summary}</p>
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
          <div className="section-header reveal" data-reveal>
            <h2>Quién soy &amp; Qué hago</h2>
            <span className="section-hint">{profile.location}</span>
          </div>

          <div className="about-split">
            <div className="bio-paragraphs reveal" data-reveal>
              {profile.bioParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="stack-box reveal" data-reveal style={{ transitionDelay: '90ms' }}>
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
            {profile.pillars.map((pillar, idx) => (
              <article
                key={pillar.code}
                className="pillar-item reveal"
                data-reveal
                style={{ transitionDelay: `${idx * 70}ms` }}
              >
                <div className="pillar-code">{pillar.code}</div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="footer-clean reveal" data-reveal>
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

      {activeModal && (
        <ProjectDetailModal
          project={activeModal.project}
          initialStepIndex={activeModal.stepIndex}
          initialLinkIndex={activeModal.linkIndex}
          originPoint={activeModal.originPoint}
          onClose={() => setActiveModal(null)}
        />
      )}

      <CommandPalette
        isOpen={isPaletteOpen}
        projects={projects}
        profile={profile}
        onClose={() => setIsPaletteOpen(false)}
        onSelectProject={handlePaletteSelect}
      />
    </div>
  );
}

export default App;
