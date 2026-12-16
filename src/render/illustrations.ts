/*
 * Ilustraciones de línea con "relleno desfasado": un trazo de tinta y debajo un relleno
 * de color corrido unos píxeles, como una impresión mal registrada.
 * Los colores salen de variables CSS (ver .illo en index.css), así siguen al tema.
 */

/** Agrega pathLength="1" a cada elemento de trazo para poder animar el dibujado. */
function lines(markup: string): string {
  return markup.replace(/<(path|rect|circle)\b/g, '<$1 class="line" pathLength="1"');
}

/** Agrega pathLength="1" a los trazos escritos a mano con class="line" que todavía no lo tengan. */
function drawable(markup: string): string {
  return markup.replace(/class="line(?:\s[^"]*)?"(?!\s*pathLength)/g, (m) => `${m} pathLength="1"`);
}

/** Relleno desplazado. El grupo externo se anima por CSS; el interno lleva el corrimiento. */
function offset(markup: string, dx = 6, dy = 6): string {
  return `<g class="offset"><g transform="translate(${dx} ${dy})">${markup}</g></g>`;
}

function svg(viewBox: string, body: string, className = 'w-full h-auto'): string {
  return drawable(`<svg class="illo ${className}" viewBox="${viewBox}" aria-hidden="true" focusable="false">${body}</svg>`);
}

/* ---------- Personaje ---------- */

const TORSO = 'M60 440 C66 372 120 342 172 332 Q200 352 228 332 C280 342 334 372 340 440 Z';
const FACE = 'M130 175 C128 255 160 312 200 312 C240 312 272 255 270 175 C268 130 132 130 130 175 Z';
const HAIR =
  'M120 190 C108 150 112 110 140 92 L132 68 L162 82 C172 70 190 64 205 66 L214 42 L228 70 C248 72 266 82 276 98 L296 100 L286 122 C292 142 290 165 282 190 C276 168 266 156 252 148 C240 162 214 160 200 146 C188 160 162 162 150 152 C140 162 128 174 120 190 Z';
const EAR_L = 'M134 200 C112 192 106 236 134 240 Z';
const EAR_R = 'M266 200 C288 192 294 236 266 240 Z';

export function character(): string {
  return drawable(`
  <svg class="illo character h-auto w-full overflow-visible" viewBox="0 0 400 440" aria-hidden="true" focusable="false">
    <g class="figure">
      <g class="torso">
        <path class="line-fill" d="${TORSO}" />
        <path class="fill-sun" transform="translate(10 8)" d="${TORSO}" />
        <path class="line" d="${TORSO}" />
        <path class="line" d="M172 332 Q200 368 228 332" />
        <path class="line" d="M178 392 L166 402 L178 412 M206 388 L196 416 M222 392 L234 402 L222 412" />
      </g>
      <g class="head">
        <path class="line-fill" d="M176 296 L174 336 L226 336 L224 296 Z" />
        <path class="line" d="M176 296 L174 334 M224 296 L226 334" />
        <path class="line-fill" d="${EAR_L}" /><path class="line" d="${EAR_L}" />
        <path class="line-fill" d="${EAR_R}" /><path class="line" d="${EAR_R}" />
        <path class="line-fill" d="${FACE}" /><path class="line" d="${FACE}" />
        <circle class="fill-coral" cx="152" cy="252" r="10" opacity="0.35" />
        <circle class="fill-coral" cx="248" cy="252" r="10" opacity="0.35" />
        <path class="line-fill" d="${HAIR}" />
        <path class="fill-hair" transform="translate(8 7)" d="${HAIR}" />
        <path class="line" d="${HAIR}" />
        <g class="brows"><path class="line" d="M150 172 Q167 162 184 170 M216 170 Q233 162 250 172" /></g>
        <g class="eyes"><g class="blink">
          <circle class="fill-ink" cx="167" cy="204" r="5.5" />
          <circle class="fill-ink" cx="233" cy="204" r="5.5" />
        </g></g>
        <rect class="line" x="142" y="184" width="50" height="38" rx="12" />
        <rect class="line" x="208" y="184" width="50" height="38" rx="12" />
        <path class="line" d="M192 200 Q200 193 208 200 M142 198 L131 194 M258 198 L269 194" />
        <path class="line" d="M201 212 Q193 234 200 239 Q205 241 209 238" />
        <path class="line mouth-closed" d="M180 262 Q200 280 220 262" />
        <path class="line mouth-open fill-ink" d="M178 258 Q200 298 222 258 Q200 266 178 258 Z" opacity="0" />
        <circle class="line" cx="268" cy="246" r="4.5" />
      </g>
    </g>
  </svg>`);
}

