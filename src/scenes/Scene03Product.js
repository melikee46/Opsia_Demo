/**
 * Scene03Product — Ürünümüz Sahnesi (Sadeleştirilmiş Vitrin)
 * ---------------------------------------------------------------------------
 * Sol tarafta kısa, öz ürün özeti + 3 risk + 3 adımlı akış + 2 kısa oyun.
 * Sağ tarafta 390x800 oranlı telefon çerçevesi (canlı iframe YOK; döngüde
 * ekran görüntüleri veya yer tutucu prototip ekranları).
 * "Ürünü deneyimleyin" (Demo + QR) ayrı Scene04Demo sahnesine taşındı.
 */

import { CONFIG } from '../config.js';
import { CONTENT } from '../content.js';
import { escapeHtml, sanitizeExternalUrl } from '../utils/security.js';

function getStepIcon(kind) {
  if (kind === 'eye') {
    return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z" stroke="currentColor" stroke-width="2"/>
      <circle cx="12" cy="12" r="2.8" fill="currentColor"/>
    </svg>`;
  }
  if (kind === 'tap') {
    return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 11V6a3 3 0 0 1 6 0v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M6 13h12l-1.2 7H7.2L6 13z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    </svg>`;
  }
  return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

function buildFallbackPhoneScreens(brandName) {
  const safeBrand = escapeHtml(brandName);
  return [
    `
      <div class="proto-screen">
        <div class="proto-top">
          <span class="proto-brand">${safeBrand}</span>
          <span class="proto-pill">Senaryo 1/4</span>
        </div>
        <div class="proto-visual">
          <div class="proto-cell-box">
            <span class="proto-alert-dot"></span>
            <span class="proto-cell-label">Punta Kaynak Hücresi</span>
          </div>
        </div>
        <div class="proto-card">
          <h4>Hücre durdu</h4>
          <p>Alarm panelinde uyarı görünüyor. İlk adımın ne olmalı?</p>
        </div>
        <div class="proto-options">
          <div class="proto-opt is-active">Alarmı oku</div>
          <div class="proto-opt">Hemen içeri gir</div>
        </div>
      </div>
    `,
    `
      <div class="proto-screen">
        <div class="proto-top">
          <span class="proto-brand">${safeBrand}</span>
          <span class="proto-pill">Haftalık Kontrol</span>
        </div>
        <div class="proto-card proto-card-tall">
          <h4>Kontrol Listesi</h4>
          <ul class="proto-list">
            <li><span class="proto-check">✓</span> İstasyonu kontrol et</li>
            <li><span class="proto-check">✓</span> KKD'yi tak</li>
            <li><span class="proto-dot"></span> Elektrot başlığına bak</li>
            <li><span class="proto-dot"></span> İlk kaynağı gözle kontrol et</li>
          </ul>
        </div>
        <div class="proto-progress">
          <div class="proto-progress-bar" style="width: 50%"></div>
        </div>
      </div>
    `,
    `
      <div class="proto-screen">
        <div class="proto-top">
          <span class="proto-brand">${safeBrand}</span>
          <span class="proto-pill">Güvenli Adım</span>
        </div>
        <div class="proto-visual proto-visual-yellow">
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="6" y="10" width="12" height="10" rx="2.5" stroke="#c75450" stroke-width="2"/>
            <path d="M8.5 10V7a3.5 3.5 0 0 1 7 0v3" stroke="#c75450" stroke-width="2" stroke-linecap="round"/>
            <circle cx="12" cy="15" r="1.5" fill="#c75450"/>
          </svg>
        </div>
        <div class="proto-card">
          <h4>Kişisel kilit adımı</h4>
          <p>Enerjiyi izole edip kilidini takmadan bir sonraki adıma geçilmez.</p>
        </div>
      </div>
    `,
    `
      <div class="proto-screen">
        <div class="proto-top">
          <span class="proto-brand">${safeBrand}</span>
          <span class="proto-pill">Vardiya Özeti</span>
        </div>
        <div class="proto-card">
          <h4>Usta anlatımı</h4>
          <p>Doğru karar ekranda pekişir, kritik adımlar özet görünümüne yansır.</p>
        </div>
        <div class="proto-bars">
          <div class="proto-bar-row"><span>Alarm okuma</span><div class="proto-track"><i style="width:82%"></i></div></div>
          <div class="proto-bar-row"><span>Lider çağırma</span><div class="proto-track"><i style="width:74%"></i></div></div>
          <div class="proto-bar-row"><span>Kilitleme</span><div class="proto-track"><i style="width:68%"></i></div></div>
        </div>
      </div>
    `,
  ];
}

export class Scene03Product {
  constructor({ container, config = CONFIG, content = CONTENT, onNext = null, goToScene = null }) {
    this.container = container;
    this.config = config;
    this.content = content;
    this.onNext = onNext;
    this.goToScene = goToScene;

    this.root = null;
    this.isActive = false;
    this.slideIndex = 0;
    this.slideTimer = null;
    this.slides = [];
    this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  }

  mount() {
    const { brandName, product } = this.content;
    const demoUrl = sanitizeExternalUrl(product.demoUrl);
    const qrDemoUrl = sanitizeExternalUrl(product.demoUrl, { httpsOnly: true });
    const hasDemo = Boolean(demoUrl);
    const hasQrDemo = Boolean(qrDemoUrl);
    const customQrImg =
      typeof product.demoQrImage === 'string' && product.demoQrImage.startsWith('/')
        ? product.demoQrImage
        : '';

    this.root = document.createElement('section');
    this.root.className = 'scene-panel scene-product';
    this.root.dataset.sceneId = 'product';
    this.root.setAttribute('aria-label', `${product.eyebrow} — ${brandName}`);

    const risksHtml = product.risks
      .map(
        (risk) => `
          <article class="product-mini-card">
            <h4 class="product-card-title">${escapeHtml(risk.title)}</h4>
            <p class="product-card-text">${escapeHtml(risk.text)}</p>
          </article>
        `
      )
      .join('');

    const stepsHtml = product.steps
      .map(
        (step) => `
          <li class="product-step-chip">
            <span class="product-step-num">${escapeHtml(step.number)}</span>
            <span class="product-step-icon">${getStepIcon(step.icon)}</span>
            <strong>${escapeHtml(step.title)}</strong>
          </li>
        `
      )
      .join('');

    const gamesHtml = product.games
      .map(
        (game) => `
          <article class="product-game-card">
            <div class="product-game-head">
              <h4>${escapeHtml(game.title)}</h4>
              <span class="product-game-meta">${escapeHtml(game.meta)}</span>
            </div>
            <p>${escapeHtml(game.text)}</p>
          </article>
        `
      )
      .join('');

    this.root.innerHTML = `
      <div class="scene-scroll-body">
        <div class="scene-inner product-layout">
          <div class="product-copy">
            <span class="scene-eyebrow">${escapeHtml(product.eyebrow)}</span>
            <h2 class="scene-heading">${escapeHtml(brandName)}</h2>
            <p class="product-subtitle">${escapeHtml(product.subtitle)}</p>
            <p class="product-desc">${escapeHtml(product.description)}</p>

            <div class="product-block">
              <h3 class="section-subhead">${escapeHtml(product.risksTitle)}</h3>
              <div class="product-risks-grid">${risksHtml}</div>
            </div>

            <div class="product-block">
              <h3 class="section-subhead">${escapeHtml(product.howItWorksTitle)}</h3>
              <ol class="product-steps-inline">${stepsHtml}</ol>
            </div>

            <div class="product-block">
              <h3 class="section-subhead">${escapeHtml(product.gamesTitle)}</h3>
              <div class="product-games-grid">${gamesHtml}</div>
            </div>

            <div class="product-demo-link-row">
              ${
                hasDemo
                  ? `<a href="${escapeHtml(demoUrl)}" target="_blank" rel="noopener noreferrer" class="demo-btn">${escapeHtml(product.demoSection.buttonActiveLabel)}</a>`
                  : ''
              }
              <button type="button" class="product-go-demo-btn">
                <span>${hasDemo ? 'QR ile Telefonda Aç' : escapeHtml(product.demoSection.title)}</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12H19M13 6L19 12L13 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          <div class="product-showcase">
            <div class="product-showcase-row">
              <div class="phone-column">
                <!-- TODO: İleride canlı önizleme için telefon çerçevesi içinde iframe açılabilir. -->
                <div class="phone-frame phone-frame--large" aria-label="${escapeHtml(brandName)} mobil ekran önizlemesi">
                  <div class="phone-notch" aria-hidden="true"></div>
                  <div class="phone-screen-stage"></div>
                  <div class="phone-dots-indicator" aria-hidden="true"></div>
                </div>
              </div>
              ${
                hasQrDemo
                  ? `
                    <div class="demo-qr-card product-inline-qr" aria-label="Demo bağlantısı QR kodu">
                      ${
                        customQrImg
                          ? `<img src="${escapeHtml(customQrImg)}" alt="Opsia demo QR kodu" class="demo-qr-img" width="180" height="180" />`
                          : `<canvas class="demo-qr-canvas" width="180" height="180"></canvas>`
                      }
                      <span class="demo-qr-caption">${escapeHtml(product.demoSection.qrCaption)}</span>
                    </div>
                  `
                  : ''
              }
            </div>
          </div>
        </div>
      </div>
    `;

    this.container.appendChild(this.root);
    this._mountPhoneSlides();

    const goDemoBtn = this.root.querySelector('.product-go-demo-btn');
    goDemoBtn?.addEventListener('click', () => {
      if (typeof this.goToScene === 'function') {
        this.goToScene('demo', { source: 'product-demo-cta' });
      }
    });
  }

  _mountPhoneSlides() {
    const stage = this.root.querySelector('.phone-screen-stage');
    const indicator = this.root.querySelector('.phone-dots-indicator');
    const { brandName, product } = this.content;
    const fallbacks = buildFallbackPhoneScreens(brandName);
    const configured = Array.isArray(product.screenshots)
      ? product.screenshots.filter((src) => typeof src === 'string' && src.trim().length > 0)
      : [];

    this.slides = [];
    const total = configured.length > 0 ? configured.length : fallbacks.length;

    for (let i = 0; i < total; i++) {
      const slide = document.createElement('div');
      slide.className = `phone-slide${i === 0 ? ' is-active' : ''}`;

      if (configured.length > 0) {
        const img = document.createElement('img');
        img.src = configured[i];
        img.alt = `${brandName} prototip ekranı ${i + 1}`;
        img.className = 'phone-shot-img';
        img.addEventListener('error', () => {
          slide.innerHTML = fallbacks[i % fallbacks.length];
        });
        slide.appendChild(img);
      } else {
        slide.innerHTML = fallbacks[i];
      }

      stage.appendChild(slide);
      this.slides.push(slide);

      const dot = document.createElement('span');
      dot.className = `phone-slide-dot${i === 0 ? ' is-active' : ''}`;
      indicator.appendChild(dot);
    }

    this.slideDots = Array.from(indicator.querySelectorAll('.phone-slide-dot'));
  }

  _startCarousel() {
    this._stopCarousel();
    if (this.slides.length <= 1 || this.reducedMotionQuery.matches) return;

    this.slideTimer = setInterval(() => {
      if (!this.isActive) return;
      this.slides[this.slideIndex]?.classList.remove('is-active');
      this.slideDots[this.slideIndex]?.classList.remove('is-active');
      this.slideIndex = (this.slideIndex + 1) % this.slides.length;
      this.slides[this.slideIndex]?.classList.add('is-active');
      this.slideDots[this.slideIndex]?.classList.add('is-active');
    }, 3800);
  }

  _stopCarousel() {
    if (this.slideTimer !== null) {
      clearInterval(this.slideTimer);
      this.slideTimer = null;
    }
  }

  setActive(active) {
    this.isActive = active;
    if (this.root) {
      this.root.classList.toggle('is-scene-active', active);
    }
    if (active) {
      this.resume();
    } else {
      this.pause();
    }
  }

  pause() {
    this._stopCarousel();
  }

  resume() {
    if (!this.isActive) return;
    this._startCarousel();
  }

  unmount() {
    this.pause();
    if (this.root) {
      this.root.remove();
      this.root = null;
    }
  }
}
