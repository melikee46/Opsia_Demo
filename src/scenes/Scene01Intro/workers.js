/**
 * Tuğla Oyuncak Tarzı Minifigür İşçiler — Ayrık Şeritli Sakin & Koşan Hat
 * ---------------------------------------------------------------------------
 * İşçiler asla çarpışmaz, itişmez veya üst üste binmez.
 * Arka çalışma bandında sabit görevli istasyonlar (parça yerleştirme, cıvata
 * sıkma, dişli yağlama, başparmak yukarı onayı) ve ön şeritte birbirinden
 * tamamen ayrık bölgelerde koşan birden fazla işçi yer alır.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function easeInOutSine(t) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function buildWorkerDom({ roleKey, task }, palette) {
  const rolePalette = palette.workers[roleKey];
  const root = document.createElement('div');
  root.className = 'worker-node';

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', '88');
  svg.setAttribute('height', '96');
  svg.setAttribute('viewBox', '-40 -88 88 96');
  svg.style.overflow = 'visible';

  // Şapka / Baret (üstte tuğla stud çıkıntısı)
  let headgear = '';
  if (roleKey === 'yellowHat') {
    headgear = `
      <rect x="-4.5" y="-22" width="9" height="4.5" rx="1.6" fill="${rolePalette.hat}" stroke="${palette.outline}" stroke-width="1.6"/>
      <path d="M-12.5,-12 C-12.5,-19.5 12.5,-19.5 12.5,-12 Z" fill="${rolePalette.hat}" stroke="${palette.outline}" stroke-width="1.9"/>
      <rect x="-14.5" y="-13" width="29" height="3.8" rx="1.8" fill="${rolePalette.hat}" stroke="${palette.outline}" stroke-width="1.6"/>
    `;
  } else if (roleKey === 'blueCollar') {
    headgear = `
      <rect x="-4.5" y="-21" width="9" height="4.5" rx="1.6" fill="${rolePalette.hat}" stroke="${palette.outline}" stroke-width="1.6"/>
      <rect x="-11.5" y="-17.5" width="23" height="6.5" rx="2.8" fill="${rolePalette.hat}" stroke="${palette.outline}" stroke-width="1.9"/>
      <rect x="6" y="-13.5" width="10" height="3.6" rx="1.8" fill="${rolePalette.primary}" stroke="${palette.outline}" stroke-width="1.6"/>
    `;
  } else {
    headgear = `
      <rect x="-4.5" y="-21" width="9" height="4.5" rx="1.6" fill="${rolePalette.hat}" stroke="${palette.outline}" stroke-width="1.6"/>
      <rect x="-11.5" y="-17.5" width="23" height="6.5" rx="2.4" fill="${rolePalette.hat}" stroke="${palette.outline}" stroke-width="1.9"/>
      <rect x="-8" y="-13" width="16" height="3" rx="1.2" fill="${rolePalette.accent}" opacity="0.85"/>
    `;
  }

  // Göreve özel küçük el aksesuarı
  let toolSvg = '';
  if (task === 'tightenBolt') {
    toolSvg = `
      <g transform="translate(0, 16) rotate(-25)">
        <rect x="-1.8" y="-9" width="3.6" height="12" rx="1.4" fill="${palette.creamText}" stroke="${palette.outline}" stroke-width="1.4"/>
        <circle cx="0" cy="-10" r="3.6" fill="${palette.industrialGrayLight}" stroke="${palette.outline}" stroke-width="1.4"/>
      </g>
    `;
  } else if (task === 'oilGear') {
    toolSvg = `
      <g transform="translate(3, 15) rotate(12)">
        <rect x="-3.5" y="-6" width="7" height="8" rx="2" fill="${palette.accentYellow}" stroke="${palette.outline}" stroke-width="1.4"/>
        <path d="M2,-5 L9,-10" stroke="${palette.accentOrange}" stroke-width="2.2" stroke-linecap="round"/>
      </g>
    `;
  } else if (task === 'inspectApprove') {
    toolSvg = `
      <g class="w-thumbsup" transform="translate(1, 14)" style="opacity:0">
        <rect x="-3" y="-3" width="6" height="6" rx="1.8" fill="${palette.toyHead}" stroke="${palette.outline}" stroke-width="1.4"/>
        <rect x="-1.5" y="-9" width="3.2" height="7" rx="1.5" fill="${palette.toyHead}" stroke="${palette.outline}" stroke-width="1.4"/>
      </g>
    `;
  } else if (task === 'runLane' && roleKey === 'grayCollar') {
    toolSvg = `
      <g transform="translate(3, 14) rotate(-14)">
        <rect x="-4" y="-6" width="8" height="11" rx="1.5" fill="${palette.industrialGrayDark}" stroke="${palette.outline}" stroke-width="1.4"/>
        <rect x="-2.6" y="-4.2" width="5.2" height="7.5" rx="0.8" fill="${palette.accentYellow}" opacity="0.9"/>
      </g>
    `;
  }

  const torsoAccent =
    roleKey === 'yellowHat'
      ? `<rect x="-10.5" y="-33" width="21" height="3.5" rx="1.2" fill="${rolePalette.accent}"/>
         <rect x="-8.5" y="-25.5" width="17" height="3.2" rx="1.2" fill="${rolePalette.accent}"/>`
      : roleKey === 'grayCollar'
      ? `<rect x="-7.5" y="-34" width="9" height="6.5" rx="1.8" fill="${palette.bgBase}"/>
         <circle cx="-3" cy="-30.8" r="1.6" fill="${rolePalette.accent}"/>`
      : `<rect x="-8.5" y="-34" width="17" height="12" rx="2.8" fill="${rolePalette.secondary}"/>
         <circle cx="-4.5" cy="-32" r="1.5" fill="${rolePalette.accent}"/>
         <circle cx="4.5" cy="-32" r="1.5" fill="${rolePalette.accent}"/>`;

  svg.innerHTML = `
    <g class="w-root" transform="translate(0, 0)">
      <ellipse class="w-shadow" cx="0" cy="0" rx="14" ry="4" fill="rgba(6, 9, 17, 0.44)"/>

      <g class="w-body" transform="translate(0, 0)">
        <!-- Sol Kol -->
        <g class="w-arm-l" transform="translate(-11.5, -36) rotate(0)">
          <rect x="-3.2" y="0" width="6.4" height="15" rx="3.2" fill="${rolePalette.secondary}" stroke="${palette.outline}" stroke-width="1.8"/>
          <path d="M-2.6,14.5 C-4.2,19 2.8,19 2.8,14.5" fill="none" stroke="${palette.toyHead}" stroke-width="3.2" stroke-linecap="round"/>
        </g>

        <!-- Bacaklar -->
        <g class="w-leg-l" transform="translate(-5.5, -19) rotate(0)">
          <rect x="-4.2" y="0" width="8.4" height="18" rx="2.8" fill="${palette.bgElevated}" stroke="${palette.outline}" stroke-width="1.8"/>
          <rect x="-4.2" y="13.5" width="10" height="5.5" rx="2.2" fill="${palette.bgDeep}" stroke="${palette.outline}" stroke-width="1.6"/>
        </g>
        <g class="w-leg-r" transform="translate(5.5, -19) rotate(0)">
          <rect x="-4.2" y="0" width="8.4" height="18" rx="2.8" fill="${palette.industrialGrayDark}" stroke="${palette.outline}" stroke-width="1.8"/>
          <rect x="-4.2" y="13.5" width="10" height="5.5" rx="2.2" fill="${palette.bgDeep}" stroke="${palette.outline}" stroke-width="1.6"/>
        </g>

        <!-- Üst Gövde -->
        <g class="w-torso" transform="translate(0, 0)">
          <path d="M-11.5,-40 L11.5,-40 L13.2,-19 L-13.2,-19 Z" fill="${rolePalette.primary}" stroke="${palette.outline}" stroke-width="2" stroke-linejoin="round"/>
          ${torsoAccent}

          <!-- Boyun -->
          <rect x="-3.5" y="-44" width="7" height="4.5" fill="${palette.toyHeadShade}" stroke="${palette.outline}" stroke-width="1.4"/>

          <!-- Kare Tuğla Kafa -->
          <g class="w-head" transform="translate(0, -44) rotate(0)">
            <rect x="-10.5" y="-16" width="21" height="16" rx="4.2" fill="${palette.toyHead}" stroke="${palette.outline}" stroke-width="2"/>
            <!-- Gözler -->
            <g class="w-eyes" transform="translate(0, 0)">
              <ellipse class="w-eye-l" cx="-3.6" cy="-8.5" rx="1.9" ry="1.9" fill="${palette.outline}"/>
              <ellipse class="w-eye-r" cx="4.6" cy="-8.5" rx="1.9" ry="1.9" fill="${palette.outline}"/>
            </g>
            <!-- Sakin gülümseme -->
            <path d="M-3.5,-4.2 Q0.5,-1.5 4.5,-4.2" fill="none" stroke="${palette.outline}" stroke-width="1.7" stroke-linecap="round"/>
            ${headgear}
          </g>

          <!-- Sağ Kol + Görev Aleti -->
          <g class="w-arm-r" transform="translate(11.5, -36) rotate(0)">
            <rect x="-3.2" y="0" width="6.4" height="15" rx="3.2" fill="${rolePalette.primary}" stroke="${palette.outline}" stroke-width="1.8"/>
            <path d="M-2.6,14.5 C-4.2,19 2.8,19 2.8,14.5" fill="none" stroke="${palette.toyHead}" stroke-width="3.2" stroke-linecap="round"/>
            ${toolSvg}
          </g>
        </g>
      </g>
    </g>
  `;

  root.appendChild(svg);

  return {
    root,
    body: svg.querySelector('.w-body'),
    shadow: svg.querySelector('.w-shadow'),
    armL: svg.querySelector('.w-arm-l'),
    armR: svg.querySelector('.w-arm-r'),
    legL: svg.querySelector('.w-leg-l'),
    legR: svg.querySelector('.w-leg-r'),
    head: svg.querySelector('.w-head'),
    eyes: svg.querySelector('.w-eyes'),
    eyeL: svg.querySelector('.w-eye-l'),
    eyeR: svg.querySelector('.w-eye-r'),
    thumbsUp: svg.querySelector('.w-thumbsup'),
  };
}

export function createWorkersManager({
  rearWorkersLayer,
  fgWorkersLayer,
  config,
}) {
  const { palette, workers: cfg } = config;
  const workers = [];
  let idCounter = 1;

  function getStationSpecs(width) {
    if (width < 640) {
      // Mobil: 2 arka sabit istasyon + 2 ayrık ön koşucu şeridi
      return [
        { roleKey: 'blueCollar', task: 'placePart', layer: 'rear', ratio: 0.24, dir: 1 },
        { roleKey: 'blueCollar', task: 'inspectApprove', layer: 'rear', ratio: 0.76, dir: -1 },
        { roleKey: 'blueCollar', task: 'runLane', layer: 'fg', laneMin: 0.09, laneMax: 0.42, dir: 1, startPhase: 0.1 },
        { roleKey: 'yellowHat', task: 'runLane', layer: 'fg', laneMin: 0.58, laneMax: 0.91, dir: -1, startPhase: 0.6 },
      ];
    }

    if (width < 1024) {
      // Tablet: 3 arka sabit istasyon + 2 ayrık ön koşucu şeridi
      return [
        { roleKey: 'blueCollar', task: 'placePart', layer: 'rear', ratio: 0.18, dir: 1 },
        { roleKey: 'grayCollar', task: 'tightenBolt', layer: 'rear', ratio: 0.5, dir: 1 },
        { roleKey: 'blueCollar', task: 'inspectApprove', layer: 'rear', ratio: 0.82, dir: -1 },
        { roleKey: 'blueCollar', task: 'runLane', layer: 'fg', laneMin: 0.09, laneMax: 0.42, dir: 1, startPhase: 0.15 },
        { roleKey: 'yellowHat', task: 'runLane', layer: 'fg', laneMin: 0.58, laneMax: 0.91, dir: -1, startPhase: 0.65 },
      ];
    }

    // Masaüstü: 4 arka istasyon + 3 tamamen ayrık ön koşucu şeridi (tampon boşluk >= %10)
    return [
      { roleKey: 'blueCollar', task: 'placePart', layer: 'rear', ratio: 0.14, dir: 1 },
      { roleKey: 'grayCollar', task: 'tightenBolt', layer: 'rear', ratio: 0.38, dir: 1 },
      { roleKey: 'yellowHat', task: 'oilGear', layer: 'rear', ratio: 0.62, dir: 1 },
      { roleKey: 'blueCollar', task: 'inspectApprove', layer: 'rear', ratio: 0.86, dir: -1 },
      { roleKey: 'blueCollar', task: 'runLane', layer: 'fg', laneMin: 0.07, laneMax: 0.29, dir: 1, startPhase: 0.1 },
      { roleKey: 'grayCollar', task: 'runLane', layer: 'fg', laneMin: 0.39, laneMax: 0.61, dir: -1, startPhase: 0.55 },
      { roleKey: 'yellowHat', task: 'runLane', layer: 'fg', laneMin: 0.71, laneMax: 0.93, dir: 1, startPhase: 0.3 },
    ];
  }

  function rebuild(layout) {
    clear();
    const limit =
      layout.width < 640
        ? cfg.counts.mobile
        : layout.width < 1024
        ? cfg.counts.tablet
        : cfg.counts.desktop;

    const specs = getStationSpecs(layout.width).slice(0, limit);
    const span = layout.beltRight - layout.beltLeft - 40 * layout.scale;
    const baseLeft = layout.beltLeft + 20 * layout.scale;

    specs.forEach((spec, idx) => {
      const dom = buildWorkerDom(spec, palette);
      const container = spec.layer === 'fg' ? fgWorkersLayer : rearWorkersLayer;
      container.appendChild(dom.root);

      const isFg = spec.layer === 'fg';
      const minX = isFg ? baseLeft + span * spec.laneMin : baseLeft + span * spec.ratio;
      const maxX = isFg ? baseLeft + span * spec.laneMax : minX;
      const startRatio = spec.startPhase !== undefined ? spec.startPhase : 0.5;
      const targetX = isFg ? minX + (maxX - minX) * startRatio : minX;
      const entrySide = targetX < layout.width * 0.5 ? -56 : 56;

      workers.push({
        id: idCounter++,
        ...spec,
        dom,
        x: targetX,
        targetX,
        entryOffset: entrySide,
        y: isFg ? layout.fgFloorY : layout.rearFloorY,
        dir: spec.dir || 1,
        phase: idx * 0.95,
        blinkTimer: 2.2 + Math.random() * 3.5,
        blinkProgress: 0,
        waveTimer: 0,
        headAngle: 0,
        eyeDx: 0,
        eyeDy: 0,
      });
    });
  }

  function clear() {
    for (const w of workers) {
      w.dom.root.remove();
    }
    workers.length = 0;
  }

  function findNearestWorker(x, y, maxRadius) {
    let best = null;
    let bestDist = maxRadius;
    for (const w of workers) {
      const d = Math.hypot(w.x - x, w.y - 36 - y);
      if (d < bestDist) {
        bestDist = d;
        best = w;
      }
    }
    return best;
  }

  function isPointerNearWorker(x, y) {
    return Boolean(findNearestWorker(x, y, 56));
  }

  function handleClick(x, y) {
    const target = findNearestWorker(x, y, cfg.clickRadius);
    if (!target) return false;
    target.waveTimer = 1.25;
    return true;
  }

  function update(dt, layout, pointer, { speedMult = 1, workerEntry = 1 } = {}) {
    const step = dt * speedMult;
    const span = layout.beltRight - layout.beltLeft - 40 * layout.scale;
    const baseLeft = layout.beltLeft + 20 * layout.scale;
    const entryEase = easeOutCubic(Math.min(1, Math.max(0, workerEntry)));

    const lookedWorker = pointer.active
      ? findNearestWorker(pointer.x, pointer.y, cfg.mouseLookRadius)
      : null;

    for (const w of workers) {
      w.y = w.layer === 'fg' ? layout.fgFloorY : layout.rearFloorY;
      w.phase += step * 1.55;

      // Doğal göz kırpma
      w.blinkTimer -= dt;
      if (w.blinkTimer <= 0) {
        w.blinkProgress += dt * 7.5;
        if (w.blinkProgress >= Math.PI) {
          w.blinkProgress = 0;
          w.blinkTimer = 3.2 + Math.random() * 3.8;
        }
      }
      const eyeScaleY = w.blinkProgress > 0 ? Math.max(0.15, 1 - Math.sin(w.blinkProgress) * 0.85) : 1;

      let armLAngle = 0;
      let armRAngle = 0;
      let legLAngle = 0;
      let legRAngle = 0;
      let baseHeadTilt = 0;
      let bodyTilt = 0;
      let runBounce = 0;
      let showThumbsUp = false;

      if (w.layer === 'rear') {
        w.targetX = baseLeft + span * w.ratio;
        w.x = w.targetX + w.entryOffset * (1 - entryEase);

        if (w.task === 'placePart') {
          const cyc = easeInOutSine(0.5 + 0.5 * Math.sin(w.phase * 1.2));
          armLAngle = -20 - cyc * 32;
          armRAngle = -24 - cyc * 34;
          baseHeadTilt = 4 * cyc;
        } else if (w.task === 'tightenBolt') {
          const cyc = easeInOutSine(0.5 + 0.5 * Math.sin(w.phase * 1.8));
          armLAngle = -12;
          armRAngle = -42 - cyc * 28;
          baseHeadTilt = 5;
        } else if (w.task === 'oilGear') {
          const cyc = easeInOutSine(0.5 + 0.5 * Math.sin(w.phase * 1.1));
          armLAngle = 10;
          armRAngle = -32 - cyc * 34;
          baseHeadTilt = 4 * cyc;
        } else if (w.task === 'inspectApprove') {
          const cyc = Math.sin(w.phase * 1.1);
          showThumbsUp = cyc > 0.15;
          armLAngle = 10;
          armRAngle = showThumbsUp ? -112 : -28;
          baseHeadTilt = cyc * 4;
        }
      } else {
        // Ön şeritte birbirinden tamamen ayrık bölgelerde koşan işçiler
        const minX = baseLeft + span * w.laneMin;
        const maxX = baseLeft + span * w.laneMax;

        w.targetX += w.dir * cfg.runSpeed * step;
        if (w.targetX >= maxX) {
          w.targetX = maxX;
          w.dir = -1;
        } else if (w.targetX <= minX) {
          w.targetX = minX;
          w.dir = 1;
        }
        w.targetX = Math.max(minX, Math.min(maxX, w.targetX));
        w.x = w.targetX + w.entryOffset * (1 - entryEase);

        // Akıcı koşma adımı: bacak sallanması ±36°, ters kol ±40°, hafif öne eğim & ritmik sekme
        const runCycle = w.phase * 4.6;
        const swing = Math.sin(runCycle);
        legLAngle = swing * 36;
        legRAngle = -swing * 36;
        armLAngle = -swing * 40;
        armRAngle = swing * 40;
        bodyTilt = 7;
        runBounce = -Math.abs(Math.cos(runCycle)) * 3;
      }

      // Tıklamada kısa el sallama
      if (w.waveTimer > 0) {
        w.waveTimer -= dt;
        armLAngle = -132 + Math.sin(w.waveTimer * 10) * 16;
      }

      // En yakın işçi başını ve gözlerini yumuşakça fareye çevirir
      let targetHead = baseHeadTilt;
      let targetEyeDx = 0;
      let targetEyeDy = 0;

      if (w === lookedWorker && pointer.active) {
        const dx = pointer.x - w.x;
        const dy = pointer.y - (w.y - 52 * layout.scale);
        const d = Math.max(1, Math.hypot(dx, dy));
        targetHead = Math.max(-14, Math.min(14, (dx / d) * 13 * w.dir));
        targetEyeDx = (dx / d) * 1.6 * w.dir;
        targetEyeDy = (dy / d) * 1.1;
      }

      w.headAngle += (targetHead - w.headAngle) * 0.1;
      w.eyeDx += (targetEyeDx - w.eyeDx) * 0.14;
      w.eyeDy += (targetEyeDy - w.eyeDy) * 0.14;

      const s = layout.scale * (w.layer === 'fg' ? 1.04 : 0.94);
      w.dom.root.style.opacity = entryEase.toFixed(2);
      w.dom.root.style.transform = `translate3d(${w.x.toFixed(1)}px, ${w.y.toFixed(1)}px, 0) scale(${(w.dir * s).toFixed(3)}, ${s.toFixed(3)})`;

      w.dom.body.setAttribute('transform', `translate(0, ${runBounce.toFixed(1)}) rotate(${bodyTilt.toFixed(1)})`);
      w.dom.shadow.setAttribute('transform', `scale(${(1 + runBounce * 0.04).toFixed(2)}, 1)`);
      w.dom.armL.setAttribute('transform', `translate(-11.5, -36) rotate(${armLAngle.toFixed(1)})`);
      w.dom.armR.setAttribute('transform', `translate(11.5, -36) rotate(${armRAngle.toFixed(1)})`);
      w.dom.legL.setAttribute('transform', `translate(-5.5, -19) rotate(${legLAngle.toFixed(1)})`);
      w.dom.legR.setAttribute('transform', `translate(5.5, -19) rotate(${legRAngle.toFixed(1)})`);
      w.dom.head.setAttribute('transform', `translate(0, -44) rotate(${w.headAngle.toFixed(1)})`);
      w.dom.eyes.setAttribute('transform', `translate(${w.eyeDx.toFixed(2)}, ${w.eyeDy.toFixed(2)})`);
      w.dom.eyeL.setAttribute('ry', (1.9 * eyeScaleY).toFixed(2));
      w.dom.eyeR.setAttribute('ry', (1.9 * eyeScaleY).toFixed(2));

      if (w.dom.thumbsUp) {
        w.dom.thumbsUp.style.opacity = showThumbsUp ? '1' : '0';
      }
    }
  }

  return {
    rebuild,
    clear,
    update,
    handleClick,
    isPointerNearWorker,
  };
}
