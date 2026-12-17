import './styles/index.css';

// El contenido ya viene en el HTML (ver src/render). Aquí solo van las mejoras interactivas.

function initThemeToggle() {
  const button = document.getElementById('theme-toggle');
  if (!button) return;
  const root = document.documentElement;
  const sync = () => {
    button.setAttribute('aria-label', root.classList.contains('dark') ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  };
  sync();
  button.addEventListener('click', () => {
    const dark = root.classList.toggle('dark');
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      /* almacenamiento no disponible: el cambio dura solo esta visita */
    }
    sync();
  });
}

function initHeaderBorder() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const update = () => header.classList.toggle('border-ink', window.scrollY > 8);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initReveal() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -40px 0px', threshold: 0 },
  );
  items.forEach((el) => observer.observe(el));
}

function initCopyEmail() {
  const button = document.getElementById('copy-email');
  const label = button?.querySelector('[data-copy-label]');
  const email = button?.dataset.email;
  if (!button || !label || !email) return;
  let timer: number | undefined;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      label.textContent = 'Copiado';
    } catch {
      label.textContent = 'No se pudo copiar';
    }
    clearTimeout(timer);
    timer = window.setTimeout(() => (label.textContent = 'Copiar'), 2000);
  });
}

function initCertificateDialog() {
  const dialog = document.getElementById('cert-dialog') as HTMLDialogElement | null;
  const img = document.getElementById('cert-dialog-img') as HTMLImageElement | null;
  const title = document.getElementById('cert-dialog-title');
  const dataEl = document.getElementById('cert-data');
  if (!dialog || !img || !title || !dataEl) return;

  const certs: { title: string; image: string }[] = JSON.parse(dataEl.textContent || '[]');

  document.querySelectorAll<HTMLButtonElement>('[data-cert-open]').forEach((button) => {
    button.addEventListener('click', () => {
      const cert = certs[Number(button.dataset.certOpen)];
      if (!cert?.image) return;
      img.src = cert.image;
      img.alt = `Certificado: ${cert.title}`;
      title.textContent = cert.title;
      dialog.showModal();
    });
  });

  dialog.querySelector('[data-cert-close]')?.addEventListener('click', () => dialog.close());
  // Cerrar al hacer clic fuera de la imagen (sobre el fondo del diálogo).
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

function initCharacter() {
  const svg = document.getElementById('character')?.querySelector('svg');
  if (!svg || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const eyes = svg.querySelector<SVGGElement>('.eyes');
  const brows = svg.querySelector<SVGGElement>('.brows');
  const head = svg.querySelector<SVGGElement>('.head');

  // Mirar hacia un punto de la pantalla (coordenadas de cliente).
  const lookAt = (clientX: number, clientY: number) => {
    const box = svg.getBoundingClientRect();
    // Los ojos están aprox. al 46% del alto del dibujo.
    const cx = box.left + box.width / 2;
    const cy = box.top + box.height * 0.46;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const dist = Math.hypot(dx, dy) || 1;
    const reach = Math.min(1, dist / 400);
    const ex = (dx / dist) * 7 * reach;
    const ey = (dy / dist) * 5 * reach;
    if (eyes) eyes.style.transform = `translate(${ex}px, ${ey}px)`;
    if (head) head.style.transform = `rotate(${Math.max(-6, Math.min(6, dx / 90))}deg)`;
    // Cejas arriba cuando el cursor anda cerca, como sorprendido.
    if (brows) brows.style.transform = dist < box.width * 0.6 ? 'translateY(-5px)' : '';
  };

  let frame = 0;
  let lastMove = Date.now();
  window.addEventListener(
    'pointermove',
    (event) => {
      lastMove = Date.now();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => lookAt(event.clientX, event.clientY));
    },
    { passive: true },
  );

  // Sin mouse (celular) o sin movimiento: mira a lugares al azar de vez en cuando.
  window.setInterval(() => {
    if (Date.now() - lastMove < 4000 || document.hidden) return;
    const box = svg.getBoundingClientRect();
    lookAt(box.left + Math.random() * box.width * 3 - box.width, box.top + Math.random() * box.height * 1.5);
  }, 2600);
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SECTION_IDS = ['top', 'trabajo', 'stack', 'formacion', 'contacto'];

/** Avisa qué sección ocupa el centro de la pantalla. */
function onSectionChange(callback: (id: string) => void) {
  const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
  if (!sections.length || !('IntersectionObserver' in window)) return;
  let current = '';
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.target.id !== current) {
          current = entry.target.id;
          callback(current);
        }
      }
    },
    { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
  );
  sections.forEach((el) => observer.observe(el));
}

