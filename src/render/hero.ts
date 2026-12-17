import { PORTFOLIO_DATA } from '../data/portfolioData';
import { character } from './illustrations';
import { CV_PATH } from './cv';
import { esc, external, icons } from './util';

export function renderHero(): string {
  const { developer, projects, inProgress, experience } = PORTFOLIO_DATA;
  const university = experience.find((e) => e.type === 'university');

  const facts = [
    ['Base', developer.location],
    ['Foco', 'Backend .NET · Android · Web'],
    ['Proyectos', `${projects.length} terminados${inProgress.length ? `, ${inProgress.length} en curso` : ''}`],
    ['Formación', university ? `${university.company.replace(/.*\((.*)\)/, '$1')}, último año` : ''],
  ].filter(([, value]) => value);

  return `
  <section id="top" class="page pb-16 pt-8 sm:pt-12" aria-labelledby="hero-title">
    <div class="grid items-end gap-y-10 lg:grid-cols-12 lg:gap-x-10">
      <div class="lg:col-span-7 lg:pb-16">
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

        <h1 id="hero-title" class="mt-6 font-display text-[clamp(2.75rem,6vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.015em] [text-wrap:balance]" data-reveal style="--delay:.08s">
          Construyo software <span class="hl sm:whitespace-nowrap">de punta a punta</span>.
        </h1>

        <p class="mt-6 max-w-[56ch] text-lg leading-relaxed text-ink-muted" data-reveal style="--delay:.16s">${esc(developer.shortBio)}</p>

        <div class="mt-8 flex flex-wrap items-center gap-4" data-reveal style="--delay:.24s">
          <a href="#trabajo" class="btn-sun">Ver proyectos ${icons.arrowDown}</a>
          <a href="${CV_PATH}" download="CV-Santiago-Subidia.pdf" class="btn-paper">Descargar CV ${icons.download}</a>
          <a href="${esc(developer.socials.github)}" ${external} class="link ml-1 inline-flex items-center gap-1 font-semibold">GitHub ${icons.arrowUpRight}</a>
          <a href="${esc(developer.socials.linkedin)}" ${external} class="link ml-1 inline-flex items-center gap-1 font-semibold">LinkedIn ${icons.arrowUpRight}</a>
        </div>
      </div>

      <div class="mx-auto w-full max-w-[360px] overflow-hidden lg:col-span-5 lg:max-w-[440px]" data-reveal style="--delay:.1s">
        <div id="character" class="character" role="img" aria-label="Ilustración de Santiago, con anteojos y remera amarilla">
          ${character()}
        </div>
      </div>
    </div>

    <dl class="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border-2 border-ink bg-ink md:grid-cols-4" data-reveal>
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
