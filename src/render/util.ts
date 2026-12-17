/** Escapa texto para insertarlo de forma segura en HTML. */
export function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Número con dos dígitos: 1 → "01". */
export function pad(n: number): string {
  return String(n).padStart(2, '0');
}

/** Atributos para enlaces externos. */
export const external = 'target="_blank" rel="noopener noreferrer"';

export const icons = {
  arrowUpRight: `<svg aria-hidden="true" class="h-[0.85em] w-[0.85em]" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4.5 11.5l7-7M5.5 4.5h6v6"/></svg>`,
  arrowDown: `<svg aria-hidden="true" class="h-[0.9em] w-[0.9em]" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 2.5v11M3.5 9L8 13.5 12.5 9"/></svg>`,
  download: `<svg aria-hidden="true" class="h-[0.9em] w-[0.9em]" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 2.5v8M4.5 7L8 10.5 11.5 7M3 13.5h10"/></svg>`,
  plus: `<svg aria-hidden="true" class="summary-icon h-3.5 w-3.5 transition-transform duration-200" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 2.5v11M2.5 8h11"/></svg>`,
  sun: `<svg aria-hidden="true" class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
  moon: `<svg aria-hidden="true" class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>`,
  close: `<svg aria-hidden="true" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
};
