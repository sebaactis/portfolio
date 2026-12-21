import type { PortfolioProfile } from '../types/portfolio';

interface AboutSectionProps {
  profile: PortfolioProfile;
}

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section className="about-sec" id="quien-soy">
      <div className="about-grid">
        <div>
          <div className="eyebrow">● Quién soy &amp; Qué hago</div>
          <h2>
            Ingeniería <span className="serif" style={{ color: 'var(--vermilion)' }}>Full-Stack</span> con raíz en Cloud, DevOps e IA.
          </h2>
          <div className="bio-text">
            {profile.bioParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="stack-card">
          <div>
            <div className="stack-group-title">Core diario en producción</div>
            <div className="tag-cloud">
              {profile.primaryStack.map((item) => (
                <span key={item} className="tag-primary">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="stack-group-title">Lenguajes &amp; Ecosistemas</div>
            <div className="tag-cloud">
              {profile.secondaryStack.map((item) => (
                <span key={item} className="tag-secondary">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div
            className="mono"
            style={{
              fontSize: '0.75rem',
              color: 'var(--muted)',
              paddingTop: 12,
              borderTop: '1px solid var(--border)',
            }}
          >
            📍 {profile.location} · Todo el contenido de este portfolio se actualiza editando{' '}
            <strong style={{ color: 'var(--ink)' }}>src/data/portfolio.json</strong>.
          </div>
        </div>
      </div>

      <div className="pillars-grid">
        {profile.pillars.map((pillar) => (
          <article key={pillar.code} className="pillar-card">
            <div className="pillar-code">{pillar.code}</div>
            <h3>{pillar.title}</h3>
            <p>{pillar.description}</p>
            <div className="stack-pills" style={{ marginBottom: 0 }}>
              {pillar.tools.map((tool) => (
                <span key={tool} className="pill">
                  {tool}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
