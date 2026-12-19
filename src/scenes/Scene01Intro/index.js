/**
 * Scene01Intro — Minyatür Otomotiv Fabrikası Dioraması (Hero / Intro Sahnesi)
 * ---------------------------------------------------------------------------
 * Bağımsız sahne modülü: mount(), unmount(), pause(), resume(), onNext() ve
 * goToScene(id) arayüzü ile 4 sahneli Opsia akışına bağlıdır.
 */

import { CONFIG } from '../../config.js';
import { CONTENT } from '../../content.js';
import { createFactoryBg } from './factoryBg.js';
import { createConveyor } from './conveyor.js';
import { createPartsManager } from './parts.js';
import { createWorkersManager } from './workers.js';
import { createEffects, applyFilmGrain } from './effects.js';

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function easeOutQuad(t) {
  return 1 - (1 - t) * (1 - t);
}

export class Scene01Intro {
  constructor({
    container,
    onNext = null,
    goToScene = null,
    config = CONFIG,
    content = CONTENT,
  }) {
    this.container = container;
    this.onNext = onNext;
    this.goToScene = goToScene;
    this.config = config;
    this.content = content;

    this.root = null;
    this.rafId = null;
    this.isRunning = false;
    this.isActive = true;
    this.lastTime = 0;
    this.introElapsed = 0;
    this.titleSettledCount = 0;
    this.sloganShown = false;

    this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = this.reducedMotionQuery.matches;

    this.pointer = { x: 0, y: 0, nx: 0, ny: 0, active: false };
    this.parallaxCurrent = { nx: 0, ny: 0 };

    this._onResize = this._handleResize.bind(this);
    this._onPointerMove = this._handlePointerMove.bind(this);
    this._onPointerLeave = this._handlePointerLeave.bind(this);
    this._onSceneClick = this._handleSceneClick.bind(this);
    this._onReducedMotionChange = this._handleReducedMotionChange.bind(this);
    this._onVisibilityChange = this._handleVisibilityChange.bind(this);
    this._tick = this._loop.bind(this);
  }

  mount() {
    const { brandName, intro, sceneMeta } = this.content;
    const { effects: fxCfg } = this.config;

    this.root = document.createElement('section');
    this.root.className = 'scene-panel scene-intro';
    this.root.dataset.sceneId = 'intro';
    if (fxCfg.enableTiltShift) {
      this.root.classList.add('tilt-shift-enabled');
    }
    this.root.setAttribute('aria-label', `${brandName} — Minyatür Fabrika Dioraması`);

    // Başlık harflerini tek tek span'e ayır (banttan kayarak yerleşme animasyonu için)
    const charSpans = Array.from(brandName)
      .map((ch) => `<span class="title-char">${ch === ' ' ? '&nbsp;' : ch}</span>`)
      .join('');

    const primaryTargetHash = sceneMeta[intro.primaryCta.target]?.hash || '#/urunumuz';
    const secondaryLinksHtml = intro.secondaryLinks
      .map((link) => {
        const hash = sceneMeta[link.target]?.hash || '#/';
        return `<a href="${hash}" class="intro-cta-link" data-target-scene="${link.target}">${link.label}</a>`;
      })
      .join('<span class="intro-cta-sep" aria-hidden="true">·</span>');

    this.root.innerHTML = `
      <div class="scene-grid-bg" aria-hidden="true"></div>

      <div class="spotlight-cones" aria-hidden="true">
        <div class="spotlight-cone spotlight-cone--left"></div>
        <div class="spotlight-cone spotlight-cone--center"></div>
        <div class="spotlight-cone spotlight-cone--right"></div>
      </div>

      <div class="parallax-layer layer-bg" aria-hidden="true"></div>
      <div class="parallax-layer layer-mid" aria-hidden="true"></div>
      <div class="parallax-layer layer-rear-workers" aria-hidden="true"></div>
      <div class="parallax-layer layer-belt" aria-hidden="true"></div>
      <div class="parallax-layer layer-fg-workers" aria-hidden="true"></div>

      <canvas class="layer-fx" aria-hidden="true"></canvas>
      <div class="tilt-shift-frame" aria-hidden="true"></div>
      <div class="scene-vignette" aria-hidden="true"></div>
      <div class="film-grain" aria-hidden="true"></div>
      <div class="intro-dimmer" aria-hidden="true"></div>

      <header class="hero-header">
        <h1 class="hero-title" aria-label="${brandName}">${charSpans}</h1>
        <p class="hero-slogan">${intro.slogan}</p>
      </header>

      <div class="intro-actions" role="group" aria-label="Hızlı geçişler">
        <button
          type="button"
          class="intro-cta-primary"
          data-target-scene="${intro.primaryCta.target}"
          data-target-hash="${primaryTargetHash}"
        >
          <span>${intro.primaryCta.label}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12H19M13 6L19 12L13 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div class="intro-secondary-links">
          ${secondaryLinksHtml}
        </div>
      </div>
    `;

    this.container.appendChild(this.root);

    this.layers = {
      bg: this.root.querySelector('.layer-bg'),
      mid: this.root.querySelector('.layer-mid'),
      rearWorkers: this.root.querySelector('.layer-rear-workers'),
      belt: this.root.querySelector('.layer-belt'),
      fgWorkers: this.root.querySelector('.layer-fg-workers'),
      spotlights: this.root.querySelector('.spotlight-cones'),
    };

    this.spotLeft = this.root.querySelector('.spotlight-cone--left');
    this.spotCenter = this.root.querySelector('.spotlight-cone--center');
    this.spotRight = this.root.querySelector('.spotlight-cone--right');
    this.dimmerEl = this.root.querySelector('.intro-dimmer');
    this.titleChars = Array.from(this.root.querySelectorAll('.title-char'));
    this.sloganEl = this.root.querySelector('.hero-slogan');
    this.actionsEl = this.root.querySelector('.intro-actions');
    this.primaryCtaBtn = this.root.querySelector('.intro-cta-primary');
    this.secondaryLinkEls = Array.from(this.root.querySelectorAll('.intro-cta-link'));

    const grainEl = this.root.querySelector('.film-grain');
    applyFilmGrain(grainEl, this.config);

    // Alt modülleri başlat (animasyon ve düzen dokunulmadan korunur)
    this.effects = createEffects({
      canvas: this.root.querySelector('.layer-fx'),
      config: this.config,
    });
    this.factoryBg = createFactoryBg({
      bgLayer: this.layers.bg,
      midLayer: this.layers.mid,
      palette: this.config.palette,
    });
    this.conveyor = createConveyor({
      beltLayer: this.layers.belt,
      config: this.config,
    });
    this.partsManager = createPartsManager({
      container: this.layers.belt,
      config: this.config,
    });
    this.workersManager = createWorkersManager({
      rearWorkersLayer: this.layers.rearWorkers,
      fgWorkersLayer: this.layers.fgWorkers,
      config: this.config,
    });

    this._handleResize();
    this._bindEvents();

    // Sayfa açılır açılmaz Opsia yazısı, slogan, butonlar ve sahne hemen görünür olsun
    this.introElapsed = this.config.intro.duration + 1;
    this._applyIntroProgress(this.introElapsed);

    if (this.isActive) {
      this.resume();
    }
  }

