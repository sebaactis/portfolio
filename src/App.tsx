import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ExternalLink } from 'lucide-react';
import portfolioDataRaw from './data/portfolio.json';
import type { AudienceMode, PortfolioData } from './types/portfolio';
import { PipelineCanvas } from './components/PipelineCanvas';
import { InspectorPanel } from './components/InspectorPanel';
import { AboutSection } from './components/AboutSection';

const data = portfolioDataRaw as PortfolioData;

export function App() {
  const { profile, projects } = data;

  const [audience, setAudience] = useState<AudienceMode>('recruiter');
  const [projectIndex, setProjectIndex] = useState(0);
  const [selectedStepIndex, setSelectedStepIndex] = useState<number | null>(null);
  const [selectedLinkIndex, setSelectedLinkIndex] = useState<number | null>(null);
  const [runningStepIndex, setRunningStepIndex] = useState<number | null>(null);
  const [traceLines, setTraceLines] = useState<string[]>([]);

  const simTimerRef = useRef<number | null>(null);
  const activeProject = projects[projectIndex];

  const stopSimulation = () => {
    if (simTimerRef.current !== null) {
      window.clearInterval(simTimerRef.current);
      simTimerRef.current = null;
    }
    setRunningStepIndex(null);
  };

  useEffect(() => {
    return () => stopSimulation();
  }, []);

  const handleSelectProject = (index: number) => {
    stopSimulation();
    setProjectIndex(index);
    setSelectedStepIndex(null);
    setSelectedLinkIndex(null);
    setTraceLines([]);
  };

  const handleSelectStep = (stepIdx: number) => {
    setSelectedStepIndex(stepIdx);
    setSelectedLinkIndex(null);
  };

  const handleSelectLink = (linkIdx: number) => {
    setSelectedLinkIndex(linkIdx);
    setSelectedStepIndex(null);
  };

  const handleRunSimulation = () => {
    stopSimulation();
    setTraceLines([]);
    let step = 0;
    const total = activeProject.steps.length;

    simTimerRef.current = window.setInterval(() => {
      if (step < total) {
        setRunningStepIndex(step);
        const line = activeProject.trace[step];
        if (line) {
          setTraceLines((prev) => [...prev, line]);
        }
        step += 1;
      } else {
        stopSimulation();
      }
    }, 450);
  };

  return (
    <div>
      <header className="site-header">
        <div className="brand">
          <span className="pulse-dot" />
          <span>{profile.handle}</span>
        </div>

        <nav className="top-nav">
          <a href="#pipelines">Pipelines &amp; Proyectos</a>
          <a href="#quien-soy">Quién soy</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <div className="mode-switch">
          <button
            type="button"
            className={`mode-btn ${audience === 'recruiter' ? 'active' : ''}`}
            onClick={() => setAudience('recruiter')}
          >
            VISTA RECRUITER
          </button>
          <button
            type="button"
            className={`mode-btn ${audience === 'freelance' ? 'active' : ''}`}
            onClick={() => setAudience('freelance')}
          >
            MODO FREELANCE
          </button>
        </div>
      </header>

      <section className="hero">
        <div>
          <div className="eyebrow">● {profile.role}</div>
          <h1>
            {profile.headlinePrefix}{' '}
            <span className="serif">{profile.headlineAccent}</span>{' '}
            {profile.headlineSuffix}
          </h1>
        </div>

        <div className="hero-right">
          <p className="hero-sub">{profile.heroSummary[audience]}</p>

          <div className="hero-cta">
            <a href="#pipelines" className="btn-primary">
              Explorar Pipelines <ArrowDownRight size={16} />
            </a>
            <a href="#quien-soy" className="btn-ghost">
              Quién soy &amp; Stack
            </a>
          </div>

          <div className="hero-kpis">
            {profile.kpis.map((kpi) => (
              <div key={kpi.label}>
                <div className="kpi-num">{kpi.value}</div>
                <div className="kpi-txt">{kpi.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="marquee">
        <div className="marquee-track">
          <span>PYTHON + AWS LAMBDA</span>
          <span className="hi">✦</span>
          <span>AMAZON EVENTBRIDGE + CLOUDFORMATION</span>
          <span className="hi">✦</span>
          <span>GITLAB CI/CD</span>
          <span className="hi">✦</span>
          <span>AI AGENTS &amp; AUTOMATION</span>
          <span className="hi">✦</span>
          <span>REACT / NEXT.JS / GO / POSTGRESQL</span>
          <span className="hi">✦</span>
          <span>PYTHON + AWS LAMBDA</span>
          <span className="hi">✦</span>
          <span>AMAZON EVENTBRIDGE + CLOUDFORMATION</span>
          <span className="hi">✦</span>
          <span>GITLAB CI/CD</span>
          <span className="hi">✦</span>
          <span>AI AGENTS &amp; AUTOMATION</span>
          <span className="hi">✦</span>
        </div>
      </div>

      <div className="proj-bar" id="pipelines">
        <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
          1 PROYECTO = 1 PIPELINE · ELIGE UN CASO:
        </div>

        <div className="proj-tabs">
          {projects.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              className={`p-tab ${idx === projectIndex ? 'active' : ''}`}
              onClick={() => handleSelectProject(idx)}
            >
              <span className="p-tab-dom">{proj.domain}</span>
              <span className="p-tab-name">{proj.name}</span>
            </button>
          ))}
        </div>
      </div>

      <section className="workspace">
        <PipelineCanvas
          project={activeProject}
          selectedStepIndex={selectedStepIndex}
          selectedLinkIndex={selectedLinkIndex}
          runningStepIndex={runningStepIndex}
          onSelectStep={handleSelectStep}
          onSelectLink={handleSelectLink}
          onRunSimulation={handleRunSimulation}
        />

        <InspectorPanel
          project={activeProject}
          audience={audience}
          selectedStepIndex={selectedStepIndex}
          selectedLinkIndex={selectedLinkIndex}
          traceLines={traceLines}
          onResetToProject={() => {
            setSelectedStepIndex(null);
            setSelectedLinkIndex(null);
          }}
        />
      </section>

      <AboutSection profile={profile} />

      <footer className="cta-band" id="contacto">
        <div>
          <h2>
            ¿Construimos algo <span className="serif">confiable</span> juntos?
          </h2>
          <p className="mono" style={{ fontSize: '0.84rem', color: '#A1A1AA', marginTop: 8 }}>
            {profile.availability}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
            style={{ background: 'var(--acid)', color: 'var(--ink)' }}
          >
            LinkedIn <ExternalLink size={15} />
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost"
            style={{ borderColor: '#fff', color: '#fff' }}
          >
            GitHub (@sebaactis) <ExternalLink size={14} />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
