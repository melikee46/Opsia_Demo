/**
 * Özel Minimal Dişli İmleci (Custom Gear Cursor)
 * ---------------------------------------------------------------------------
 * Masaüstü cihazlarda krem/sarı renkte sade bir 8 dişli çark ikonu gösterir.
 * Fare hareket ettikçe kat edilen mesafeyle orantılı yumuşak şekilde döner,
 * tıklanabilir öğelerin üzerinde büyür ve tıklamada hafif "tık" tepkisi verir.
 * Dokunmatik cihazlarda otomatik olarak devre dışı kalır.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function buildGearCursorPath(outerR, innerR, teeth) {
  const pts = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.18;
    const a2 = a0 + step * 0.36;
    const a3 = a0 + step * 0.64;
    const a4 = a0 + step * 0.82;
    pts.push(
      [Math.cos(a0) * innerR, Math.sin(a0) * innerR],
      [Math.cos(a1) * outerR, Math.sin(a1) * outerR],
      [Math.cos(a2) * outerR, Math.sin(a2) * outerR],
      [Math.cos(a3) * innerR, Math.sin(a3) * innerR],
      [Math.cos(a4) * innerR, Math.sin(a4) * innerR]
    );
  }
  return (
    pts
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'}${(12 + p[0]).toFixed(2)},${(12 + p[1]).toFixed(2)}`)
      .join(' ') + ' Z'
  );
}

export function createCustomCursor({ config, isHoverTarget }) {
  const isTouchDevice =
    window.matchMedia('(pointer: coarse)').matches ||
    (navigator.maxTouchPoints > 0 && !window.matchMedia('(pointer: fine)').matches);

  if (!config.cursor.enabled || isTouchDevice) {
    return {
      update() {},
      destroy() {},
    };
  }

  const { palette } = config;

  const cursorEl = document.createElement('div');
  cursorEl.className = 'custom-cursor';
  cursorEl.setAttribute('aria-hidden', 'true');

  const innerEl = document.createElement('div');
  innerEl.className = 'custom-cursor-inner';

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', '24');
  svg.setAttribute('height', '24');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.innerHTML = `
    <path d="${buildGearCursorPath(10.2, 7.6, 8)}" fill="${palette.creamText}" stroke="${palette.outline}" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="12" cy="12" r="4.2" fill="${palette.accentYellow}" stroke="${palette.outline}" stroke-width="1.4"/>
    <circle cx="12" cy="12" r="1.5" fill="${palette.outline}"/>
  `;

  innerEl.appendChild(svg);
  cursorEl.appendChild(innerEl);
  document.body.appendChild(cursorEl);

  let active = false;
  let x = -100;
  let y = -100;
  let lastX = -100;
  let lastY = -100;
  let angle = 0;
  let targetAngle = 0;
  let clickTimeout = null;

  function onPointerMove(e) {
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

    if (!active) {
      active = true;
      document.documentElement.classList.add('custom-cursor-active');
      cursorEl.classList.add('is-visible');
      lastX = e.clientX;
      lastY = e.clientY;
    }

    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    x = e.clientX;
    y = e.clientY;

    const dist = Math.hypot(dx, dy);
    const sign = dx >= 0 ? 1 : -1;
    targetAngle += dist * 0.65 * sign;

    const hovering =
      Boolean(e.target && e.target.closest('button, a, [role="button"]')) ||
      (typeof isHoverTarget === 'function' && isHoverTarget(x, y));

    cursorEl.classList.toggle('is-hover', hovering);
  }

  function onPointerDown(e) {
    if (!active || (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen')) return;
    cursorEl.classList.add('is-clicking');
    clearTimeout(clickTimeout);
    clickTimeout = setTimeout(() => {
      cursorEl.classList.remove('is-clicking');
    }, 150);
  }

  function onPointerLeave() {
    cursorEl.classList.remove('is-visible');
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true });
  document.addEventListener('mouseleave', onPointerLeave);

  function update() {
    if (!active) return;
    angle += (targetAngle - angle) * 0.22;
    cursorEl.style.transform = `translate3d(${(x - 12).toFixed(1)}px, ${(y - 12).toFixed(1)}px, 0) rotate(${angle.toFixed(2)}deg)`;
  }

  function destroy() {
    clearTimeout(clickTimeout);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerdown', onPointerDown);
    document.removeEventListener('mouseleave', onPointerLeave);
    document.documentElement.classList.remove('custom-cursor-active');
    cursorEl.remove();
  }

  return { update, destroy };
}