/* ---------- Íconos de proyectos (viewBox 160 x 120) ---------- */

const PROJECT_ICONS: Record<string, string> = {
  // Globo de chat con un diente y un destello de IA
  'asistente-atencion-al-cliente':
    offset(`<path class="fill-sun" d="M24 18 H136 Q144 18 144 26 V78 Q144 86 136 86 H64 L44 104 L48 86 H24 Q16 86 16 78 V26 Q16 18 24 18 Z"/>`) +
    lines(`<path d="M24 18 H136 Q144 18 144 26 V78 Q144 86 136 86 H64 L44 104 L48 86 H24 Q16 86 16 78 V26 Q16 18 24 18 Z"/>
      <path d="M70 32 C58 32 56 46 60 56 L64 72 Q68 80 72 72 L75 62 Q80 56 85 62 L88 72 Q92 80 96 72 L100 56 C104 46 102 32 90 32 C85 32 84 35 80 35 C76 35 75 32 70 32 Z"/>
      <path d="M124 28 V44 M116 36 H132"/>`),

  // Agenda con tijeras
  'app-agenda':
    offset(`<rect class="fill-sun" x="22" y="22" width="92" height="80" rx="10"/><circle class="fill-coral" cx="116" cy="98" r="9"/><circle class="fill-coral" cx="140" cy="90" r="9"/>`) +
    lines(`<rect x="22" y="22" width="92" height="80" rx="10"/>
      <path d="M22 44 H114 M44 12 V30 M92 12 V30"/>
      <path d="M38 62 H46 M58 62 H66 M78 62 H86 M38 80 H46 M58 80 H66"/>
      <circle cx="116" cy="98" r="9"/><circle cx="140" cy="90" r="9"/>
      <path d="M122 91 L152 56 M134 84 L106 54"/>`),

  // Factura con moneda
  'sistema-facturacion':
    offset(`<path class="fill-sun" d="M46 12 H114 V106 L105 99 L96 106 L87 99 L78 106 L69 99 L60 106 L51 99 L46 104 Z"/><circle class="fill-coral" cx="120" cy="86" r="16"/>`) +
    lines(`<path d="M46 12 H114 V106 L105 99 L96 106 L87 99 L78 106 L69 99 L60 106 L51 99 L46 104 Z"/>
      <path d="M58 30 H102 M58 44 H90 M58 58 H96 M58 78 H84"/>
      <circle cx="120" cy="86" r="16"/>
      <path d="M126 79 Q114 74 114 82 Q114 86 120 86 Q127 86 127 91 Q127 98 113 93 M120 72 V100"/>`),

  // Campana de restaurante con ondas de tiempo real
  'app-gastronomia':
    offset(`<path class="fill-sun" d="M28 88 A52 52 0 0 1 132 88 Z"/>`) +
    lines(`<path d="M28 88 A52 52 0 0 1 132 88 Z"/>
      <path d="M14 96 H146"/>
      <circle cx="80" cy="30" r="6"/>
      <path d="M50 72 Q54 56 68 50"/>
      <path d="M128 12 Q138 22 128 32 M138 4 Q154 22 138 40"/>`),

  // Cama de hospital con cruz
  'his-hospital-system':
    offset(`<rect class="fill-sun" x="24" y="64" width="116" height="16" rx="4"/><circle class="fill-coral" cx="116" cy="30" r="16"/>`) +
    lines(`<path d="M20 46 V104 M20 88 H144 V104"/>
      <rect x="24" y="64" width="116" height="16" rx="4"/>
      <rect x="30" y="50" width="32" height="12" rx="6"/>
      <circle cx="116" cy="30" r="16"/>
      <path d="M116 22 V38 M108 30 H124"/>`),

  // Casa y teléfono
  'inmobiliaria-sistema':
    offset(`<path class="fill-sun" d="M20 104 V62 L62 28 L104 62 V104 Z"/><rect class="fill-coral" x="106" y="46" width="38" height="62" rx="8"/>`) +
    lines(`<path d="M20 104 V62 L62 28 L104 62 V104 Z"/>
      <rect x="50" y="76" width="24" height="28" rx="3"/>
      <rect x="106" y="46" width="38" height="62" rx="8"/>
      <path d="M120 55 H130"/>
      <circle cx="125" cy="98" r="3"/>`),

  // Gorra
  'dreamcaps-landing-page':
    offset(`<path class="fill-sun" d="M30 84 C30 40 116 40 116 84 Q73 92 30 84 Z"/><path class="fill-coral" d="M110 86 Q148 80 154 94 Q126 102 100 92 Z"/>`) +
    lines(`<path d="M30 84 C30 40 116 40 116 84 Q73 92 30 84 Z"/>
      <path d="M110 86 Q148 80 154 94 Q126 102 100 92"/>
      <path d="M73 46 V88 M50 52 Q56 68 52 86"/>
      <circle cx="73" cy="42" r="4"/>`),
};

