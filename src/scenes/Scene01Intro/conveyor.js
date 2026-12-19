/**
 * Teknolojik Montaj Bandı (Conveyor Belt)
 * ---------------------------------------------------------------------------
 * Sahnenin merkezinde sabit hızda, düzenli ve sakin akan yatay montaj bandı.
 * Arka ve ön işçi şeritlerinin kesişmeyen zemin koordinatlarını da hesaplar.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

function createRoller(cx, cy, r, palette) {
  const g = createSvgEl('g', { transform: `translate(${cx}, ${cy})` });

  g.appendChild(
    createSvgEl('circle', {
      cx: 0,
      cy: 0,
      r,
      fill: palette.industrialGrayDark,
      stroke: palette.outline,
      'stroke-width': 2.6,
    })
  );

  const spinner = createSvgEl('g', { transform: 'rotate(0)' });
  spinner.appendChild(
    createSvgEl('circle', {
      cx: 0,
      cy: 0,
      r: r * 0.72,
      fill: palette.industrialGray,
      stroke: palette.outline,
      'stroke-width': 1.8,
    })
  );

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    spinner.appendChild(
      createSvgEl('line', {
        x1: 0,
        y1: 0,
        x2: Math.cos(a) * r * 0.65,
        y2: Math.sin(a) * r * 0.65,
        stroke: palette.accentYellow,
        'stroke-width': Math.max(2, r * 0.13),
        'stroke-linecap': 'round',
      })
    );
  }

  spinner.appendChild(
    createSvgEl('circle', {
      cx: 0,
      cy: 0,
      r: r * 0.24,
      fill: palette.creamText,
      stroke: palette.outline,
      'stroke-width': 1.6,
    })
  );

  g.appendChild(spinner);
  return { group: g, spinner };
}

export function createConveyor({ beltLayer, config }) {
  const { palette, conveyor: cfg } = config;

  let layout = {
    width: 1280,
    height: 720,
    scale: 1,
    beltLeft: 90,
    beltRight: 1190,
    beltTopY: 430,
    beltHeight: 44,
    rearFloorY: 422,
    fgFloorY: 576,
    rollerRadius: 21,
  };

  let slatsTrack = null;
  let leftRoller = null;
  let rightRoller = null;
  let slatOffset = 0;
  let rollerAngle = 0;
  let slatSpacing = cfg.slatSpacing;

  function computeLayout(w, h) {
    const isMobile = w < 640;
    const scale = Math.max(0.68, Math.min(1.08, w / 1280));
    const marginX = isMobile ? Math.max(20, w * 0.05) : Math.max(58, w * 0.075);
    const beltLeft = marginX;
    const beltRight = w - marginX;
    const beltTopY = Math.round(h * (isMobile ? 0.61 : 0.6));
    const beltHeight = Math.round(42 * scale);
    const rollerRadius = Math.round(cfg.rollerRadius * scale);

    // Arka şerit bandın hemen arkasında, ön şerit ise bandın önünde güvenli mesafede
    const rearFloorY = Math.round(beltTopY - 8 * scale);
    const fgFloorY = Math.min(
      h - (isMobile ? 74 : 84),
      Math.round(beltTopY + beltHeight + (isMobile ? 78 : 96) * scale)
    );

    layout = {
      width: w,
      height: h,
      scale,
      beltLeft,
      beltRight,
      beltTopY,
      beltHeight,
      rearFloorY,
      fgFloorY,
      rollerRadius,
    };
    return layout;
  }

  function render(w, h) {
    const L = computeLayout(w, h);
    const { scale, beltLeft, beltRight, beltTopY, beltHeight, rollerRadius, fgFloorY } = L;
    const beltWidth = beltRight - beltLeft;
    slatSpacing = cfg.slatSpacing * scale;

    beltLayer.innerHTML = '';

    const svg = createSvgEl('svg', {
      class: 'conveyor-svg',
      viewBox: `0 0 ${w} ${h}`,
    });

    const defs = createSvgEl('defs');
    const clip = createSvgEl('clipPath', { id: 'belt-slats-clip' });
    clip.appendChild(
      createSvgEl('rect', {
        x: beltLeft + rollerRadius * 0.35,
        y: beltTopY - 5,
        width: Math.max(40, beltWidth - rollerRadius * 0.7),
        height: 18 * scale,
        rx: 5,
      })
    );
    defs.appendChild(clip);
    svg.appendChild(defs);

    // 1. Destek Ayakları (Mat tuğla sütunlar)
    const legCount = w < 640 ? 2 : 4;
    for (let i = 0; i < legCount; i++) {
      const t = (i + 0.5) / legCount;
      const lx = beltLeft + beltWidth * t - 12 * scale;
      const legH = fgFloorY - (beltTopY + beltHeight) + 6;
      svg.appendChild(
        createSvgEl('rect', {
          x: lx,
          y: beltTopY + beltHeight - 4,
          width: 24 * scale,
          height: Math.max(20, legH),
          rx: 4,
          fill: palette.bgElevated,
          stroke: palette.outline,
          'stroke-width': 2.2,
        })
      );
      svg.appendChild(
        createSvgEl('rect', {
          x: lx - 5 * scale,
          y: fgFloorY - 8,
          width: 34 * scale,
          height: 8,
          rx: 2.5,
          fill: palette.industrialGrayDark,
          stroke: palette.outline,
          'stroke-width': 1.8,
        })
      );
    }

    // 2. Bandın Üst Yüzeyi
    svg.appendChild(
      createSvgEl('rect', {
        x: beltLeft,
        y: beltTopY,
        width: beltWidth,
        height: 12 * scale,
        rx: 6 * scale,
        fill: palette.bgDeep,
        stroke: palette.industrialGrayDark,
        'stroke-width': 1.8,
      })
    );

    const slatsClipGroup = createSvgEl('g', { 'clip-path': 'url(#belt-slats-clip)' });
    slatsTrack = createSvgEl('g', { class: 'belt-slats-track' });

    const totalSlats = Math.ceil(beltWidth / slatSpacing) + 4;
    for (let i = -2; i < totalSlats; i++) {
      const sx = beltLeft + i * slatSpacing;
      slatsTrack.appendChild(
        createSvgEl('rect', {
          x: sx,
          y: beltTopY - 2,
          width: 24 * scale,
          height: 6 * scale,
          rx: 2,
          fill: i % 2 === 0 ? palette.industrialGray : palette.industrialGrayDark,
          stroke: palette.outline,
          'stroke-width': 1.4,
        })
      );
      slatsTrack.appendChild(
        createSvgEl('rect', {
          x: sx + 8 * scale,
          y: beltTopY + 5.5 * scale,
          width: 9 * scale,
          height: 2.5 * scale,
          rx: 1.2,
          fill: palette.accentYellow,
          opacity: 0.65,
        })
      );
    }
    slatsClipGroup.appendChild(slatsTrack);
    svg.appendChild(slatsClipGroup);

    // 3. Ana Şasi Gövdesi
    const chassisY = beltTopY + 10 * scale;
    const chassisH = beltHeight - 10 * scale;
    svg.appendChild(
      createSvgEl('rect', {
        x: beltLeft,
        y: chassisY,
        width: beltWidth,
        height: chassisH,
        rx: 9 * scale,
        fill: palette.industrialGrayDark,
        stroke: palette.outline,
        'stroke-width': 2.5,
      })
    );

    // Sıcak Sarı Vurgu Şeridi
    svg.appendChild(
      createSvgEl('rect', {
        x: beltLeft + rollerRadius + 10,
        y: chassisY + 6 * scale,
        width: Math.max(40, beltWidth - rollerRadius * 2 - 20),
        height: 4 * scale,
        rx: 2,
        fill: palette.accentYellow,
        opacity: 0.85,
      })
    );

    // Şasi Perçin / Stud Noktaları
    const studStep = 86 * scale;
    for (let sx = beltLeft + rollerRadius + 28; sx < beltRight - rollerRadius - 20; sx += studStep) {
      svg.appendChild(
        createSvgEl('circle', {
          cx: sx,
          cy: chassisY + chassisH * 0.58,
          r: 3.4 * scale,
          fill: palette.industrialGray,
          stroke: palette.outline,
          'stroke-width': 1.4,
        })
      );
    }

    // 4. Uçlardaki Dönen Silindirler
    const rollerY = beltTopY + beltHeight * 0.48;
    leftRoller = createRoller(beltLeft + rollerRadius * 0.35, rollerY, rollerRadius, palette);
    rightRoller = createRoller(beltRight - rollerRadius * 0.35, rollerY, rollerRadius, palette);
    svg.appendChild(leftRoller.group);
    svg.appendChild(rightRoller.group);

    // 5. Sol Giriş Kemeri & Sağ Kalite Kontrol Kapısı
    const portalW = 30 * scale;
    const portalH = 56 * scale;

    // Sol giriş
    svg.appendChild(
      createSvgEl('rect', {
        x: beltLeft + 6,
        y: beltTopY - portalH + 6,
        width: portalW,
        height: portalH,
        rx: 5,
        fill: palette.bgElevated,
        stroke: palette.outline,
        'stroke-width': 2.2,
      })
    );
    for (let s = 0; s < 2; s++) {
      svg.appendChild(
        createSvgEl('rect', {
          x: beltLeft + 10 + s * 12 * scale,
          y: beltTopY - portalH + 1,
          width: 9 * scale,
          height: 6,
          rx: 2,
          fill: palette.industrialGray,
          stroke: palette.outline,
          'stroke-width': 1.6,
        })
      );
    }
    svg.appendChild(
      createSvgEl('circle', {
        cx: beltLeft + 6 + portalW * 0.5,
        cy: beltTopY - portalH + 18 * scale,
        r: 3.2 * scale,
        fill: palette.accentYellow,
        class: 'led-calm',
      })
    );

    // Sağ çıkış / kontrol kapısı (tek küçük turuncu sensör vurgusu)
    const exitX = beltRight - 36 * scale;
    svg.appendChild(
      createSvgEl('rect', {
        x: exitX,
        y: beltTopY - portalH + 6,
        width: portalW,
        height: portalH,
        rx: 5,
        fill: palette.bgElevated,
        stroke: palette.outline,
        'stroke-width': 2.2,
      })
    );
    svg.appendChild(
      createSvgEl('circle', {
        cx: exitX + portalW * 0.5,
        cy: beltTopY - portalH + 18 * scale,
        r: 3.4 * scale,
        fill: palette.accentOrange,
        class: 'led-calm-alt',
      })
    );

    // 6. Ön Plan Maket Yürüme Platformu
    svg.appendChild(
      createSvgEl('rect', {
        x: -40,
        y: fgFloorY,
        width: w + 80,
        height: 12 * scale,
        rx: 3,
        fill: palette.bgElevated,
        stroke: palette.outline,
        'stroke-width': 2,
      })
    );
    svg.appendChild(
      createSvgEl('rect', {
        x: -40,
        y: fgFloorY + 2,
        width: w + 80,
        height: 2.5,
        fill: 'rgba(246, 241, 231, 0.08)',
      })
    );

    beltLayer.appendChild(svg);
  }

  function update(dt, speedMult = 1) {
    const speed = cfg.speed * speedMult;
    slatOffset = (slatOffset + speed * dt) % slatSpacing;
    rollerAngle = (rollerAngle + (speed / layout.rollerRadius) * (180 / Math.PI) * dt) % 360;

    if (slatsTrack) {
      slatsTrack.setAttribute('transform', `translate(${slatOffset.toFixed(2)}, 0)`);
    }
    if (leftRoller) {
      leftRoller.spinner.setAttribute('transform', `rotate(${rollerAngle.toFixed(2)})`);
    }
    if (rightRoller) {
      rightRoller.spinner.setAttribute('transform', `rotate(${rollerAngle.toFixed(2)})`);
    }
  }

  function getLayout() {
    return layout;
  }

  return { render, update, getLayout };
}
