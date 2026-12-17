import { PORTFOLIO_DATA } from '../data/portfolioData';
import { logo } from './illustrations';
import { CV_PATH } from './cv';
import { esc, icons } from './util';

const NAV = [
  { href: '#trabajo', label: 'Trabajo' },
  { href: '#stack', label: 'Stack' },
  { href: '#formacion', label: 'Formación' },
];

export function renderHeader(): string {
  const { developer } = PORTFOLIO_DATA;
  return `
  <header id="site-header" class="sticky top-0 z-40 border-b-2 border-transparent backdrop-blur-md transition-colors duration-300">
    <div class="page flex h-[4.5rem] items-center justify-between gap-6">
      <a href="#top" class="group flex items-center gap-3" aria-label="${esc(developer.name)}, ir al inicio">
        <span class="transition-transform duration-300 group-hover:-rotate-6">${logo('h-7 w-auto')}</span>
        <span class="hidden font-display text-xl font-bold sm:inline">${esc(developer.name)}</span>
      </a>
      <nav aria-label="Secciones" class="flex items-center gap-2 sm:gap-3">
        <ul class="hidden items-center gap-1 md:flex">
          ${NAV.map((item) => `<li><a href="${item.href}" class="rounded-lg px-3 py-1.5 font-medium text-ink-muted transition-colors hover:text-ink">${item.label}</a></li>`).join('')}
        </ul>
        <button id="theme-toggle" type="button" class="grid h-9 w-9 place-items-center rounded-lg text-ink-muted transition-colors hover:bg-paper-raised hover:text-ink" aria-label="Cambiar a modo oscuro">
          <span class="dark:hidden">${icons.moon}</span>
          <span class="hidden dark:inline">${icons.sun}</span>
        </button>
        <a href="${CV_PATH}" download="CV-Santiago-Subidia.pdf" class="btn-paper btn-sm hidden sm:inline-flex" aria-label="Descargar CV en PDF">CV ${icons.download}</a>
        <a href="#contacto" class="btn-sun btn-sm">Escribime</a>
      </nav>
    </div>
  </header>`;
}
