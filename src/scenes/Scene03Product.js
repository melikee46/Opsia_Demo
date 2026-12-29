/**
 * Scene03Product — Ürünümüz Sahnesi (Sade Ürün Özeti)
 * ---------------------------------------------------------------------------
 * Kısa ürün açıklaması, üç risk kartı, 3 adımlı çalışma akışı ve iki kısa oyun.
 * Telefon önizlemesi, QR kod ve "Demoyu Aç" bölümü Scene04Demo sahnesindedir.
 */

import { CONFIG } from '../config.js';
import { CONTENT } from '../content.js';
import { escapeHtml } from '../utils/security.js';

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

export class Scene03Product {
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
        <div class="scene-inner product-layout product-layout--single">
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
          </div>
        </div>
      </div>
    `;

    this.container.appendChild(this.root);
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
