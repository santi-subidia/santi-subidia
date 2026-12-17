import { renderContact, renderFooter } from './contact';
import { renderEducation } from './education';
import { renderHeader } from './header';
import { renderHero } from './hero';
import { renderProjects } from './projects';
import { renderStack } from './stack';
import { companion, divider } from './illustrations';

/**
 * Genera todo el contenido de la página como HTML estático.
 * Se ejecuta en tiempo de build (ver vite.config.ts), así el contenido
 * llega en el HTML y no depende de JavaScript para mostrarse.
 */
export function renderPage(): string {
  return `
  <a href="#trabajo" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">Saltar al contenido</a>
  ${renderHeader()}
  <main>
    ${renderHero()}
    ${divider(0)}
    ${renderProjects()}
    ${divider(1)}
    ${renderStack()}
    ${divider(2)}
    ${renderEducation()}
    ${divider(3)}
    ${renderContact()}
  </main>
  <a href="#top" id="companion" class="companion" aria-label="Volver al inicio" data-section="">
    <span class="companion-bubble" data-companion-text></span>
    ${companion()}
  </a>
  ${renderFooter()}`;
}
