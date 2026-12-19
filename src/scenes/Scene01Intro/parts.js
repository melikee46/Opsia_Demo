/**
 * Montaj Bandındaki Motor Parçaları (Parts)
 * ---------------------------------------------------------------------------
 * Pistonlar, dişliler, bujiler, cıvata blokları ve minik motor blokları.
 * Eşit aralıklı tek bir sürekli hat üzerinde sabit hızda kayarlar; asla
 * üst üste binmez veya birbirine değmezler.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';
const PART_TYPES = ['engineBlock', 'piston', 'gear', 'sparkPlug', 'boltAssembly'];

function buildPartSvg(type, palette) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', '44');
  svg.setAttribute('height', '44');
  svg.setAttribute('viewBox', '-22 -40 44 44');
  svg.style.overflow = 'visible';

  let inner = '';
  switch (type) {
    case 'piston':
      inner = `
        <rect x="-4.5" y="-16" width="9" height="14" rx="2" fill="${palette.industrialGray}" stroke="${palette.outline}" stroke-width="1.8"/>
        <circle cx="0" cy="-4" r="3" fill="${palette.industrialGrayDark}" stroke="${palette.outline}" stroke-width="1.4"/>
        <rect x="-11" y="-31" width="22" height="16" rx="3.5" fill="${palette.industrialGrayLight}" stroke="${palette.outline}" stroke-width="2"/>
        <line x1="-9" y1="-26" x2="9" y2="-26" stroke="${palette.accentYellow}" stroke-width="2"/>
        <line x1="-9" y1="-21" x2="9" y2="-21" stroke="${palette.industrialGrayDark}" stroke-width="1.8"/>
        <rect x="-5" y="-36" width="10" height="5" rx="1.8" fill="${palette.creamText}" stroke="${palette.outline}" stroke-width="1.6"/>
      `;
      break;

    case 'gear':
      inner = `
        <g transform="translate(0, -17)">
          <circle cx="0" cy="0" r="14" fill="${palette.accentYellow}" stroke="${palette.outline}" stroke-width="2" stroke-dasharray="5.5 3"/>
          <circle cx="0" cy="0" r="11" fill="${palette.accentYellow}" stroke="${palette.outline}" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="5.5" fill="${palette.industrialGrayDark}" stroke="${palette.outline}" stroke-width="1.6"/>
          <circle cx="0" cy="0" r="2.2" fill="${palette.creamText}"/>
        </g>
      `;
      break;

    case 'sparkPlug':
      inner = `
        <rect x="-3.5" y="-11" width="7" height="9" rx="1.8" fill="${palette.industrialGray}" stroke="${palette.outline}" stroke-width="1.8"/>
        <path d="M-2,-2 L-2,1.5 L3.5,1.5" fill="none" stroke="${palette.accentOrange}" stroke-width="2" stroke-linecap="round"/>
        <rect x="-8" y="-18" width="16" height="7" rx="2" fill="${palette.industrialGrayLight}" stroke="${palette.outline}" stroke-width="1.8"/>
        <rect x="-5.5" y="-32" width="11" height="15" rx="2.5" fill="${palette.creamText}" stroke="${palette.outline}" stroke-width="1.8"/>
        <line x1="-4.5" y1="-27" x2="4.5" y2="-27" stroke="${palette.industrialBlue}" stroke-width="1.8"/>
        <line x1="-4.5" y1="-22.5" x2="4.5" y2="-22.5" stroke="${palette.industrialBlue}" stroke-width="1.8"/>
        <rect x="-2.8" y="-37" width="5.6" height="5" rx="1.4" fill="${palette.accentYellow}" stroke="${palette.outline}" stroke-width="1.6"/>
      `;
      break;

    case 'boltAssembly':
      inner = `
        <rect x="-5.5" y="-21" width="11" height="19" rx="2.5" fill="${palette.industrialGrayLight}" stroke="${palette.outline}" stroke-width="2"/>
        <line x1="-4.5" y1="-15" x2="4.5" y2="-13.5" stroke="${palette.industrialGrayDark}" stroke-width="1.8"/>
        <line x1="-4.5" y1="-9.5" x2="4.5" y2="-8" stroke="${palette.industrialGrayDark}" stroke-width="1.8"/>
        <rect x="-11" y="-29" width="22" height="9" rx="2.8" fill="${palette.industrialBlueLight}" stroke="${palette.outline}" stroke-width="2"/>
        <rect x="-4" y="-34" width="8" height="5" rx="1.5" fill="${palette.accentYellow}" stroke="${palette.outline}" stroke-width="1.6"/>
      `;
      break;

    case 'engineBlock':
    default:
      inner = `
        <rect x="-13" y="-32" width="8" height="5.5" rx="1.8" fill="${palette.industrialGray}" stroke="${palette.outline}" stroke-width="1.6"/>
        <rect x="5" y="-32" width="8" height="5.5" rx="1.8" fill="${palette.industrialGray}" stroke="${palette.outline}" stroke-width="1.6"/>
        <rect x="-16" y="-27" width="32" height="25" rx="4.5" fill="${palette.industrialGrayDark}" stroke="${palette.outline}" stroke-width="2"/>
        <rect x="-13" y="-23" width="26" height="7" rx="2" fill="${palette.industrialBlue}" stroke="${palette.outline}" stroke-width="1.5"/>
        <circle cx="-7" cy="-9" r="3.8" fill="${palette.accentYellow}" stroke="${palette.outline}" stroke-width="1.5"/>
        <circle cx="7" cy="-9" r="3.8" fill="${palette.creamText}" stroke="${palette.outline}" stroke-width="1.5"/>
      `;
      break;
  }

  svg.innerHTML = inner;
  return svg;
}

export function createPartsManager({ container, config }) {
  const { palette, conveyor: cfg } = config;
  const parts = [];
  let trackOffset = 0;
  let trackSpan = 800;

  function rebuild(layout) {
    clear();

    const startX = layout.beltLeft + 26 * layout.scale;
    const endX = layout.beltRight - 24 * layout.scale;
    const usableSpan = Math.max(240, endX - startX);
    const spacing = cfg.partSpacing * layout.scale;
    const count = Math.max(3, Math.floor(usableSpan / spacing));
    const exactSpacing = usableSpan / count;
    trackSpan = count * exactSpacing;
    trackOffset = 0;

    for (let i = 0; i < count; i++) {
      const type = PART_TYPES[i % PART_TYPES.length];
      const el = document.createElement('div');
      el.className = 'part-node';
      el.appendChild(buildPartSvg(type, palette));
      container.appendChild(el);

      parts.push({
        type,
        el,
        baseOffset: i * exactSpacing,
        startX,
        usableSpan,
      });
    }
  }

  function clear() {
    for (const p of parts) {
      p.el.remove();
    }
    parts.length = 0;
  }

  function update(dt, layout, speedMult = 1) {
    if (parts.length === 0) return;

    trackOffset = (trackOffset + cfg.speed * speedMult * dt) % trackSpan;
    const fadeMargin = 32 * layout.scale;

    for (const p of parts) {
      const localX = (trackOffset + p.baseOffset) % trackSpan;
      const x = p.startX + localX;
      const y = layout.beltTopY;

      // Giriş ve çıkış kemerlerinden yumuşak görünürlük geçişi
      let alpha = 1;
      if (localX < fadeMargin) {
        alpha = Math.max(0, localX / fadeMargin);
      } else if (localX > p.usableSpan - fadeMargin) {
        alpha = Math.max(0, (p.usableSpan - localX) / fadeMargin);
      }

      p.el.style.opacity = alpha.toFixed(2);
      p.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${layout.scale.toFixed(3)})`;
    }
  }

  return { rebuild, clear, update };
}