const FALLBACK_ICON =
  offset(`<rect class="fill-sun" x="24" y="20" width="112" height="80" rx="10"/>`) +
  lines(`<rect x="24" y="20" width="112" height="80" rx="10"/><path d="M24 40 H136 M62 60 L50 70 L62 80 M98 60 L110 70 L98 80 M86 56 L74 84"/>`);

export function projectIcon(id: string): string {
  return svg('0 0 160 120', PROJECT_ICONS[id] ?? FALLBACK_ICON, 'h-auto w-full max-w-[220px]');
}

/* ---------- Sobre de contacto ---------- */

export function envelope(): string {
  return svg(
    '0 0 200 150',
    `${offset(`<path class="fill-sun" d="M20 52 H180 V138 H20 Z"/>`, 8, 6)}
    <path class="line" d="M20 52 H180 V138 H20 Z M20 52 L100 14 L180 52" />
    <g class="letter">
      <rect class="line-fill" x="40" y="24" width="120" height="92" rx="6" />
      <rect class="line" x="40" y="24" width="120" height="92" rx="6" />
      <path class="line" d="M56 44 H128 M56 58 H144 M56 72 H112" />
      <path class="fill-coral" d="M100 98 C92 90 84 94 88 101 L100 110 L112 101 C116 94 108 90 100 98 Z" />
    </g>
    <path class="line-fill" d="M20 52 L100 104 L180 52 V138 H20 Z" />
    <path class="line" d="M20 52 L100 104 L180 52 V138 H20 Z M20 138 L84 94 M180 138 L116 94" />`,
    'envelope w-full h-auto overflow-visible',
  );
}

/* ---------- Logo ---------- */

/** Logo: anteojos, el rasgo más reconocible del personaje. */
export function logo(className = 'h-8 w-auto'): string {
  return `<svg class="illo ${className}" viewBox="0 0 64 40" aria-hidden="true" focusable="false">
    <g transform="translate(3 3)"><rect class="fill-sun" x="5" y="9" width="22" height="22" rx="8"/><rect class="fill-sun" x="37" y="9" width="22" height="22" rx="8"/></g>
    <rect class="line" x="5" y="9" width="22" height="22" rx="8" style="stroke-width:4"/>
    <rect class="line" x="37" y="9" width="22" height="22" rx="8" style="stroke-width:4"/>
    <path class="line" d="M27 18 Q32 13 37 18" style="stroke-width:4"/>
  </svg>`;
}
