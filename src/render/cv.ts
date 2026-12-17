import { PORTFOLIO_DATA, type TechItem } from '../data/portfolioData';
import { esc } from './util';

/** URL pública del portfolio (la misma de og:url en index.html). */
export const SITE_URL = 'https://santi-subidia.vercel.app';

/** Ruta del PDF dentro de public/: la usan los botones de descarga y el script que lo genera. */
export const CV_PATH = '/cv-santiago-subidia.pdf';

const CATEGORIES: TechItem['category'][] = ['Backend & APIs', 'Mobile Android', 'Frontend & Web', 'Bases de Datos & Herramientas'];

/** "https://github.com/santi-subidia/HIS" → "github.com/santi-subidia/HIS" */
function shortUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

function link(url: string): string {
  return `<a href="${esc(url)}">${esc(shortUrl(url))}</a>`;
}

/**
 * CV en HTML, pensado para imprimirse en A4. Sale de los mismos datos que la web,
 * así no se desactualiza. `npm run cv` lo convierte en PDF (ver scripts/generate-cv.mjs).
 */
export function renderCv(): string {
  const { developer, projects, inProgress, technologies, experience } = PORTFOLIO_DATA;
  const university = experience.filter((e) => e.type === 'university');
  const certifications = experience.filter((e) => e.type === 'certification');

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<title>CV — ${esc(developer.name)}</title>
<link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..700&family=Zilla+Slab:wght@600;700&display=swap" rel="stylesheet" />
<style>
  @page { size: A4; margin: 14mm 15mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Schibsted Grotesk', system-ui, sans-serif; font-size: 9.6pt; line-height: 1.42; color: #1d2b4f; }
  a { color: inherit; text-decoration: none; border-bottom: 1px solid #ef6349; }
  h1 { font-family: 'Zilla Slab', Georgia, serif; font-size: 26pt; line-height: 1; }
  h1 span { background: linear-gradient(#ffc94d, #ffc94d) no-repeat 0 85% / 100% 0.36em; }
  .role { margin-top: 4pt; font-size: 11.5pt; font-weight: 600; }
  .contact { margin-top: 6pt; display: flex; flex-wrap: wrap; gap: 2pt 12pt; color: #505a73; }
  h2 { margin: 13pt 0 6pt; padding-bottom: 2pt; border-bottom: 1.5pt solid #1d2b4f; font-family: 'Zilla Slab', Georgia, serif; font-size: 13pt; }
  .muted { color: #505a73; }
  .item { margin-bottom: 7pt; break-inside: avoid; }
  .item-head { display: flex; justify-content: space-between; gap: 10pt; align-items: baseline; }
  .item-title { font-weight: 700; font-size: 10.2pt; }
  .tag { font-size: 8pt; text-transform: uppercase; letter-spacing: 0.06em; color: #505a73; white-space: nowrap; }
  .tech { margin-top: 1pt; font-size: 8.6pt; color: #505a73; }
  .skills { display: grid; grid-template-columns: max-content 1fr; gap: 2pt 10pt; }
  .skills dt { font-weight: 700; }
  ul.bullets { margin-top: 2pt; padding-left: 11pt; }
  ul.bullets li { margin-bottom: 1pt; }
</style>
</head>
<body>
  <header>
    <h1><span>${esc(developer.name)}</span></h1>
    <p class="role">${esc(developer.role)} · ${esc(developer.subRole)}</p>
    <p class="contact">
      <span>${esc(developer.location)}</span>
      <a href="mailto:${esc(developer.socials.email)}">${esc(developer.socials.email)}</a>
      ${link(developer.socials.linkedin)}
      ${link(developer.socials.github)}
      ${link(SITE_URL)}
    </p>
  </header>

  <h2>Perfil</h2>
  <p>${esc(developer.shortBio)} ${esc(developer.status.available ? developer.status.text + '.' : '')}</p>

  <h2>Habilidades técnicas</h2>
  <dl class="skills">
    ${CATEGORIES.map((c) => {
      const items = technologies.filter((t) => t.category === c);
      return items.length ? `<dt>${esc(c)}</dt><dd>${items.map((t) => esc(t.name)).join(', ')}</dd>` : '';
    }).join('')}
  </dl>

  <h2>Proyectos</h2>
  ${projects
    .map(
      (p) => `<div class="item">
    <div class="item-head">
      <span class="item-title">${esc(p.title)}</span>
      <span class="tag">${esc([p.context, p.category].filter(Boolean).join(' · '))}</span>
    </div>
    <p>${esc(p.tagline)}.</p>
    <p class="tech">${esc(p.technologies.join(' · '))}${p.liveUrl || p.githubUrl ? ` — ${link((p.liveUrl ?? p.githubUrl)!)}` : ''}</p>
  </div>`,
    )
    .join('')}

  ${
    inProgress.length
      ? `<h2>En desarrollo</h2>
  ${inProgress
    .map(
      (p) => `<div class="item">
    <div class="item-head">
      <span class="item-title">${esc(p.title)}</span>
      <span class="tag">${esc([p.context, p.status].filter(Boolean).join(' · '))}</span>
    </div>
    <p class="tech">${esc(p.technologies.join(' · '))}${p.githubUrl ? ` — ${link(p.githubUrl)}` : ''}</p>
  </div>`,
    )
    .join('')}`
      : ''
  }

  <h2>Formación</h2>
  ${university
    .map(
      (e) => `<div class="item">
    <div class="item-head">
      <span class="item-title">${esc(e.role)}</span>
      <span class="tag">${esc(e.period)}</span>
    </div>
    <p class="muted">${esc(e.company)} · ${esc(e.location)}</p>
    <ul class="bullets">${e.achievements.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
  </div>`,
    )
    .join('')}

  <h2>Certificaciones</h2>
  ${certifications
    .map(
      (e) => `<div class="item">
    <div class="item-head">
      <span class="item-title">${esc(e.role)}</span>
      <span class="tag">${esc(e.period)}</span>
    </div>
    <p class="muted">${esc(e.company)}${e.instructor ? ` · ${esc(e.instructor)}` : ''}${e.hours ? ` · ${esc(e.hours)}` : ''}${e.linkUrl ? ` — ${link(e.linkUrl)}` : ''}</p>
  </div>`,
    )
    .join('')}
</body>
</html>`;
}