  _bindEvents() {
    window.addEventListener('resize', this._onResize);
    this.root.addEventListener('pointermove', this._onPointerMove);
    this.root.addEventListener('pointerleave', this._onPointerLeave);
    this.root.addEventListener('click', this._onSceneClick);
    this.reducedMotionQuery.addEventListener('change', this._onReducedMotionChange);
    document.addEventListener('visibilitychange', this._onVisibilityChange);

    this.primaryCtaBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const target = this.primaryCtaBtn.dataset.targetScene;
      if (typeof this.goToScene === 'function') {
        this.goToScene(target, { source: 'intro-primary-cta' });
      } else if (typeof this.onNext === 'function') {
        this.onNext({ source: 'intro-primary-cta' });
      }
    });

    this.secondaryLinkEls.forEach((linkEl) => {
      linkEl.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const target = linkEl.dataset.targetScene;
        if (typeof this.goToScene === 'function') {
          this.goToScene(target, { source: 'intro-secondary-link' });
        }
      });
    });
  }

  isPointerNearInteractive(x, y) {
    if (!this.workersManager) return false;
    return this.workersManager.isPointerNearWorker(x, y);
  }

  setActive(active) {
    this.isActive = active;
    if (active) {
      this.resume();
    } else {
      this.pause();
    }
  }

  _handleResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;

    this.conveyor.render(w, h);
    const layout = this.conveyor.getLayout();

    this.factoryBg.render(w, h, layout);
    this.partsManager.rebuild(layout);
    this.workersManager.rebuild(layout);
    this.effects.resize(w, h);
    this._applyIntroProgress(this.introElapsed);
  }

  _handlePointerMove(e) {
    if (e.pointerType === 'touch') return;
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    this.pointer.x = e.clientX;
    this.pointer.y = e.clientY;
    this.pointer.nx = (e.clientX / w - 0.5) * 2;
    this.pointer.ny = (e.clientY / h - 0.5) * 2;
    this.pointer.active = true;
  }

  _handlePointerLeave() {
    this.pointer.active = false;
    this.pointer.nx = 0;
    this.pointer.ny = 0;
  }

  _handleSceneClick(e) {
    if (e.target && e.target.closest('button, a')) return;
    this.workersManager.handleClick(e.clientX, e.clientY);
  }

  _handleReducedMotionChange(e) {
    this.reducedMotion = e.matches;
    if (this.reducedMotion && this.config.reducedMotion.skipIntro) {
      this.introElapsed = this.config.intro.duration + 1;
      this._applyIntroProgress(this.introElapsed);
    }
  }

  _handleVisibilityChange() {
    if (document.hidden || !this.isActive) {
      this.pause();
    } else {
      this.resume();
    }
  }

  _applyIntroProgress(t) {
    if (this.dimmerEl && t > 0.08) {
      this.dimmerEl.classList.add('is-lit');
    }

    // 1. Soldan sağa sırayla açılan ışıklar (0.15s -> 1.15s)
    const pLeft = clamp01((t - 0.12) / 0.45);
    const pCenter = clamp01((t - 0.36) / 0.48);
    const pRight = clamp01((t - 0.62) / 0.48);

    this.spotLeft.style.opacity = pLeft.toFixed(2);
    this.spotCenter.style.opacity = pCenter.toFixed(2);
    this.spotRight.style.opacity = pRight.toFixed(2);
    this.factoryBg.setLightProgress(pLeft, pCenter, pRight);

    // 2. Harf harf kayarak oturan başlık (1.60s -> 2.65s)
    const totalChars = this.titleChars.length;
    const titleStart = 1.6;
    const charStep = totalChars > 1 ? 0.95 / totalChars : 0.1;

    while (this.titleSettledCount < totalChars) {
      const triggerAt = titleStart + this.titleSettledCount * charStep;
      if (t >= triggerAt) {
        this.titleChars[this.titleSettledCount].classList.add('is-settled');
        this.titleSettledCount++;
      } else {
        break;
      }
    }

    // 3. Slogan ve butonlar (2.55s+)
    if (!this.sloganShown && t >= 2.55) {
      this.sloganShown = true;
      this.sloganEl.classList.add('is-visible');
      this.actionsEl.classList.add('is-visible');
    }

    const beltRamp = easeOutQuad(clamp01((t - 0.5) / 1.1));
    const workerEntry = clamp01((t - 0.8) / 1.05);
    return { beltRamp, workerEntry };
  }

  _applyParallax() {
    const { parallax, reducedMotion } = this.config;
    const allow = parallax.enabled && !(this.reducedMotion && reducedMotion.disableParallax);

    const targetX = allow ? this.pointer.nx : 0;
    const targetY = allow ? this.pointer.ny : 0;

    this.parallaxCurrent.nx += (targetX - this.parallaxCurrent.nx) * parallax.damping;
    this.parallaxCurrent.ny += (targetY - this.parallaxCurrent.ny) * parallax.damping;

    const px = this.parallaxCurrent.nx;
    const py = this.parallaxCurrent.ny;
    const L = parallax.layers;

    this.layers.bg.style.transform = `translate3d(${(-px * L.bg).toFixed(2)}px, ${(-py * L.bg * 0.5).toFixed(2)}px, 0)`;
    this.layers.spotlights.style.transform = `translate3d(${(-px * L.bg * 0.6).toFixed(2)}px, 0, 0)`;
    this.layers.mid.style.transform = `translate3d(${(-px * L.mid).toFixed(2)}px, ${(-py * L.mid * 0.5).toFixed(2)}px, 0)`;
    this.layers.rearWorkers.style.transform = `translate3d(${(-px * L.belt).toFixed(2)}px, ${(-py * L.belt * 0.4).toFixed(2)}px, 0)`;
    this.layers.belt.style.transform = `translate3d(${(-px * L.belt).toFixed(2)}px, ${(-py * L.belt * 0.4).toFixed(2)}px, 0)`;
    this.layers.fgWorkers.style.transform = `translate3d(${(-px * L.fg).toFixed(2)}px, ${(-py * L.fg * 0.45).toFixed(2)}px, 0)`;
  }

  _loop(now) {
    if (!this.isRunning) return;

    const rawDt = (now - this.lastTime) / 1000;
    this.lastTime = now;
    const dt = Math.min(0.05, Math.max(0.001, rawDt));

    this.introElapsed += dt;
    const { beltRamp, workerEntry } = this._applyIntroProgress(this.introElapsed);

    const motionMult = this.reducedMotion ? this.config.reducedMotion.speedFactor : 1;
    const beltMult = motionMult * beltRamp;
    const layout = this.conveyor.getLayout();

    this.factoryBg.update(dt, beltMult);
    this.conveyor.update(dt, beltMult);
    this.partsManager.update(dt, layout, beltMult);
    this.workersManager.update(dt, layout, this.pointer, {
      speedMult: motionMult,
      workerEntry,
    });
    this.effects.update(dt, this.factoryBg.getSteamVents(), {
      speedMult: motionMult,
      disableParticles: this.reducedMotion && this.config.reducedMotion.disableParticles,
    });
    this._applyParallax();

    this.rafId = requestAnimationFrame(this._tick);
  }

  pause() {
    this.isRunning = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  resume() {
    if (this.isRunning || !this.isActive) return;
    this.isRunning = true;
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this._tick);
  }

  unmount() {
    this.pause();
    window.removeEventListener('resize', this._onResize);
    this.reducedMotionQuery.removeEventListener('change', this._onReducedMotionChange);
    document.removeEventListener('visibilitychange', this._onVisibilityChange);

    if (this.root) {
      this.root.removeEventListener('pointermove', this._onPointerMove);
      this.root.removeEventListener('pointerleave', this._onPointerLeave);
      this.root.removeEventListener('click', this._onSceneClick);
      this.root.remove();
      this.root = null;
    }
  }
}
