import { PORTFOLIO_DATA, type ExperienceItem } from '../data/portfolioData';
import { esc, external, icons } from './util';

function bulletList(items: string[]): string {
  return `<ul class="space-y-2">
    ${items.map((a) => `<li class="relative pl-5 text-[0.9375rem] leading-snug before:absolute before:left-0 before:top-[0.45em] before:h-2 before:w-2 before:rounded-full before:bg-coral">${esc(a)}</li>`).join('')}
  </ul>`;
}

function renderUniversity(item: ExperienceItem): string {
  return `
  <article class="card grid gap-8 p-6 sm:p-8 md:grid-cols-12" data-reveal>
    <header class="md:col-span-5">
      <span class="inline-block rounded-full border-2 border-ink bg-sun px-3 py-0.5 text-sm font-semibold text-navy">${esc(item.period)}</span>
      <h3 class="mt-4 font-display text-[clamp(1.7rem,3vw,2.2rem)] font-bold leading-[1.08]">${esc(item.role)}</h3>
      <p class="mt-2 font-medium text-ink-muted">${esc(item.company)} · ${esc(item.location)}</p>
      ${item.linkUrl ? `<a href="${esc(item.linkUrl)}" ${external} class="link mt-5 inline-flex items-center gap-1 font-semibold">Sitio de la universidad ${icons.arrowUpRight}</a>` : ''}
    </header>
    <div class="md:col-span-7">
      <p class="leading-relaxed text-ink-muted">${esc(item.description)}</p>
      <div class="mt-5">${bulletList(item.achievements)}</div>
    </div>
  </article>`;
}

function renderCertification(item: ExperienceItem, index: number): string {
  return `
  <article class="card flex flex-col overflow-hidden" data-reveal="paper" style="--delay:${index * 0.08}s">
    ${
      item.certificateImage
        ? `<button type="button" class="group relative block border-b-2 border-ink bg-paper-raised" data-cert-open="${index}" aria-label="Ver certificado: ${esc(item.role)}">
            <img src="${esc(item.certificateImage)}" alt="" loading="lazy" class="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
            <span class="btn-paper btn-sm absolute bottom-3 right-3">Ampliar</span>
          </button>`
        : ''
    }
    <div class="flex flex-1 flex-col p-6">
      <p class="meta">${esc(item.company)} · ${esc(item.period)}${item.hours ? ` · ${esc(item.hours)}` : ''}</p>
      <h3 class="mt-2 font-display text-2xl font-bold leading-tight">${esc(item.role)}</h3>
      ${item.instructor ? `<p class="mt-1 text-sm text-ink-muted">Dictado por ${esc(item.instructor)}</p>` : ''}
      <p class="mt-4 text-[0.9375rem] leading-relaxed text-ink-muted">${esc(item.description)}</p>
      <details class="mt-4">
        <summary class="inline-flex items-center gap-2 py-1 text-sm font-semibold text-ink-muted transition-colors hover:text-ink">${icons.plus} Qué aprendí</summary>
        <div class="mt-3">${bulletList(item.achievements)}</div>
      </details>
      ${item.linkUrl ? `<a href="${esc(item.linkUrl)}" ${external} class="link mt-auto inline-flex items-center gap-1 pt-6 font-semibold">Verificar credencial ${icons.arrowUpRight}</a>` : ''}
    </div>
  </article>`;
}

export function renderEducation(): string {
  const { experience } = PORTFOLIO_DATA;
  const university = experience.filter((e) => e.type === 'university');
  const certifications = experience.filter((e) => e.type === 'certification');

  return `
  <section id="formacion" class="page py-16 sm:py-24" aria-labelledby="formacion-title">
    <div class="max-w-2xl" data-reveal>
      <h2 id="formacion-title" class="section-title">Dónde <span class="hl">aprendí</span></h2>
    </div>
    <div class="mt-12 space-y-8">
      ${university.map(renderUniversity).join('')}
      ${certifications.length ? `<div class="grid gap-8 md:grid-cols-2">${certifications.map(renderCertification).join('')}</div>` : ''}
    </div>
  </section>

  <dialog id="cert-dialog" class="card w-[min(64rem,calc(100vw-2rem))] max-w-none overflow-hidden p-0 text-ink" aria-label="Certificado">
    <div class="flex items-center justify-between gap-4 border-b-2 border-ink px-5 py-3">
      <p id="cert-dialog-title" class="truncate font-semibold"></p>
      <button type="button" class="grid h-9 w-9 shrink-0 place-items-center rounded-lg hover:bg-paper-raised" data-cert-close aria-label="Cerrar">${icons.close}</button>
    </div>
    <img id="cert-dialog-img" src="" alt="" class="max-h-[80vh] w-full object-contain" />
  </dialog>
  <script type="application/json" id="cert-data">${JSON.stringify(certifications.map((c) => ({ title: c.role, image: c.certificateImage ?? '' }))).replace(/</g, '\\u003c')}</script>`;
}
