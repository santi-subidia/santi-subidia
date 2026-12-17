import { PORTFOLIO_DATA, type TechItem } from '../data/portfolioData';
import { esc } from './util';

const CATEGORIES: { name: TechItem['category']; tint: string }[] = [
  { name: 'Backend & APIs', tint: 'bg-sun' },
  { name: 'Mobile Android', tint: 'bg-coral' },
  { name: 'Frontend & Web', tint: 'bg-sun' },
  { name: 'Bases de Datos & Herramientas', tint: 'bg-coral' },
];

export function renderStack(): string {
  const { technologies } = PORTFOLIO_DATA;
  const groups = CATEGORIES.map((c) => ({ ...c, items: technologies.filter((t) => t.category === c.name) })).filter((g) => g.items.length);

  return `
  <section id="stack" class="border-y-2 border-ink bg-paper-raised" aria-labelledby="stack-title">
    <div class="page py-16 sm:py-24">
      <div class="max-w-2xl" data-reveal>
        <h2 id="stack-title" class="section-title">Mi <span class="hl">caja de herramientas</span></h2>
        <p class="mt-4 text-lg text-ink-muted">Lo que usé para construir los proyectos de arriba, agrupado por área.</p>
      </div>

      <div class="mt-12 grid gap-8 md:grid-cols-2">
        ${groups
          .map(
            (group, i) => `
          <div class="card p-6" data-reveal="paper" style="--delay:${(i % 2) * 0.08}s">
            <h3 class="flex items-center gap-3 font-display text-2xl font-bold">
              <span class="h-4 w-4 rotate-45 rounded-[3px] border-2 border-ink ${group.tint}" aria-hidden="true"></span>
              ${esc(group.name)}
            </h3>
            <ul class="mt-5 divide-y divide-dashed divide-rule">
              ${group.items
                .map(
                  (item) => `
                <li class="flex items-baseline justify-between gap-4 py-2.5">
                  <span class="font-semibold">${esc(item.name)}</span>
                  <span class="text-right text-sm text-ink-muted">${esc(item.role)}</span>
                </li>`,
                )
                .join('')}
            </ul>
          </div>`,
          )
          .join('')}
      </div>
    </div>
  </section>`;
}
