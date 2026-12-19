/**
 * Atmosfer Efektleri (Toz Parçacıkları, Seyrek Buhar ve İnce Film Greni)
 * ---------------------------------------------------------------------------
 * Sıcak stüdyo ışığı altında süzülen çok az sayıda toz zerreciği ve
 * borulardan nadiren çıkan yumuşak buhar. Tek bir hafif canvas üzerinde çalışır.
 */

export function applyFilmGrain(grainEl, config) {
  const { effects } = config;
  if (!effects.enableGrain) {
    grainEl.style.display = 'none';
    return;
  }
  grainEl.style.display = '';

  const tile = document.createElement('canvas');
  tile.width = 128;
  tile.height = 128;
  const gctx = tile.getContext('2d');
  const img = gctx.createImageData(128, 128);
  const data = img.data;

  for (let i = 0; i < data.length; i += 4) {
    const v = 120 + Math.floor(Math.random() * 120);
    data[i] = v;
    data[i + 1] = v - 2;
    data[i + 2] = v - 6;
    data[i + 3] = 255;
  }
  gctx.putImageData(img, 0, 0);
  grainEl.style.backgroundImage = `url(${tile.toDataURL('image/png')})`;
}

export function createEffects({ canvas, config }) {
  const ctx = canvas.getContext('2d');
  const { effects: cfg, palette } = config;

  let width = 1280;
  let height = 720;
  let dpr = 1;
  let dustMotes = [];
  const steams = [];
  let steamTimer = 2.8;
  let ventIndex = 0;

  function seedDust(w, h) {
    const isMobile = w < 640;
    const targetCount = isMobile ? cfg.dustCount.mobile : cfg.dustCount.desktop;
    dustMotes = [];
    for (let i = 0; i < targetCount; i++) {
      dustMotes.push({
        x: w * (0.14 + Math.random() * 0.72),
        y: h * (0.14 + Math.random() * 0.7),
        r: 0.9 + Math.random() * 1.4,
        vx: (Math.random() - 0.5) * 6,
        vy: -(2.5 + Math.random() * 5),
        phase: Math.random() * Math.PI * 2,
        alpha: 0.14 + Math.random() * 0.24,
      });
    }
  }

  function resize(w, h) {
    width = w;
    height = h;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedDust(w, h);
  }

  function spawnSteam(x, y) {
    for (let i = 0; i < 4; i++) {
      steams.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 4,
        vx: (Math.random() - 0.5) * 10,
        vy: -(16 + Math.random() * 14),
        radius: 4.5 + Math.random() * 4.5,
        grow: 10 + Math.random() * 8,
        life: 0,
        maxLife: 1.6 + Math.random() * 0.8,
        alpha: 0.16 + Math.random() * 0.08,
      });
    }
  }

  function update(dt, vents = [], { speedMult = 1, disableParticles = false } = {}) {
    ctx.clearRect(0, 0, width, height);
    if (disableParticles) return;

    const step = dt * Math.max(0.2, speedMult);

    // 1. Çok seyrek, sakin buhar efekti
    if (vents.length > 0) {
      steamTimer -= step;
      if (steamTimer <= 0) {
        steamTimer = cfg.steamInterval;
        const vent = vents[ventIndex % vents.length];
        ventIndex++;
        spawnSteam(vent.x, vent.y);
      }
    }

    for (let i = steams.length - 1; i >= 0; i--) {
      const s = steams[i];
      s.life += step;
      if (s.life >= s.maxLife) {
        steams.splice(i, 1);
        continue;
      }
      const p = s.life / s.maxLife;
      s.x += s.vx * step;
      s.y += s.vy * step;
      s.radius += s.grow * step;
      const alpha = s.alpha * Math.sin(p * Math.PI);

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(246, 241, 231, ${alpha.toFixed(3)})`;
      ctx.fill();
    }

    // 2. Sıcak ışık altında süzülen minik toz parçacıkları
    for (const d of dustMotes) {
      d.phase += step * 0.9;
      d.x += (d.vx + Math.sin(d.phase) * 3) * step;
      d.y += d.vy * step;

      if (d.y < height * 0.1) {
        d.y = height * 0.85;
        d.x = width * (0.15 + Math.random() * 0.7);
      }
      if (d.x < width * 0.08) d.x = width * 0.9;
      if (d.x > width * 0.92) d.x = width * 0.1;

      const twinkle = 0.65 + 0.35 * Math.sin(d.phase * 1.4);
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = palette.creamText;
      ctx.globalAlpha = d.alpha * twinkle;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  return { resize, update };
}
