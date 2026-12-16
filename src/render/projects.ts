import { PORTFOLIO_DATA, type Project } from '../data/portfolioData';
import { projectIcon } from './illustrations';
import { esc, external, icons, pad } from './util';

/** Cantidad de proyectos que se muestran como caso de estudio grande; el resto va en tarjetas. */
const FEATURED_COUNT = 3;

function labelsOf(project: Project): string {
  return [project.category, project.context].filter(Boolean).join(' · ');
}

function techList(project: Project): string {
  return `<ul class="flex flex-wrap gap-2" aria-label="Tecnologías">
    ${project.technologies.map((t) => `<li class="rounded-md border border-ink/25 px-2 py-0.5 font-mono text-[0.75rem] text-ink-muted">${esc(t)}</li>`).join('')}
  </ul>`;
}

function architectureList(project: Project): string {
  return `<ul class="space-y-2">
    ${project.architecture.map((item) => `<li class="relative pl-5 text-[0.9375rem] leading-snug text-ink-muted before:absolute before:left-0 before:top-[0.45em] before:h-2 before:w-2 before:rounded-full before:bg-coral">${esc(item)}</li>`).join('')}
  </ul>`;
}

function snippet(project: Project): string {
  return project.demoSnippet ? `<pre class="code-block mt-5"><code>${esc(project.demoSnippet)}</code></pre>` : '';
}

function links(project: Project, small = false): string {
  const size = small ? ' btn-sm' : '';
  const items = [
    project.liveUrl && `<a href="${esc(project.liveUrl)}" ${external} class="btn-sun${size}">Ver en vivo ${icons.arrowUpRight}</a>`,
    project.githubUrl && `<a href="${esc(project.githubUrl)}" ${external} class="btn-paper${size}">Código ${icons.arrowUpRight}</a>`,
  ].filter(Boolean);
  return items.length ? `<div class="flex flex-wrap gap-3">${items.join('')}</div>` : '';
}

function details(label: string, body: string): string {
  return `<details>
    <summary class="inline-flex items-center gap-2 rounded-lg py-1 text-sm font-semibold text-ink-muted transition-colors hover:text-ink">${icons.plus} ${label}</summary>
    <div class="mt-4">${body}</div>
  </details>`;
}

function renderFeatured(project: Project, index: number, total: number): string {
  const flip = index % 2 === 1;
  return `
  <article class="grid items-start gap-x-12 gap-y-8 py-12 md:grid-cols-12 md:py-16" aria-labelledby="project-${project.id}" data-reveal>
    <div class="card dots relative grid aspect-[4/3] place-items-center p-8 md:sticky md:top-28 md:col-span-5 ${flip ? 'md:order-last' : ''}">
      <span class="absolute left-4 top-4 rounded-lg border-2 border-ink bg-paper px-2 py-0.5 font-mono text-sm font-medium">${pad(index + 1)}/${pad(total)}</span>
      ${projectIcon(project.id)}
    </div>

    <div class="md:col-span-7">
      <p class="meta">${esc(labelsOf(project))}</p>
      <h3 id="project-${project.id}" class="mt-2 font-display text-[clamp(1.9rem,3.4vw,2.6rem)] font-bold leading-[1.05]">${esc(project.title)}</h3>
      <p class="mt-3 text-lg font-medium leading-snug">${esc(project.tagline)}</p>
      <p class="mt-4 leading-relaxed text-ink-muted">${esc(project.description)}</p>
      <div class="mt-6">${techList(project)}</div>
      <div class="mt-7">${links(project)}</div>
      <div class="mt-6">${details('Cómo está hecho', architectureList(project) + snippet(project))}</div>
    </div>
  </article>`;
}

function renderCard(project: Project, index: number, total: number): string {
  return `
  <article class="card flex flex-col p-6" aria-labelledby="project-${project.id}" data-reveal style="--delay:${(index % 2) * 0.08}s">
    <div class="flex items-start justify-between gap-4">
      <div class="w-28">${projectIcon(project.id)}</div>
      <span class="font-mono text-sm text-ink-faint">${pad(index + 1)}/${pad(total)}</span>
    </div>
    <p class="meta mt-5">${esc(labelsOf(project))}</p>
    <h3 id="project-${project.id}" class="mt-1 font-display text-2xl font-bold leading-tight">${esc(project.title)}</h3>
    <p class="mt-2 leading-snug text-ink-muted">${esc(project.tagline)}</p>
    <div class="mt-5">${techList(project)}</div>
    <div class="mt-5">${details('Ver detalles', `<p class="mb-4 text-[0.9375rem] leading-relaxed">${esc(project.description)}</p>${architectureList(project)}${snippet(project)}`)}</div>
    <div class="mt-auto pt-6">${links(project, true)}</div>
  </article>`;
}

export function renderProjects(): string {
  const { projects } = PORTFOLIO_DATA;
  const featured = projects.slice(0, FEATURED_COUNT);
  const rest = projects.slice(FEATURED_COUNT);

  return `
  <section id="trabajo" class="page py-16 sm:py-24" aria-labelledby="trabajo-title">
    <div class="max-w-2xl" data-reveal>
      <h2 id="trabajo-title" class="section-title">Cosas que <span class="hl">construí</span></h2>
      <p class="mt-4 text-lg text-ink-muted">Sistemas a medida para clientes, proyectos de la carrera y prácticas propias. Cada uno indica de dónde viene.</p>
    </div>

    <div class="divide-y-2 divide-dashed divide-rule">
      ${featured.map((p, i) => renderFeatured(p, i, projects.length)).join('')}
    </div>

    ${
      rest.length
        ? `<h3 class="mt-8 font-display text-3xl font-bold" data-reveal>Más proyectos</h3>
          <div class="mt-8 grid gap-8 md:grid-cols-2">
            ${rest.map((p, i) => renderCard(p, i + FEATURED_COUNT, projects.length)).join('')}
          </div>`
        : ''
    }
  </section>`;
}
