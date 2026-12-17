import { PORTFOLIO_DATA } from '../data/portfolioData';
import { envelope, logo } from './illustrations';
import { CV_PATH } from './cv';
import { esc, external, icons } from './util';

export function renderContact(): string {
  const { developer } = PORTFOLIO_DATA;
  const email = esc(developer.socials.email);

  return `
  <section id="contacto" class="page pb-20 pt-4 sm:pb-28" aria-labelledby="contacto-title">
    <div class="contact-card card relative grid items-center gap-10 overflow-hidden p-8 text-navy sm:p-12 md:grid-cols-12" data-reveal>
      <div class="md:col-span-7">
        <h2 id="contacto-title" class="font-display text-[clamp(2.4rem,5.5vw,4rem)] font-bold leading-[1.02]">¿Hablamos?</h2>
        <p class="mt-4 max-w-[46ch] text-lg leading-relaxed">
          Busco roles de desarrollo backend, mobile nativo o full-stack, y tomo proyectos a medida.
          Respondo por correo o LinkedIn.
        </p>
        <div class="mt-8 flex flex-wrap items-center gap-3">
          <a href="mailto:${email}" class="break-all font-display text-[clamp(1.3rem,3vw,1.9rem)] font-bold underline decoration-2 underline-offset-[0.2em] hover:decoration-[3px]">${email}</a>
          <button id="copy-email" type="button" class="btn btn-sm bg-paper text-ink" data-email="${email}"><span data-copy-label>Copiar</span></button>
        </div>
        <ul class="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
          <li><a href="${esc(developer.socials.linkedin)}" ${external} class="inline-flex items-center gap-1 underline decoration-2 underline-offset-4">LinkedIn ${icons.arrowUpRight}</a></li>
          <li><a href="${esc(developer.socials.github)}" ${external} class="inline-flex items-center gap-1 underline decoration-2 underline-offset-4">GitHub ${icons.arrowUpRight}</a></li>
          <li><a href="${CV_PATH}" download="CV-Santiago-Subidia.pdf" class="inline-flex items-center gap-1 underline decoration-2 underline-offset-4">CV en PDF ${icons.download}</a></li>
        </ul>
      </div>
      <a href="mailto:${email}" class="contact-art mx-auto block w-full max-w-[300px] md:col-span-5" aria-label="Escribir un correo a ${esc(developer.name)}">
        ${envelope()}
      </a>
    </div>
  </section>`;
}

export function renderFooter(): string {
  const { developer } = PORTFOLIO_DATA;
  return `
  <footer class="border-t-2 border-ink">
    <div class="page flex flex-col gap-4 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
      <div class="flex items-center gap-3">
        ${logo('h-5 w-auto')}
        <span>© ${new Date().getFullYear()} ${esc(developer.name)} · Hecho a mano en ${esc(developer.location.replace(/\s*\(.*\)/, ''))}</span>
      </div>
      <a href="#top" class="link font-semibold">Volver arriba ↑</a>
    </div>
  </footer>`;
}
