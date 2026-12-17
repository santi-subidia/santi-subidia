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

/** Personaje completo. `extra` se dibuja encima (lo usa el acompañante para sus objetos). */
export function character(extra = '', className = 'h-auto w-full'): string {
  return drawable(`
  <svg class="illo character ${className} overflow-visible" viewBox="0 0 400 440" aria-hidden="true" focusable="false">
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
        <path class="line" d="M180 262 Q200 280 220 262" />
        <circle class="line" cx="268" cy="246" r="4.5" />
      </g>
    </g>
    ${extra}
  </svg>`);
}

/* ---------- Acompañante: el personaje chico con un objeto por sección ---------- */

const COMPANION_PROPS: Record<string, string> = {
  // Notebook con código
  trabajo: `<g class="prop" data-prop="trabajo">
      <rect class="fill-sun" x="126" y="354" width="164" height="92" rx="8"/>
      <rect class="line-fill" x="118" y="346" width="164" height="92" rx="8"/>
      <rect class="line" x="118" y="346" width="164" height="92" rx="8"/>
      <path class="line" d="M176 376 L160 392 L176 408 M224 376 L240 392 L224 408 M208 370 L192 414"/>
    </g>`,
  // Llave inglesa
  stack: `<g class="prop" data-prop="stack"><g transform="rotate(-24 60 380)">
      <rect class="fill-coral" x="54" y="330" width="30" height="128" rx="13"/>
      <rect class="line-fill" x="46" y="322" width="30" height="128" rx="13"/>
      <rect class="line" x="46" y="322" width="30" height="128" rx="13"/>
      <path class="line-fill" d="M38 292 A38 38 0 1 0 84 292 L72 292 L72 318 L50 318 L50 292 Z"/>
      <path class="line" d="M38 292 A38 38 0 1 0 84 292 L72 292 L72 318 L50 318 L50 292 Z"/>
    </g></g>`,
  // Birrete
  formacion: `<g class="prop" data-prop="formacion">
      <path class="line-fill" d="M150 104 V138 Q200 160 250 138 V104 Z"/>
      <path class="line" d="M150 104 V138 Q200 160 250 138 V104"/>
      <path class="fill-sun" transform="translate(6 6)" d="M106 92 L200 52 L294 92 L200 132 Z"/>
      <path class="line-fill" d="M106 92 L200 52 L294 92 L200 132 Z"/>
      <path class="line" d="M106 92 L200 52 L294 92 L200 132 Z M200 92 L288 112 V150"/>
      <circle class="fill-coral" cx="288" cy="156" r="7"/>
    </g>`,
  // Sobre
  contacto: `<g class="prop" data-prop="contacto">
      <rect class="fill-coral" x="282" y="344" width="108" height="72" rx="6"/>
      <rect class="line-fill" x="274" y="336" width="108" height="72" rx="6"/>
      <rect class="line" x="274" y="336" width="108" height="72" rx="6"/>
      <path class="line" d="M274 340 L328 380 L382 340"/>
    </g>`,
};

export function companion(): string {
  return character(Object.values(COMPANION_PROPS).join(''), 'h-auto w-full');
}

/* ---------- Separadores entre secciones ---------- */

/** Línea ondulada a mano, de x0 a x1, alrededor de y=30. */
function wave(x0: number, x1: number, seed: number): string {
  const step = 40;
  let d = `M${x0} 30`;
  for (let x = x0, k = seed; x < x1; x += step, k++) {
    const amp = 7 + ((k * 7) % 5);
    d += ` Q${x + step / 2} ${k % 2 ? 30 - amp : 30 + amp} ${Math.min(x + step, x1)} 30`;
  }
  return d;
}

const DIVIDER_DOODLES = [
  // Estrella
  { fill: 'M260 6 L267 22 L284 23 L271 34 L275 51 L260 42 L245 51 L249 34 L236 23 L253 22 Z', line: 'M260 6 L267 22 L284 23 L271 34 L275 51 L260 42 L245 51 L249 34 L236 23 L253 22 Z' },
  // Rulo con flecha hacia abajo
  { fill: 'M248 18 a14 14 0 1 0 24 0 a14 14 0 1 0 -24 0', line: 'M232 30 C244 -4 286 4 276 30 C268 50 244 44 252 24 C258 10 280 12 286 30 M280 24 L286 32 L292 24' },
  // Corazón
  { fill: 'M260 52 C232 34 236 10 252 12 C258 13 260 18 260 22 C260 18 262 13 268 12 C284 10 288 34 260 52 Z', line: 'M260 52 C232 34 236 10 252 12 C258 13 260 18 260 22 C260 18 262 13 268 12 C284 10 288 34 260 52 Z' },
  // Avión de papel
  { fill: 'M232 34 L290 10 L270 52 Z', line: 'M232 34 L290 10 L270 52 L262 38 Z M262 38 L290 10' },
];

