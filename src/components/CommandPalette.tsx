import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, CornerDownLeft, Search, Sparkles, Terminal, X, Zap } from 'lucide-react';
import type { PortfolioProfile, PortfolioProject } from '../types/portfolio';

export interface PaletteSelection {
  project: PortfolioProject;
  stepIndex?: number | null;
  linkIndex?: number | null;
}

interface CommandPaletteProps {
  isOpen: boolean;
  projects: PortfolioProject[];
  profile: PortfolioProfile;
  onClose: () => void;
  onSelectProject: (selection: PaletteSelection) => void;
}

interface SearchItem {
  id: string;
  kind: 'PROYECTO' | 'SKILL' | 'ETAPA' | 'NAVEGACIÓN';
  title: string;
  subtitle: string;
  keywords: string;
  run: () => void;
}

export function CommandPalette({
  isOpen,
  projects,
  profile,
  onClose,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = useMemo<SearchItem[]>(() => {
    const items: SearchItem[] = [];

    projects.forEach((proj) => {
      items.push({
        id: `proj-${proj.id}`,
        kind: 'PROYECTO',
        title: proj.name,
        subtitle: `${proj.domain} · ${proj.stack.slice(0, 4).join(', ')}`,
        keywords: `${proj.name} ${proj.domain} ${proj.stack.join(' ')} ${proj.summary}`.toLowerCase(),
        run: () => onSelectProject({ project: proj }),
      });

      proj.links.forEach((link, linkIdx) => {
        items.push({
          id: `link-${proj.id}-${linkIdx}`,
          kind: 'SKILL',
          title: link.skill,
          subtitle: `En ${proj.name} · ${link.why.slice(0, 72)}...`,
          keywords: `${link.skill} ${link.why} ${proj.name} ${proj.stack.join(' ')}`.toLowerCase(),
          run: () => onSelectProject({ project: proj, linkIndex: linkIdx, stepIndex: null }),
        });
      });

      proj.steps.forEach((step, stepIdx) => {
        items.push({
          id: `step-${proj.id}-${stepIdx}`,
          kind: 'ETAPA',
          title: `${step.title} (${step.subtitle})`,
          subtitle: `Paso 0${stepIdx + 1} en ${proj.name}`,
          keywords: `${step.title} ${step.subtitle} ${step.detail} ${proj.name}`.toLowerCase(),
          run: () => onSelectProject({ project: proj, stepIndex: stepIdx, linkIndex: null }),
        });
      });
    });

    items.push(
      {
        id: 'nav-projects',
        kind: 'NAVEGACIÓN',
        title: 'Ir a Proyectos & Arquitecturas',
        subtitle: 'Explorar los 4 sistemas y blueprints',
        keywords: 'proyectos arquitecturas inicio',
        run: () => {
          onClose();
          document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-about',
        kind: 'NAVEGACIÓN',
        title: 'Ir a Quién soy & Qué hago',
        subtitle: `${profile.primaryStack.join(' · ')}`,
        keywords: 'quien soy bio stack perfil aws python devops',
        run: () => {
          onClose();
          document.getElementById('quien-soy')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-linkedin',
        kind: 'NAVEGACIÓN',
        title: 'Abrir LinkedIn',
        subtitle: profile.links.linkedin,
        keywords: 'linkedin contacto perfil',
        run: () => {
          onClose();
          window.open(profile.links.linkedin, '_blank', 'noreferrer');
        },
      },
      {
        id: 'nav-github',
        kind: 'NAVEGACIÓN',
        title: 'Abrir GitHub (@sebaactis)',
        subtitle: profile.links.github,
        keywords: 'github repositorios codigo',
        run: () => {
          onClose();
          window.open(profile.links.github, '_blank', 'noreferrer');
        },
      }
    );

    return items;
  }, [projects, profile, onClose, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems.filter((item) => item.keywords.includes(q)).slice(0, 10);
  }, [allItems, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="palette-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Buscador de proyectos y tecnologías"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="palette-box">
        <div className="palette-input-row">
          <Search size={17} style={{ color: 'var(--vermilion)', flexShrink: 0 }} />
          <input
            ref={inputRef}
            type="text"
            className="palette-input"
            placeholder="Buscar tecnología, proyecto o etapa (ej: Python, Go, EventBridge, JWT)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="palette-close"
            onClick={onClose}
            aria-label="Cerrar buscador"
          >
            <X size={15} />
          </button>
        </div>

        <div className="palette-results">
          {filtered.length === 0 ? (
            <div className="palette-empty mono">
              No hay coincidencias para &quot;{query}&quot;. Prueba con Python, AWS, Go, React o Lambda.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`palette-item ${idx === activeIndex ? 'active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={item.run}
              >
                <div className="palette-item-left">
                  <span className={`palette-kind kind-${item.kind.toLowerCase()}`}>
                    {item.kind === 'SKILL' && <Zap size={10} />}
                    {item.kind === 'PROYECTO' && <Terminal size={10} />}
                    {item.kind === 'ETAPA' && <Sparkles size={10} />}
                    {item.kind === 'NAVEGACIÓN' && <ArrowUpRight size={10} />}
                    {item.kind}
                  </span>
                  <div>
                    <div className="palette-item-title">{item.title}</div>
                    <div className="palette-item-sub mono">{item.subtitle}</div>
                  </div>
                </div>
                <CornerDownLeft size={13} className="palette-enter-icon" />
              </button>
            ))
          )}
        </div>

        <div className="palette-footer mono">
          <span>↑↓ navegar · Enter abrir</span>
          <span>ESC cerrar</span>
        </div>
      </div>
    </div>
  );
}
