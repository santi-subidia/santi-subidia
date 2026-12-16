import { PORTFOLIO_DATA } from '../data/portfolioData';
import { character } from './illustrations';
import { esc, external, icons } from './util';

export function renderHero(): string {
  const { developer, projects, experience } = PORTFOLIO_DATA;
  const university = experience.find((e) => e.type === 'university');
  const certifications = experience.filter((e) => e.type === 'certification');
  const clientProjects = projects.filter((p) => p.context === 'Cliente').length;

  // Lo que dice el personaje al hacerle clic. Todo sale de los datos reales del portfolio.
  const lines = [
    '¡Hola! Soy Santi. Tocame de nuevo.',
    `Escribo desde ${developer.location.replace(/\s*\(.*\)/, '')}.`,
    'Lo mío: .NET en el backend y Android nativo.',
    `Tengo ${projects.length} proyectos publicados${clientProjects ? `, ${clientProjects} para clientes` : ''}.`,
    university ? `Estoy en el último año de la ${university.role}.` : '',
    certifications.length ? `Sumé ${certifications.length} certificaciones este año.` : '',
    '¿Tenés un proyecto? Escribime, abajo está mi correo.',
  ].filter(Boolean);

  const facts = [
    ['Base', developer.location],
    ['Foco', 'Backend .NET · Android · Web'],
    ['Proyectos', `${projects.length} publicados${clientProjects ? `, ${clientProjects} para clientes` : ''}`],
    ['Formación', university ? `${university.company.replace(/.*\((.*)\)/, '$1')}, último año` : ''],
  ].filter(([, value]) => value);

  return `
  <section id="top" class="page pb-16 pt-8 sm:pt-12" aria-labelledby="hero-title">
    <div class="grid items-center gap-y-10 lg:grid-cols-12 lg:gap-x-10">
      <div class="lg:col-span-7">
        <p class="flex flex-wrap items-center gap-3" data-reveal>
          <span class="meta">${esc(developer.subRole)}</span>
          ${
            developer.status.available
              ? `<span class="inline-flex items-center gap-2 rounded-full border-2 border-ink px-3 py-0.5 text-sm font-semibold">
                  <span class="relative flex h-2 w-2" aria-hidden="true"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-70 motion-reduce:animate-none"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-signal"></span></span>
                  Disponible
                </span>`
              : ''
          }
        </p>

        <h1 id="hero-title" class="mt-6 font-display text-[clamp(2.5rem,5.6vw,4.6rem)] font-bold leading-[1.02] tracking-[-0.015em] [text-wrap:balance]" data-reveal style="--delay:.08s">
          Backends en .NET, apps Android nativas y web, <span class="hl">de la base de datos a la interfaz</span>.
        </h1>

        <p class="mt-6 max-w-[56ch] text-lg leading-relaxed text-ink-muted" data-reveal style="--delay:.16s">${esc(developer.shortBio)}</p>

        <div class="mt-8 flex flex-wrap items-center gap-4" data-reveal style="--delay:.24s">
          <a href="#trabajo" class="btn-sun">Ver proyectos ${icons.arrowDown}</a>
          <a href="${esc(developer.socials.github)}" ${external} class="btn-paper">GitHub ${icons.arrowUpRight}</a>
          <a href="${esc(developer.socials.linkedin)}" ${external} class="link ml-1 inline-flex items-center gap-1 font-semibold">LinkedIn ${icons.arrowUpRight}</a>
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-[420px] lg:col-span-5" data-reveal style="--delay:.1s">
        <div id="bubble" class="bubble card relative z-10 mx-auto -mb-5 w-fit max-w-[19rem] rounded-2xl px-4 py-2.5 text-center text-[0.9375rem] font-semibold leading-snug !shadow-[4px_4px_0_rgb(var(--ink))] after:absolute after:-bottom-[9px] after:left-1/2 after:h-4 after:w-4 after:-translate-x-1/2 after:rotate-45 after:border-b-2 after:border-r-2 after:border-ink after:bg-paper" aria-live="polite">${esc(lines[0])}</div>
        <div class="dots overflow-hidden rounded-[2.5rem] border-2 border-ink bg-paper-raised px-6 pt-10">
          <button id="character" type="button" class="character -mb-[2px] block w-full cursor-pointer" aria-label="Hablar con el personaje de Santiago" data-lines="${esc(JSON.stringify(lines))}">
            ${character()}
          </button>
        </div>
      </div>
    </div>

    <dl class="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border-2 border-ink bg-ink md:grid-cols-4" data-reveal>
      ${facts
        .map(
          ([term, value]) => `
        <div class="bg-paper px-5 py-4">
          <dt class="meta">${esc(term)}</dt>
          <dd class="mt-1 font-semibold leading-snug">${esc(value)}</dd>
        </div>`,
        )
        .join('')}
    </dl>
  </section>`;
}