export function divider(index: number): string {
  const doodle = DIVIDER_DOODLES[index % DIVIDER_DOODLES.length];
  return drawable(`<div class="page py-2" aria-hidden="true">
    <svg class="illo divider mx-auto block h-auto w-full max-w-[520px] overflow-visible" viewBox="0 0 520 60" focusable="false" data-divider>
      <g class="offset"><path class="${index % 2 ? 'fill-coral' : 'fill-sun'}" transform="translate(5 5)" d="${doodle.fill}"/></g>
      <path class="line" d="${wave(8, 218, index)}"/>
      <path class="line" d="${doodle.line}"/>
      <path class="line" d="${wave(302, 512, index + 3)}"/>
    </svg>
  </div>`);
}

/* ---------- Íconos de proyectos (viewBox 160 x 120) ---------- */

const PROJECT_ICONS: Record<string, string> = {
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

  // Globo de chat con burbujas de escritura y un calendario con tilde
  'guinez-eventos-bot':
    offset(`<path class="fill-sun" d="M20 16 H112 Q120 16 120 24 V68 Q120 76 112 76 H52 L32 94 L36 76 H20 Q12 76 12 68 V24 Q12 16 20 16 Z"/><rect class="fill-coral" x="96" y="60" width="52" height="48" rx="6"/>`) +
    lines(`<path d="M20 16 H112 Q120 16 120 24 V68 Q120 76 112 76 H52 L32 94 L36 76 H20 Q12 76 12 68 V24 Q12 16 20 16 Z"/>
      <circle cx="44" cy="46" r="5"/><circle cx="66" cy="46" r="5"/><circle cx="88" cy="46" r="5"/>
      <rect x="96" y="60" width="52" height="48" rx="6"/>
      <path d="M96 74 H148 M108 54 V66 M136 54 V66 M110 90 L118 98 L134 82"/>`),

  // Dos copas brindando
  'guinez-eventos-web':
    offset(`<path class="fill-sun" d="M40 22 H76 Q78 52 58 60 Q38 52 40 22 Z"/><path class="fill-coral" d="M84 22 H120 Q122 52 102 60 Q82 52 84 22 Z"/>`) +
    lines(`<path d="M40 22 H76 Q78 52 58 60 Q38 52 40 22 Z M58 60 V96 M44 100 H72"/>
      <path d="M84 22 H120 Q122 52 102 60 Q82 52 84 22 Z M102 60 V96 M88 100 H116"/>
      <path d="M80 8 V16 M68 10 L72 16 M92 10 L88 16"/>`),

  // Juguete de tela: corazón con costuras
  'marulina':
    offset(`<path class="fill-sun" d="M80 104 C40 80 20 60 20 40 C20 22 34 12 48 12 C62 12 74 22 80 34 C86 22 98 12 112 12 C126 12 140 22 140 40 C140 60 120 80 80 104 Z"/><circle class="fill-coral" cx="120" cy="96" r="12"/>`) +
    lines(`<path d="M80 104 C40 80 20 60 20 40 C20 22 34 12 48 12 C62 12 74 22 80 34 C86 22 98 12 112 12 C126 12 140 22 140 40 C140 60 120 80 80 104 Z"/>
      <path d="M36 34 L42 30 M34 48 L40 46 M42 62 L48 58 M56 76 L60 70 M120 30 L126 34 M122 46 L128 48 M114 58 L120 62 M102 70 L106 76"/>
      <circle cx="120" cy="96" r="12"/><path d="M114 96 H126 M120 90 V102"/>`),

  // Torta de dos pisos con ejes 3D
  'torta-studio-3d':
    offset(`<rect class="fill-sun" x="30" y="62" width="80" height="34" rx="6"/><rect class="fill-coral" x="44" y="34" width="52" height="28" rx="6"/>`) +
    lines(`<rect x="30" y="62" width="80" height="34" rx="6"/>
      <rect x="44" y="34" width="52" height="28" rx="6"/>
      <path d="M20 104 H120 M70 34 V20 M66 18 Q70 10 74 18"/>
      <path d="M30 76 Q50 84 70 76 Q90 68 110 76"/>
      <path d="M130 100 V60 M130 100 L150 112 M130 100 L112 112 M126 64 L130 58 L134 64"/>`),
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
