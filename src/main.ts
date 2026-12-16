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
  const button = document.getElementById('character');
  const bubble = document.getElementById('bubble');
  const svg = button?.querySelector('svg');
  if (!button || !bubble || !svg) return;

  const eyes = svg.querySelector<SVGGElement>('.eyes');
  const brows = svg.querySelector<SVGGElement>('.brows');
  const head = svg.querySelector<SVGGElement>('.head');
  const mouthOpen = svg.querySelector<SVGPathElement>('.mouth-open');
  const mouthClosed = svg.querySelector<SVGPathElement>('.mouth-closed');
  const lines: string[] = JSON.parse(button.dataset.lines || '[]');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let index = 0;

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

  if (!reduceMotion) {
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

  const talk = () => {
    if (mouthOpen && mouthClosed) {
      mouthOpen.style.opacity = '1';
      mouthClosed.style.opacity = '0';
      window.setTimeout(() => {
        mouthOpen.style.opacity = '0';
        mouthClosed.style.opacity = '1';
      }, 700);
    }
  };

  button.addEventListener('click', () => {
    if (!lines.length) return;
    index = (index + 1) % lines.length;
    bubble.classList.add('is-changing');
    button.classList.remove('is-hopping');
    // Forzar reflow para poder repetir la animación del salto.
    void button.offsetWidth;
    button.classList.add('is-hopping');
    talk();
    window.setTimeout(() => {
      bubble.textContent = lines[index];
      bubble.classList.remove('is-changing');
    }, reduceMotion ? 0 : 180);
  });
}

initThemeToggle();
initCharacter();
initHeaderBorder();
initReveal();
initCopyEmail();
initCertificateDialog();
