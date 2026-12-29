/**
 * Scene04Demo — Ürünü Deneyimleyin Sahnesi (Telefon Önizlemesi + QR + Demoyu Aç)
 * ---------------------------------------------------------------------------
 * Sol tarafta "Ürünü deneyimleyin" açıklaması ve "Demoyu Aç" butonu;
 * sağ tarafta döngüsel telefon çerçevesi önizlemesi ve telefonla okunabilen QR kod.
 */

import QRCode from 'qrcode';
import { CONFIG } from '../config.js';
import { CONTENT } from '../content.js';
import { escapeHtml, sanitizeExternalUrl } from '../utils/security.js';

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

export class Scene04Demo {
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
    const { demoSection } = product;

    const demoUrl = sanitizeExternalUrl(product.demoUrl);
    const qrDemoUrl = sanitizeExternalUrl(product.demoUrl, { httpsOnly: true });
    const hasDemo = Boolean(demoUrl);
    const hasQrDemo = Boolean(qrDemoUrl);
    const customQrImg =
      typeof product.demoQrImage === 'string' && product.demoQrImage.startsWith('/')
        ? product.demoQrImage
        : '';

    this.root = document.createElement('section');
    this.root.className = 'scene-panel scene-demo';
    this.root.dataset.sceneId = 'demo';
    this.root.setAttribute('aria-label', `${demoSection.title} — ${brandName}`);

    const demoButtonHtml = hasDemo
      ? `<a href="${escapeHtml(demoUrl)}" target="_blank" rel="noopener noreferrer" class="demo-btn">${escapeHtml(demoSection.buttonActiveLabel)}</a>`
      : `<button type="button" class="demo-btn is-disabled" disabled aria-disabled="true">${escapeHtml(demoSection.buttonSoonLabel)}</button>`;

    const qrBoxHtml = hasQrDemo
      ? `
        <div class="demo-qr-card" aria-label="Demo bağlantısı QR kodu">
          ${
            customQrImg
              ? `<img src="${escapeHtml(customQrImg)}" alt="Opsia demo QR kodu" class="demo-qr-img" width="180" height="180" />`
              : `<canvas class="demo-qr-canvas" width="180" height="180"></canvas>`
          }
          <span class="demo-qr-caption">${escapeHtml(demoSection.qrCaption)}</span>
        </div>
      `
      : `
        <div class="demo-qr-card is-placeholder">
          <div class="demo-qr-placeholder-inner">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1.2" stroke="currentColor" stroke-width="1.8"/>
              <rect x="14" y="3" width="7" height="7" rx="1.2" stroke="currentColor" stroke-width="1.8"/>
              <rect x="3" y="14" width="7" height="7" rx="1.2" stroke="currentColor" stroke-width="1.8"/>
              <path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 19h2v2h-2zM19 14h2v2h-2z" fill="currentColor"/>
            </svg>
            <span>${escapeHtml(demoSection.qrSoonText)}</span>
          </div>
        </div>
      `;

    this.root.innerHTML = `
      <div class="scene-scroll-body">
        <div class="scene-inner demo-scene-layout">
          <div class="demo-stage-card demo-stage-card--full">
            <div class="demo-stage-copy">
              <span class="scene-eyebrow">${escapeHtml(demoSection.eyebrow)}</span>
              <h2 class="scene-heading">${escapeHtml(demoSection.title)}</h2>
              <p class="demo-stage-desc">${escapeHtml(demoSection.description)}</p>
              <div class="demo-btn-col">
                ${demoButtonHtml}
                <p class="demo-note">${escapeHtml(demoSection.note)}</p>
              </div>
            </div>

            <div class="product-showcase-row demo-showcase-row">
              <div class="phone-column">
                <!-- TODO: İleride canlı önizleme için telefon çerçevesi içinde iframe açılabilir. -->
                <div class="phone-frame phone-frame--large" aria-label="${escapeHtml(brandName)} mobil ekran önizlemesi">
                  <div class="phone-notch" aria-hidden="true"></div>
                  <div class="phone-screen-stage"></div>
                  <div class="phone-dots-indicator" aria-hidden="true"></div>
                </div>
              </div>
              ${qrBoxHtml}
            </div>
          </div>
        </div>
      </div>
    `;

    this.container.appendChild(this.root);
    this._mountPhoneSlides();

    if (hasQrDemo && !customQrImg) {
      const qrCanvas = this.root.querySelector('.demo-qr-canvas');
      if (qrCanvas) {
        QRCode.toCanvas(
          qrCanvas,
          qrDemoUrl,
          {
            width: 180,
            margin: 3,
            color: {
              dark: '#071522',
              light: '#ffffff',
            },
          },
          (err) => {
            if (err) {
              console.warn('[Scene04Demo] QR kod oluşturulamadı:', err);
            }
          }
        );
      }
    }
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