/** 6: el tono del papel de fondo cambia según la sección. */
function initTone() {
  onSectionChange((id) => {
    if (id === 'top') delete document.documentElement.dataset.tone;
    else document.documentElement.dataset.tone = id;
  });
}

/** 4: el personaje chico acompaña el scroll y cambia de objeto según la sección. */
function initCompanion() {
  const el = document.getElementById('companion');
  const bubble = el?.querySelector<HTMLElement>('[data-companion-text]');
  if (!el || !bubble) return;
  const props = el.querySelectorAll<SVGGElement>('.prop');
  const lines: Record<string, string> = {
    trabajo: '¡Mirá lo que construí!',
    stack: 'Mis herramientas',
    formacion: 'Siempre aprendiendo',
    contacto: '¿Hablamos?',
  };
  let timer: number | undefined;
  onSectionChange((id) => {
    const shown = id !== 'top';
    el.classList.toggle('is-shown', shown);
    props.forEach((prop) => prop.classList.toggle('is-active', prop.dataset.prop === id));
    clearTimeout(timer);
    bubble.classList.remove('is-shown');
    if (!shown) return;
    bubble.textContent = lines[id] ?? '';
    timer = window.setTimeout(() => {
      bubble.classList.add('is-shown');
      timer = window.setTimeout(() => bubble.classList.remove('is-shown'), 2600);
    }, 350);
  });
}

/** 5: el proyecto grande que se está leyendo redibuja su ícono. */
function initCurrentProject() {
  const projects = document.querySelectorAll<HTMLElement>('.featured-project');
  if (!('IntersectionObserver' in window)) {
    projects.forEach((p) => p.classList.add('is-current'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle('is-current', e.isIntersecting)),
    { rootMargin: '-40% 0px -40% 0px', threshold: 0 },
  );
  projects.forEach((p) => observer.observe(p));
}

/** 1 y 5: separadores que se trazan con el scroll y barra de progreso de cada proyecto. */
function initScrollProgress() {
  const dividers = [...document.querySelectorAll<SVGSVGElement>('[data-divider]')];
  const projects = [...document.querySelectorAll<HTMLElement>('.featured-project')];
  const clamp = (n: number) => Math.min(1, Math.max(0, n));

  if (reducedMotion) {
    dividers.forEach((d) => d.classList.add('is-drawn'));
    return;
  }

  let frame = 0;
  const update = () => {
    frame = 0;
    const vh = window.innerHeight;
    for (const d of dividers) {
      const top = d.getBoundingClientRect().top;
      // Empieza a trazarse al asomar por abajo y termina al llegar a ~45% de la pantalla.
      const draw = clamp((vh - top) / (vh * 0.55));
      d.style.setProperty('--draw', draw.toFixed(3));
      d.classList.toggle('is-drawn', draw > 0.85);
    }
    for (const p of projects) {
      const box = p.getBoundingClientRect();
      const progress = clamp((vh * 0.5 - box.top) / box.height);
      p.style.setProperty('--p', progress.toFixed(3));
    }
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  update();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
}

/** Los clips de proyectos se reproducen solo mientras están en pantalla. */
function initProjectVideos() {
  const videos = document.querySelectorAll<HTMLVideoElement>('[data-project-video]');
  if (reducedMotion || !('IntersectionObserver' in window)) return; // queda la imagen fija
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      }
    },
    { threshold: 0.25 },
  );
  videos.forEach((v) => observer.observe(v));
}

initThemeToggle();
initProjectVideos();
initTone();
initCompanion();
initCurrentProject();
initScrollProgress();
initCharacter();
initHeaderBorder();
initReveal();
initCopyEmail();
initCertificateDialog();
