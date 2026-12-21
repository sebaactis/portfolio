import { useEffect, useRef } from 'react';
import { Play, Zap } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';

interface PipelineCanvasProps {
  project: PortfolioProject;
  selectedStepIndex: number | null;
  selectedLinkIndex: number | null;
  runningStepIndex: number | null;
  onSelectStep: (index: number) => void;
  onSelectLink: (index: number) => void;
  onRunSimulation: () => void;
}

export function PipelineCanvas({
  project,
  selectedStepIndex,
  selectedLinkIndex,
  runningStepIndex,
  onSelectStep,
  onSelectLink,
  onRunSimulation,
}: PipelineCanvasProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let t = 0;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      t += 0.02;
      const w = canvas.width / window.devicePixelRatio;
      const h = canvas.height / window.devicePixelRatio;
      ctx.clearRect(0, 0, w, h);

      // Subtle architectural grid
      ctx.strokeStyle = 'rgba(17, 17, 20, 0.045)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 34) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 34) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const firstNode = nodeRefs.current[0];
      const lastNode = nodeRefs.current[project.steps.length - 1];
      if (firstNode && lastNode) {
        const parentRect = stage.getBoundingClientRect();
        const r1 = firstNode.getBoundingClientRect();
        const r2 = lastNode.getBoundingClientRect();

        const isVertical = window.innerWidth <= 1080;
        const x1 = r1.left - parentRect.left + r1.width / 2;
        const y1 = r1.top - parentRect.top + r1.height / 2;
        const x2 = r2.left - parentRect.left + r2.width / 2;
        const y2 = r2.top - parentRect.top + r2.height / 2;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(isVertical ? x1 : x2, isVertical ? y2 : y1);
        ctx.strokeStyle = 'rgba(255, 59, 0, 0.35)';
        ctx.lineWidth = 3;
        ctx.setLineDash([8, 8]);
        ctx.lineDashOffset = -t * 28;
        ctx.stroke();
        ctx.setLineDash([]);

        for (let k = 0; k < 3; k++) {
          const u = (t * 0.25 + k * 0.33) % 1;
          const px = isVertical ? x1 : x1 + (x2 - x1) * u;
          const py = isVertical ? y1 + (y2 - y1) * u : y1;
          ctx.beginPath();
          ctx.arc(px, py, 5, 0, Math.PI * 2);
          ctx.fillStyle = '#FF3B00';
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [project.id, project.steps.length]);

  return (
    <div className="pipeline-stage" ref={stageRef}>
      <canvas className="pipe-canvas" ref={canvasRef} />

      <div className="stage-top">
        <div className="stage-badge">
          {project.badge} · {project.domain}
        </div>
        <button type="button" className="run-pipe-btn" onClick={onRunSimulation}>
          <Play size={13} />
          Simular ejecución del pipeline
        </button>
      </div>

      <div className="pipe-flow">
        {project.steps.map((step, idx) => (
          <div key={step.title} style={{ display: 'contents' }}>
            <button
              type="button"
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
              className={`step-node ${selectedStepIndex === idx ? 'active-step' : ''} ${
                runningStepIndex === idx ? 'running' : ''
              }`}
              onClick={() => onSelectStep(idx)}
            >
              <div className="step-num">PASO 0{idx + 1}</div>
              <div className="step-title">{step.title}</div>
              <div className="step-sub">{step.subtitle}</div>
            </button>

            {idx < project.links.length && (
              <button
                type="button"
                className={`skill-link ${selectedLinkIndex === idx ? 'selected-skill' : ''}`}
                onClick={() => onSelectLink(idx)}
              >
                <Zap size={11} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 4 }} />
                {project.links[idx].skill}
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="stage-legend">
        <span>[ □ ] Etapa del flujo (clic para detalle)</span>
        <span>[ ⬭ Verde Ácido ] Skill conectora (clic para ver el porqué)</span>
      </div>
    </div>
  );
}
