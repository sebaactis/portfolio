# Sebastian Actis — Portfolio Interactivo

Portfolio personal construido con **React 19 + TypeScript + Vite 8**, con estética editorial y arquitectura **100% declarativa en JSON**.

Cada proyecto se presenta como un **pipeline interactivo**: al abrirlo se muestran sus etapas, las **skills conectoras (`⚡`)** con el porqué de cada decisión técnica y una **simulación paso a paso en terminal** sincronizada con el flujo.

## Características principales

- **1 Proyecto = 1 Pipeline (`ProjectDetailModal.tsx`):** vista dedicada con apertura suave desde cada tarjeta, explicación por etapa o por skill conectora, y pulso de datos activo durante la simulación.
- **Buscador rápido / Command Palette (`Ctrl + K` / `⌘K`):** búsqueda instantánea (`CommandPalette.tsx`) por proyecto, tecnología, etapa del pipeline o accesos directos.
- **Scroll reveal editorial:** transiciones sutiles al hacer scroll con `IntersectionObserver` (respetando `prefers-reduced-motion`).
- **Contenido desacoplado en JSON (`src/data/portfolio.json`):** el perfil, los pilares, los proyectos y los logs de simulación se actualizan sin tocar componentes.

## Proyectos incluidos

1. **Universo Powermix** — Ecosistema distribuido (`powermix-mobile-front`, `power-mix-station`, `powermix-back-mobile`, `powermix-dispatcher`).
2. **Event-Driven AI Ops *(Blueprint Confidencial)*** — Patrón productivo en AWS (`EventBridge` → `AWS Lambda (Python)` → `AI Agent` → `BFF + CloudFormation / GitLab CI/CD`).
3. **Nico Actis Coaching** — Aplicación web de producto (`React 18`, `TypeScript`, `Vite 6`, `Tailwind CSS`, `Framer Motion`).
4. **AI Engineer Tracker** — Herramienta local en `FastAPI` + `JSON Store` + `node --test` con sincronización en vivo para agentes de IA.

## Estructura del proyecto

```text
src/
├── components/
│   ├── CommandPalette.tsx       # Buscador rápido (Ctrl+K / ⌘K)
│   └── ProjectDetailModal.tsx   # Vista de pipeline + terminal en vivo
├── data/
│   └── portfolio.json           # Fuente única de datos (perfil + proyectos)
├── types/
│   └── portfolio.ts             # Tipos TypeScript del esquema JSON
├── App.tsx                      # Portada, grid de proyectos y sección Quién soy
├── index.css                    # Sistema visual editorial y animaciones
└── main.tsx
```

## Cómo ejecutarlo localmente

```bash
npm install
npm run dev
```

Otros scripts disponibles:

- `npm run build` — Verifica tipos con `tsc -b` y genera el bundle de producción en `dist/`.
- `npm run lint` — Ejecuta `oxlint`.
- `npm run preview` — Previsualiza el build de producción localmente.

## Cómo agregar o editar proyectos

Edita únicamente `src/data/portfolio.json` agregando o modificando un objeto dentro de `"projects"` siguiendo el esquema tipado en `src/types/portfolio.ts` (`steps`, `links`, `terminalStages`, `stack`, `repos`).
