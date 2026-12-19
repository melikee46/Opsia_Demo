/**
 * Arka Plan Maket Stüdyosu ve Fabrika Dioraması (Factory Background)
 * ---------------------------------------------------------------------------
 * Yavaş dönen dişliler, sade endüstriyel borular, sakin yanıp sönen küçük
 * LED'ler, soldan sağa sırayla açılan stüdyo lambaları ve arka çalışma tezgahı.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

function buildGearPath(outerR, innerR, teeth) {
  const points = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.2;
    const a2 = a0 + step * 0.36;
    const a3 = a0 + step * 0.64;
    const a4 = a0 + step * 0.8;
    points.push(
      [Math.cos(a0) * innerR, Math.sin(a0) * innerR],
      [Math.cos(a1) * outerR, Math.sin(a1) * outerR],
      [Math.cos(a2) * outerR, Math.sin(a2) * outerR],
      [Math.cos(a3) * innerR, Math.sin(a3) * innerR],
      [Math.cos(a4) * innerR, Math.sin(a4) * innerR]
    );
  }
  return (
    points
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'}${p[0].toFixed(2)},${p[1].toFixed(2)}`)
      .join(' ') + ' Z'
  );
}

function createGearNode({ x, y, radius, teeth, fill, rim, hub, outline, spokes = 5, speed = 6 }) {
  const g = createSvgEl('g', { transform: `translate(${x}, ${y})` });
  const rotor = createSvgEl('g', { transform: 'rotate(0)' });

  rotor.appendChild(
    createSvgEl('path', {
      d: buildGearPath(radius, radius * 0.82, teeth),
      fill,
      stroke: outline,
      'stroke-width': 2.2,
      'stroke-linejoin': 'round',
    })
  );

  rotor.appendChild(
    createSvgEl('circle', {
      cx: 0,
      cy: 0,
      r: radius * 0.62,
      fill: rim,
      stroke: outline,
      'stroke-width': 1.8,
    })
  );

  for (let i = 0; i < spokes; i++) {
    const a = (i * Math.PI * 2) / spokes;
    rotor.appendChild(
      createSvgEl('circle', {
        cx: Math.cos(a) * radius * 0.4,
        cy: Math.sin(a) * radius * 0.4,
        r: radius * 0.12,
        fill: '#0f1623',
        opacity: 0.72,
      })
    );
  }

  rotor.appendChild(
    createSvgEl('circle', {
      cx: 0,
      cy: 0,
      r: radius * 0.2,
      fill: hub,
      stroke: outline,
      'stroke-width': 1.8,
    })
  );

  g.appendChild(rotor);
  return { group: g, rotor, angle: Math.random() * 360, speed };
}

function createPipe(parent, d, strokeWidth, color, outline) {
  parent.appendChild(
    createSvgEl('path', {
      d,
      fill: 'none',
      stroke: outline,
      'stroke-width': strokeWidth + 4,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      opacity: 0.75,
    })
  );
  parent.appendChild(
    createSvgEl('path', {
      d,
      fill: 'none',
      stroke: color,
      'stroke-width': strokeWidth,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    })
  );
  parent.appendChild(
    createSvgEl('path', {
      d,
      fill: 'none',
      stroke: 'rgba(246, 241, 231, 0.1)',
      'stroke-width': Math.max(2.5, strokeWidth * 0.24),
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    })
  );
}

function createStudBlock(parent, { x, y, w, h, fill, studFill, outline, studs = 3 }) {
  const g = createSvgEl('g');
  const studW = Math.min(16, (w - 14) / Math.max(1, studs) - 6);
  const gap = (w - studs * studW) / (studs + 1);
  for (let i = 0; i < studs; i++) {
    g.appendChild(
      createSvgEl('rect', {
        x: x + gap + i * (studW + gap),
        y: y - 6,
        width: studW,
        height: 7,
        rx: 2,
        fill: studFill || fill,
        stroke: outline,
        'stroke-width': 1.8,
      })
    );
  }
  g.appendChild(
    createSvgEl('rect', {
      x,
      y,
      width: w,
      height: h,
      rx: 5,
      fill,
      stroke: outline,
      'stroke-width': 2.2,
    })
  );
  parent.appendChild(g);
  return g;
}

export function createFactoryBg({ bgLayer, midLayer, palette }) {
  let gears = [];
  let steamVents = [];
  let lampBulbs = [];
  let telemetryBars = [];
  let elapsed = 0;

  function render(w, h, layout) {
    gears = [];
    steamVents = [];
    lampBulbs = [];
    telemetryBars = [];

    bgLayer.innerHTML = '';
    midLayer.innerHTML = '';

    const isMobile = w < 640;
    const { scale, beltTopY, beltLeft, beltRight } = layout;

    // --- KATMAN 1: ARKA PLAN (Yavaş Dişliler, Borular, Stüdyo Lambaları) ---
    const bgSvg = createSvgEl('svg', {
      class: 'factory-svg',
      viewBox: `0 0 ${w} ${h}`,
    });

    // İnce stüdyo tavan rayı
    const railY = Math.max(12, h * 0.028);
    bgSvg.appendChild(
      createSvgEl('rect', {
        x: -40,
        y: railY,
        width: w + 80,
        height: 11 * scale,
        rx: 3,
        fill: palette.industrialGrayDark,
        stroke: palette.outline,
        'stroke-width': 2,
      })
    );

    // 3 mat stüdyo sarkıt lambası (soldan sağa sırayla açılır)
    const lampXs = [w * 0.21, w * 0.5, w * 0.79];
    lampXs.forEach((lx, idx) => {
      const cordLen = (idx === 1 ? 16 : 24) * scale;
      bgSvg.appendChild(
        createSvgEl('line', {
          x1: lx,
          y1: railY + 11 * scale,
          x2: lx,
          y2: railY + 11 * scale + cordLen,
          stroke: palette.industrialGray,
          'stroke-width': 2.5,
        })
      );
      const ly = railY + 11 * scale + cordLen;
      bgSvg.appendChild(
        createSvgEl('path', {
          d: `M${lx - 18 * scale},${ly + 11 * scale} L${lx - 9 * scale},${ly} L${lx + 9 * scale},${ly} L${lx + 18 * scale},${ly + 11 * scale} Z`,
          fill: palette.industrialGrayDark,
          stroke: palette.outline,
          'stroke-width': 2,
        })
      );
      const bulb = createSvgEl('ellipse', {
        cx: lx,
        cy: ly + 11 * scale,
        rx: 11 * scale,
        ry: 3.5 * scale,
        fill: palette.accentYellow,
        opacity: 0.12,
      });
      bgSvg.appendChild(bulb);
      lampBulbs.push(bulb);
    });

    // Yavaş dönen arka plan dişlileri (sakin tempo: 4-8 deg/sn)
    const gearSpecs = [
      {
        x: w * (isMobile ? 0.08 : 0.12),
        y: beltTopY - 122 * scale,
        radius: 62 * scale,
        teeth: 14,
        fill: '#182336',
        rim: '#212f47',
        hub: palette.industrialBlueDark,
        outline: palette.outline,
        speed: 4.8,
      },
      {
        x: w * (isMobile ? 0.08 : 0.12) + 78 * scale,
        y: beltTopY - 64 * scale,
        radius: 36 * scale,
        teeth: 10,
        fill: '#1e2c44',
        rim: palette.industrialGrayDark,
        hub: palette.accentYellowSoft,
        outline: palette.outline,
        speed: -8.2,
      },
      {
        x: w * (isMobile ? 0.92 : 0.88),
        y: beltTopY - 126 * scale,
        radius: 64 * scale,
        teeth: 14,
        fill: '#182336',
        rim: '#212f47',
        hub: palette.industrialGray,
        outline: palette.outline,
        speed: -4.4,
      },
      {
        x: w * (isMobile ? 0.92 : 0.88) - 80 * scale,
        y: beltTopY - 68 * scale,
        radius: 36 * scale,
        teeth: 10,
        fill: '#1e2c44',
        rim: palette.industrialGrayDark,
        hub: palette.industrialBlueLight,
        outline: palette.outline,
        speed: 7.8,
      },
    ];

    gearSpecs.forEach((spec) => {
      const gear = createGearNode(spec);
      bgSvg.appendChild(gear.group);
      gears.push(gear);
    });

    // Sade endüstriyel borular
    const pipeY = beltTopY - 188 * scale;
    createPipe(
      bgSvg,
      `M-40,${pipeY} L${w * 0.16},${pipeY} Q${w * 0.19},${pipeY} ${w * 0.19},${pipeY + 28 * scale} L${w * 0.19},${beltTopY + 50}`,
      13 * scale,
      palette.industrialGrayDark,
      palette.outline
    );
    createPipe(
      bgSvg,
      `M${w + 40},${pipeY + 20 * scale} L${w * 0.83},${pipeY + 20 * scale} Q${w * 0.8},${pipeY + 20 * scale} ${w * 0.8},${pipeY + 48 * scale} L${w * 0.8},${beltTopY + 50}`,
      13 * scale,
      palette.industrialGrayDark,
      palette.outline
    );

    // Çok seyrek buhar çıkışı için 2 küçük valf
    const vents = [
      { x: w * 0.19, y: pipeY + 34 * scale },
      { x: w * 0.8, y: pipeY + 54 * scale },
    ];
    vents.forEach((vp) => {
      bgSvg.appendChild(
        createSvgEl('rect', {
          x: vp.x - 10 * scale,
          y: vp.y - 5 * scale,
          width: 20 * scale,
          height: 10 * scale,
          rx: 3,
          fill: palette.industrialGray,
          stroke: palette.outline,
          'stroke-width': 1.8,
        })
      );
      steamVents.push({ x: vp.x, y: vp.y - 7 * scale });
    });

    bgLayer.appendChild(bgSvg);

    // --- KATMAN 2: ORTA PLAN (Maket Kaidesi, Arka Çalışma Tezgahı, Sakin LED'ler) ---
    const midSvg = createSvgEl('svg', {
      class: 'factory-svg',
      viewBox: `0 0 ${w} ${h}`,
    });

    // Maket masası arka platformu / dioramayı toplayan yumuşak zemin düzlemi
    midSvg.appendChild(
      createSvgEl('rect', {
        x: -40,
        y: beltTopY - 12 * scale,
        width: w + 80,
        height: h - (beltTopY - 12 * scale) + 40,
        fill: 'rgba(15, 22, 35, 0.42)',
      })
    );

    // Arka şerit işçilerinin arkasında ince tezgah şeridi (sakin maket derinliği)
    const benchW = beltRight - beltLeft - 40 * scale;
    midSvg.appendChild(
      createSvgEl('rect', {
        x: beltLeft + 20 * scale,
        y: beltTopY - 20 * scale,
        width: benchW,
        height: 10 * scale,
        rx: 4,
        fill: palette.industrialGrayDark,
        stroke: palette.outline,
        'stroke-width': 1.8,
      })
    );

    // Kontrol konsolu (sol arka)
    if (!isMobile) {
      const panelW = 86 * scale;
      const panelH = 66 * scale;
      const panelX = beltLeft + 32 * scale;
      const panelY = beltTopY - panelH - 12 * scale;

      createStudBlock(midSvg, {
        x: panelX,
        y: panelY,
        w: panelW,
        h: panelH,
        fill: palette.industrialGrayDark,
        studFill: palette.industrialGray,
        outline: palette.outline,
        studs: 3,
      });

      midSvg.appendChild(
        createSvgEl('rect', {
          x: panelX + 10 * scale,
          y: panelY + 12 * scale,
          width: panelW - 20 * scale,
          height: 24 * scale,
          rx: 3,
          fill: palette.bgDeep,
          stroke: palette.outline,
          'stroke-width': 1.5,
        })
      );

      for (let i = 0; i < 4; i++) {
        const bar = createSvgEl('rect', {
          x: panelX + (15 + i * 14) * scale,
          y: panelY + 18 * scale,
          width: 7 * scale,
          height: 14 * scale,
          rx: 1.5,
          fill: i === 2 ? palette.accentOrange : palette.accentYellow,
          opacity: 0.85,
        });
        midSvg.appendChild(bar);
        telemetryBars.push({
          el: bar,
          baseY: panelY + 32 * scale,
          maxH: 15 * scale,
          phase: i * 1.1,
        });
      }

      // 3 sakin durum LED'i
      [palette.accentYellow, palette.accentYellow, palette.accentOrange].forEach((col, i) => {
        midSvg.appendChild(
          createSvgEl('circle', {
            cx: panelX + (20 + i * 22) * scale,
            cy: panelY + 49 * scale,
            r: 3.2 * scale,
            fill: col,
            class: i === 2 ? 'led-calm-alt' : 'led-calm',
          })
        );
      });
    }

    // Sağ tarafta yağlanacak sabit dişli istasyonu (yağlayıcı işçinin yanında)
    const oilStationX = beltLeft + 18 * scale + benchW * 0.59 + 26 * scale;
    const oilStationY = beltTopY - 36 * scale;
    const miniGear = createGearNode({
      x: oilStationX,
      y: oilStationY,
      radius: 17 * scale,
      teeth: 8,
      fill: palette.industrialGray,
      rim: palette.industrialGrayDark,
      hub: palette.accentOrange,
      outline: palette.outline,
      spokes: 4,
      speed: 11,
    });
    midSvg.appendChild(miniGear.group);
    gears.push(miniGear);

    // Diorama bandı altı yumuşak gölge
    midSvg.appendChild(
      createSvgEl('ellipse', {
        cx: w * 0.5,
        cy: beltTopY + 76 * scale,
        rx: (beltRight - beltLeft) * 0.52,
        ry: 22 * scale,
        fill: 'rgba(6, 9, 17, 0.55)',
      })
    );

    midLayer.appendChild(midSvg);
  }

  function setLightProgress(left, center, right) {
    const vals = [left, center, right];
    lampBulbs.forEach((bulb, idx) => {
      const p = vals[idx] ?? 1;
      bulb.setAttribute('opacity', (0.12 + 0.82 * p).toFixed(2));
    });
  }

  function update(dt, speedMult = 1) {
    elapsed += dt * speedMult;

    for (const g of gears) {
      g.angle = (g.angle + g.speed * dt * speedMult) % 360;
      g.rotor.setAttribute('transform', `rotate(${g.angle.toFixed(2)})`);
    }

    for (const bar of telemetryBars) {
      const h = Math.max(4, bar.maxH * (0.4 + 0.6 * (0.5 + 0.5 * Math.sin(elapsed * 1.8 + bar.phase))));
      bar.el.setAttribute('y', (bar.baseY - h).toFixed(1));
      bar.el.setAttribute('height', h.toFixed(1));
    }
  }

  function getSteamVents() {
    return steamVents;
  }

  return { render, update, setLightProgress, getSteamVents };
}
