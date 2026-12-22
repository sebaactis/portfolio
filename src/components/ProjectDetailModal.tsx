import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ExternalLink, Lock, Play, RotateCcw, Terminal, Zap } from 'lucide-react';
import type { AudienceMode, PortfolioProject } from '../types/portfolio';

interface ProjectDetailModalProps {
  project: PortfolioProject;
  audience: AudienceMode;
  onClose: () => void;
}

interface TermLine {
  kind: 'cmd' | 'log' | 'ok';
  text: string;
}

export function ProjectDetailModal({ project, audience, onClose }: ProjectDetailModalProps) {
  const [selectedStep, setSelectedStep] = useState<number | null>(null);
  const [selectedLink, setSelectedLink] = useState<number | null>(null);
  const [runningStep, setRunningStep] = useState<number | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [termLines, setTermLines] = useState<TermLine[]>([]);
  const timerRef = useRef<number | null>(null);
  const termEndRef = useRef<HTMLDivElement>(null);

  const stopSim = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setRunningStep(null);
    setIsSimulating(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      stopSim();
    };
  }, [onClose]);

  useEffect(() => {
    termEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [termLines]);

  const handleRunSim = () => {
    stopSim();
    setTermLines([]);
    setIsSimulating(true);

    // Flatten terminalStages into timed events
    const queue: { stepIndex: number; line: TermLine }[] = [];
    project.terminalStages.forEach((stage) => {
      queue.push({
        stepIndex: stage.stepIndex,
        line: { kind: 'cmd', text: `$ ${stage.command}` },
      });
      stage.logs.forEach((log) => {
        queue.push({
          stepIndex: stage.stepIndex,
          line: { kind: log.startsWith('✓') ? 'ok' : 'log', text: log },
        });
      });
    });

    let cursor = 0;
    timerRef.current = window.setInterval(() => {
      if (cursor < queue.length) {
        const item = queue[cursor];
        setRunningStep(item.stepIndex);
        setSelectedStep(item.stepIndex);
        setSelectedLink(null);
        setTermLines((prev) => [...prev, item.line]);
        cursor += 1;
      } else {
        stopSim();
      }
    }, 900);
  };

  let kicker = `RESUMEN · ${project.domain}`;
  let title = project.name;
  let body = project.summary[audience];
  let metaNote = project.impact;

  if (selectedStep !== null) {
    const step = project.steps[selectedStep];
    kicker = `ETAPA 0${selectedStep + 1} DEL PIPELINE`;
    title = step.title;
    body = step.detail;
    metaNote = `Módulo: ${step.subtitle}`;
  } else if (selectedLink !== null) {
    const link = project.links[selectedLink];
    const fromStep = project.steps[selectedLink];
    const toStep = project.steps[selectedLink + 1];
    kicker = `SKILL CONECTORA · ${fromStep.title} → ${toStep.title}`;
    title = link.skill;
    body = link.why;
    metaNote = `Conecta "${fromStep.title}" con "${toStep.title}" en ${project.name}.`;
  }

  return (
    <div className="detail-overlay" role="dialog" aria-modal="true">
      <div className="detail-topbar">
        <div className="detail-topbar-inner">
          <button type="button" className="back-btn" onClick={onClose}>
            <ArrowLeft size={14} /> Volver a proyectos
          </button>

          <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>
            {project.domain} · ESC para cerrar
          </div>
        </div>
      </div>

      <div className="detail-body">
        <div className="detail-head">
          <span className="proj-badge">{project.badge}</span>
          <h1>{project.name}</h1>
          <p className="detail-lead">{project.summary[audience]}</p>

          {project.confidentialNote && (
            <div className="conf-banner">
              <Lock size={13} />
              {project.confidentialNote}
            </div>
          )}
        </div>

        <div className="calm-pipeline-wrap">
          <div className="calm-pipe-bar">
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>
              Haz clic en una etapa o en una skill (⚡) — o ejecuta la simulación en terminal
            </span>
            <button type="button" className="sim-trigger" onClick={handleRunSim}>
              <Play size={12} /> {isSimulating ? 'Ejecutando...' : 'Simular build & ejecución'}
            </button>
          </div>

          <div className="calm-flow">
            {project.steps.map((step, idx) => (
              <div key={step.title} style={{ display: 'contents' }}>
                <button
                  type="button"
                  className={`calm-node ${selectedStep === idx ? 'selected' : ''} ${
                    runningStep === idx ? 'pulse-step' : ''
                  }`}
                  onClick={() => {
                    setSelectedStep(idx);
                    setSelectedLink(null);
                  }}
                >
                  <div className="calm-node-num">PASO 0{idx + 1}</div>
                  <div className="calm-node-title">{step.title}</div>
                  <div className="calm-node-sub">{step.subtitle}</div>
                </button>

                {idx < project.links.length && (
                  <button
                    type="button"
                    className={`calm-skill ${selectedLink === idx ? 'selected' : ''}`}
                    onClick={() => {
                      setSelectedLink(idx);
                      setSelectedStep(null);
                    }}
                  >
                    <Zap size={11} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 4 }} />
                    {project.links[idx].skill}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="detail-bottom-grid">
          <div className="detail-explanation">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <div className="exp-kicker">{kicker}</div>
                {(selectedStep !== null || selectedLink !== null) && (
                  <button
                    type="button"
                    className="mono"
                    onClick={() => {
                      setSelectedStep(null);
                      setSelectedLink(null);
                    }}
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
              <h2>{title}</h2>
              <p className="exp-text">{body}</p>
            </div>

            <div style={{ paddingTop: 14, borderTop: '1px solid var(--border)' }}>
              <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--ink)', marginBottom: project.repos.length ? 10 : 0 }}>
                {metaNote}
              </div>

              {project.repos.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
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
          </div>

          <div className="live-terminal">
            <div className="term-bar">
              <div className="term-dots">
                <span />
                <span />
                <span />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#A1A1AA', fontSize: '0.7rem' }}>
                <Terminal size={12} /> {project.id} — live session
              </div>
            </div>

            <div className="term-body">
              {termLines.length === 0 ? (
                <div style={{ color: '#A1A1AA' }}>
                  $ Pulsa &quot;Simular build &amp; ejecución&quot; para ver en tiempo real cómo se construye y ejecuta este pipeline paso a paso.
                  <span className="term-cursor" />
                </div>
              ) : (
                <>
                  {termLines.map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.kind === 'cmd'
                          ? 'term-cmd'
                          : line.kind === 'ok'
                          ? 'term-log-ok'
                          : ''
                      }
                    >
                      {line.text}
                    </div>
                  ))}
                  {isSimulating && <span className="term-cursor" />}
                  <div ref={termEndRef} />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
