/**
 * Scene04Demo — Ürünü Deneyimleyin Sahnesi (Ayrı Ferah Demo & QR Ekranı)
 * ---------------------------------------------------------------------------
 * demoUrl doluysa (http/https) "Demoyu Aç" bağlantısı ve masaüstünde
 * doğrulanmış https için 180px QR kodu gösterir; boşsa pasif "Yakında"
 * butonu ve "Demo yakında yayında" yer tutucusu gösterir.
 */

import QRCode from 'qrcode';
import { CONFIG } from '../config.js';
import { CONTENT } from '../content.js';
import { escapeHtml, sanitizeExternalUrl } from '../utils/security.js';

export class Scene04Demo {
  constructor({ container, config = CONFIG, content = CONTENT, onNext = null, goToScene = null }) {
    this.container = container;
    this.config = config;
    this.content = content;
    this.onNext = onNext;
    this.goToScene = goToScene;

    this.root = null;
    this.isActive = false;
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
          <div class="demo-stage-card">
            <div class="demo-stage-copy">
              <span class="scene-eyebrow">${escapeHtml(demoSection.eyebrow)}</span>
              <h2 class="scene-heading">${escapeHtml(demoSection.title)}</h2>
              <p class="demo-stage-desc">${escapeHtml(demoSection.description)}</p>
              <div class="demo-btn-col">
                ${demoButtonHtml}
                <p class="demo-note">${escapeHtml(demoSection.note)}</p>
              </div>
            </div>
            ${qrBoxHtml}
          </div>
        </div>
      </div>
    `;

    this.container.appendChild(this.root);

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

  setActive(active) {
    this.isActive = active;
    if (this.root) {
      this.root.classList.toggle('is-scene-active', active);
    }
  }

  pause() {}
  resume() {}

  unmount() {
    if (this.root) {
      this.root.remove();
      this.root = null;
    }
  }
}
