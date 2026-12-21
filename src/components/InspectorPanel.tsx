import { ExternalLink, Lock, RotateCcw } from 'lucide-react';
import type { AudienceMode, PortfolioProject } from '../types/portfolio';

interface InspectorPanelProps {
  project: PortfolioProject;
  audience: AudienceMode;
  selectedStepIndex: number | null;
  selectedLinkIndex: number | null;
  traceLines: string[];
  onResetToProject: () => void;
}

export function InspectorPanel({
  project,
  audience,
  selectedStepIndex,
  selectedLinkIndex,
  traceLines,
  onResetToProject,
}: InspectorPanelProps) {
  const isStep = selectedStepIndex !== null;
  const isLink = selectedLinkIndex !== null;

  let badgeClass = 'ins-type type-proj';
  let badgeLabel = `RESUMEN · ${project.domain}`;
  let title = project.name;
  let body = project.summary[audience];
  let whyHeading = 'Impacto & Arquitectura:';
  let whyText = project.impact;

  if (isStep && selectedStepIndex !== null) {
    const step = project.steps[selectedStepIndex];
    badgeClass = 'ins-type type-step';
    badgeLabel = `ETAPA 0${selectedStepIndex + 1} DEL PIPELINE`;
    title = step.title;
    body = step.detail;
    whyHeading = `Componente en ${project.name}:`;
    whyText = step.subtitle;
  } else if (isLink && selectedLinkIndex !== null) {
    const link = project.links[selectedLinkIndex];
    const fromStep = project.steps[selectedLinkIndex];
    const toStep = project.steps[selectedLinkIndex + 1];
    badgeClass = 'ins-type type-skill';
    badgeLabel = 'INTERCONEXIÓN · SKILL USADA';
    title = link.skill;
    body = `Conecta "${fromStep.title}" → "${toStep.title}" dentro de ${project.name}.`;
    whyHeading = '¿Por qué esta tecnología aquí?';
    whyText = link.why;
  }

  return (
    <aside className="inspector">
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <span className={badgeClass}>{badgeLabel}</span>
          {(isStep || isLink) && (
            <button
              type="button"
              onClick={onResetToProject}
              className="mono"
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                fontSize: '0.72rem',
                color: 'var(--muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <RotateCcw size={12} /> Ver resumen
            </button>
          )}
        </div>

        <h2 className="ins-title">{title}</h2>
        <p className="ins-body">{body}</p>

        {project.confidentialNote && !isStep && !isLink && (
          <div className="conf-note">
            <Lock size={12} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
            {project.confidentialNote}
          </div>
        )}

        <div className="why-box">
          <strong>{whyHeading}</strong>
          <span>{whyText}</span>
        </div>

        <div className="stack-pills">
          {project.stack.map((tech) => (
            <span key={tech} className="pill">
              {tech}
            </span>
          ))}
        </div>

        {project.repos.length > 0 && (
          <div className="repo-links">
            {project.repos.map((repo) => (
              <a
                key={repo.url}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="repo-link"
              >
                {repo.label}
                <ExternalLink size={11} />
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="sim-box">
        <div className="sim-head">
          <span>● LIVE PIPELINE TRACE</span>
          <span>{project.metric}</span>
        </div>
        <div className="sim-log">
          {traceLines.length === 0 ? (
            <div>
              &gt; Pulsa &quot;Simular ejecución del pipeline&quot; o haz clic en cualquier skill verde ácido (⚡) para inspeccionar la arquitectura.
            </div>
          ) : (
            traceLines.map((line, i) => <div key={i}>{line}</div>)
          )}
        </div>
      </div>
    </aside>
  );
}
