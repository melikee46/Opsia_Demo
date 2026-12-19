/**
 * Scene02About — Hakkımızda Sahnesi (Yalnızca hikâye, ekip YOK)
 * ---------------------------------------------------------------------------
 * Solda başlık + paragraflar, sağda sakin bir tuğla oyuncak mini diorama
 * (yeni operatör + usta; "?" → tablet → "✓" yumuşak döngü), altta "Kim için?"
 * başlıklı 3 kart.
 */

import { CONFIG } from '../config.js';
import { CONTENT } from '../content.js';

function getForWhoIcon(kind) {
  if (kind === 'operator') {
    return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="6" y="4" width="12" height="8" rx="3" stroke="currentColor" stroke-width="2"/>
      <path d="M4 20c0-3.5 3.6-5.5 8-5.5s8 2 8 5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }
  if (kind === 'master') {
    return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 11a7 7 0 0 1 14 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M3 11h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <path d="M12 4v3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <rect x="7" y="14" width="10" height="6" rx="2" stroke="currentColor" stroke-width="2"/>
    </svg>`;
  }
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3l7 3v5c0 4.6-2.9 8.2-7 10-4.1-1.8-7-5.4-7-10V6l7-3z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    <path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

function buildMiniDioramaSvg(palette) {
  return `
    <svg class="about-diorama-svg" viewBox="0 0 420 280" role="img" aria-label="Yeni operatörün tabletle doğru adımı öğrenmesini ve ustanın rahatça geri çekilmesini gösteren minyatür diorama">
      <!-- Stüdyo ışık konisi -->
      <ellipse cx="210" cy="112" rx="165" ry="96" fill="rgba(255, 201, 51, 0.06)"/>

      <!-- Arka dekoratif yavaş dişli -->
      <g class="about-gear" transform="translate(336, 74)">
        <g class="about-gear-spin">
          <circle cx="0" cy="0" r="34" fill="#182336" stroke="${palette.outline}" stroke-width="2.2" stroke-dasharray="10 6"/>
          <circle cx="0" cy="0" r="26" fill="#212f47" stroke="${palette.outline}" stroke-width="2"/>
          <circle cx="0" cy="0" r="8" fill="${palette.industrialGrayDark}" stroke="${palette.outline}" stroke-width="1.8"/>
        </g>
      </g>

      <!-- Minyatür maket kaidesi -->
      <ellipse cx="210" cy="236" rx="176" ry="20" fill="rgba(6, 9, 17, 0.55)"/>
      <rect x="38" y="216" width="344" height="22" rx="7" fill="${palette.industrialGrayDark}" stroke="${palette.outline}" stroke-width="2.4"/>
      <rect x="52" y="220" width="316" height="4" rx="2" fill="${palette.accentYellow}" opacity="0.72"/>
      <!-- Kaide stud çıkıntıları -->
      <rect x="64" y="210" width="18" height="7" rx="2" fill="${palette.industrialGray}" stroke="${palette.outline}" stroke-width="1.6"/>
      <rect x="338" y="210" width="18" height="7" rx="2" fill="${palette.industrialGray}" stroke="${palette.outline}" stroke-width="1.6"/>

      <!-- Sol: Minyatür kaynak hücresi kontrol paneli -->
      <g transform="translate(66, 130)">
        <rect x="8" y="-6" width="14" height="7" rx="2" fill="${palette.industrialGray}" stroke="${palette.outline}" stroke-width="1.6"/>
        <rect x="36" y="-6" width="14" height="7" rx="2" fill="${palette.industrialGray}" stroke="${palette.outline}" stroke-width="1.6"/>
        <rect x="0" y="0" width="58" height="86" rx="6" fill="${palette.bgElevated}" stroke="${palette.outline}" stroke-width="2.2"/>
        <rect x="9" y="14" width="40" height="26" rx="4" fill="${palette.bgDeep}" stroke="${palette.outline}" stroke-width="1.6"/>
        <circle class="diorama-cell-dot" cx="29" cy="27" r="7" fill="${palette.accentOrange}"/>
        <rect x="12" y="50" width="34" height="5" rx="2" fill="${palette.industrialGray}"/>
        <rect x="12" y="61" width="22" height="5" rx="2" fill="${palette.industrialGrayDark}"/>
      </g>

      <!-- Orta-Sol: Yeni Operatör Figürü (Mavi Yaka) -->
      <g class="diorama-operator" transform="translate(174, 214)">
        <!-- Konuşma/Durum Balonu (? -> ✓) -->
        <g class="diorama-bubble" transform="translate(0, -132)">
          <rect x="-20" y="-20" width="40" height="36" rx="11" fill="${palette.creamText}" stroke="${palette.accentYellow}" stroke-width="2.6"/>
          <path d="M-5,16 L0,23 L5,16 Z" fill="${palette.accentYellow}"/>
          <text class="diorama-bubble-q" x="0" y="5" text-anchor="middle" fill="${palette.bgBase}" font-family="Space Grotesk, sans-serif" font-size="22" font-weight="700">?</text>
          <path class="diorama-bubble-ok" d="M-8,-1 L-2,5 L9,-7" fill="none" stroke="${palette.industrialBlueDark}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" style="opacity:0"/>
        </g>

        <!-- Bacaklar -->
        <rect x="-12" y="-32" width="11" height="30" rx="3.5" fill="${palette.bgDeep}" stroke="${palette.outline}" stroke-width="2"/>
        <rect x="1" y="-32" width="11" height="30" rx="3.5" fill="${palette.industrialGrayDark}" stroke="${palette.outline}" stroke-width="2"/>

        <!-- Gövde -->
        <path d="M-19,-68 L19,-68 L22,-31 L-22,-31 Z" fill="${palette.industrialBlue}" stroke="${palette.outline}" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="-13" y="-58" width="26" height="19" rx="4" fill="${palette.industrialBlueDark}"/>
        <circle cx="-7" cy="-54" r="2.2" fill="${palette.accentYellow}"/>
        <circle cx="7" cy="-54" r="2.2" fill="${palette.accentYellow}"/>

        <!-- Sol Kol -->
        <g transform="translate(-20, -62) rotate(10)">
          <rect x="-5" y="0" width="10" height="26" rx="5" fill="${palette.industrialBlueDark}" stroke="${palette.outline}" stroke-width="2"/>
          <path d="M-4,25 C-6,31 4,31 4,25" fill="none" stroke="${palette.toyHead}" stroke-width="4.4" stroke-linecap="round"/>
        </g>

        <!-- Sağ Kol + Tablet -->
        <g class="diorama-op-arm" transform="translate(20, -62) rotate(-18)">
          <rect x="-5" y="0" width="10" height="26" rx="5" fill="${palette.industrialBlue}" stroke="${palette.outline}" stroke-width="2"/>
          <path d="M-4,25 C-6,31 4,31 4,25" fill="none" stroke="${palette.toyHead}" stroke-width="4.4" stroke-linecap="round"/>
          <g class="diorama-tablet" transform="translate(6, 20) rotate(-18)">
            <rect x="-8" y="-11" width="16" height="22" rx="3" fill="${palette.industrialGrayDark}" stroke="${palette.outline}" stroke-width="2"/>
            <rect x="-5.5" y="-8" width="11" height="16" rx="1.5" fill="${palette.accentYellow}"/>
          </g>
        </g>

        <!-- Boyun & Kare Tuğla Kafa -->
        <rect x="-6" y="-75" width="12" height="8" fill="${palette.toyHeadShade}" stroke="${palette.outline}" stroke-width="1.8"/>
        <g class="diorama-op-head" transform="translate(0, -75)">
          <rect x="-17" y="-28" width="34" height="28" rx="6.5" fill="${palette.toyHead}" stroke="${palette.outline}" stroke-width="2.4"/>
          <circle cx="-6" cy="-15" r="2.8" fill="${palette.outline}"/>
          <circle cx="6" cy="-15" r="2.8" fill="${palette.outline}"/>
          <path d="M-6,-7 Q0,-2.5 6,-7" fill="none" stroke="${palette.outline}" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Mavi kasket + stud -->
          <rect x="-7" y="-36" width="14" height="7" rx="2.4" fill="${palette.industrialBlueDark}" stroke="${palette.outline}" stroke-width="2"/>
          <rect x="-19" y="-30" width="38" height="10" rx="4" fill="${palette.industrialBlueDark}" stroke="${palette.outline}" stroke-width="2.2"/>
          <rect x="8" y="-23" width="15" height="5" rx="2.4" fill="${palette.industrialBlue}" stroke="${palette.outline}" stroke-width="2"/>
        </g>
      </g>

      <!-- Sağ: Usta Figürü (Sarı Baret) -->
      <g class="diorama-master" transform="translate(274, 214)">
        <!-- Bacaklar -->
        <rect x="-12" y="-32" width="11" height="30" rx="3.5" fill="${palette.bgDeep}" stroke="${palette.outline}" stroke-width="2"/>
        <rect x="1" y="-32" width="11" height="30" rx="3.5" fill="${palette.industrialGrayDark}" stroke="${palette.outline}" stroke-width="2"/>

        <!-- Gövde -->
        <path d="M-19,-68 L19,-68 L22,-31 L-22,-31 Z" fill="${palette.industrialGrayDark}" stroke="${palette.outline}" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="-17" y="-57" width="34" height="5.5" rx="2" fill="${palette.accentYellow}"/>
        <rect x="-14" y="-44" width="28" height="5" rx="2" fill="${palette.accentYellow}"/>

        <!-- Sol Kol -->
        <g class="diorama-master-arm" transform="translate(-20, -62) rotate(12)">
          <rect x="-5" y="0" width="10" height="26" rx="5" fill="${palette.bgElevated}" stroke="${palette.outline}" stroke-width="2"/>
          <path d="M-4,25 C-6,31 4,31 4,25" fill="none" stroke="${palette.toyHead}" stroke-width="4.4" stroke-linecap="round"/>
        </g>

        <!-- Sağ Kol -->
        <g transform="translate(20, -62) rotate(-10)">
          <rect x="-5" y="0" width="10" height="26" rx="5" fill="${palette.industrialGrayDark}" stroke="${palette.outline}" stroke-width="2"/>
          <path d="M-4,25 C-6,31 4,31 4,25" fill="none" stroke="${palette.toyHead}" stroke-width="4.4" stroke-linecap="round"/>
        </g>

        <!-- Boyun & Kare Tuğla Kafa -->
        <rect x="-6" y="-75" width="12" height="8" fill="${palette.toyHeadShade}" stroke="${palette.outline}" stroke-width="1.8"/>
        <g transform="translate(0, -75)">
          <rect x="-17" y="-28" width="34" height="28" rx="6.5" fill="${palette.toyHead}" stroke="${palette.outline}" stroke-width="2.4"/>
          <circle cx="-6" cy="-15" r="2.8" fill="${palette.outline}"/>
          <circle cx="6" cy="-15" r="2.8" fill="${palette.outline}"/>
          <path d="M-6,-7 Q0,-2.5 6,-7" fill="none" stroke="${palette.outline}" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Sarı baret + stud -->
          <rect x="-7" y="-37" width="14" height="7" rx="2.4" fill="${palette.accentYellow}" stroke="${palette.outline}" stroke-width="2"/>
          <path d="M-20,-23 C-20,-35 20,-35 20,-23 Z" fill="${palette.accentYellow}" stroke="${palette.outline}" stroke-width="2.3"/>
          <rect x="-23" y="-24" width="46" height="6" rx="3" fill="${palette.accentYellow}" stroke="${palette.outline}" stroke-width="2"/>
        </g>
      </g>
    </svg>
  `;
}

export class Scene02About {
  constructor({ container, config = CONFIG, content = CONTENT, onNext = null, goToScene = null }) {
    this.container = container;
    this.config = config;
    this.content = content;
    this.onNext = onNext;
    this.goToScene = goToScene;

    this.root = null;
    this.isActive = false;
    this.cycleTimer = null;
    this.isResolvedPhase = false;
    this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  }

  mount() {
    const { about, showProgramCredit, programCreditText } = this.content;
    const { palette } = this.config;

    this.root = document.createElement('section');
    this.root.className = 'scene-panel scene-about';
    this.root.dataset.sceneId = 'about';
    this.root.setAttribute('aria-label', `${about.eyebrow} — ${about.title}`);

    const paragraphsHtml = about.paragraphs
      .map((p, idx) => `<p class="about-paragraph" style="--reveal-delay: ${idx * 120}ms">${p}</p>`)
      .join('');

    const programHtml = showProgramCredit
      ? `
        <p class="about-paragraph about-program-p" style="--reveal-delay: 360ms">${about.programParagraph}</p>
        <div class="program-credit-badge">${programCreditText}</div>
      `
      : '';

    const cardsHtml = about.forWhoCards
      .map(
        (card, idx) => `
          <article class="for-who-card" style="--reveal-delay: ${180 + idx * 90}ms">
            <div class="for-who-icon">${getForWhoIcon(card.icon)}</div>
            <h3 class="for-who-title">${card.title}</h3>
            <p class="for-who-text">${card.text}</p>
          </article>
        `
      )
      .join('');

    this.root.innerHTML = `
      <div class="scene-scroll-body">
        <div class="scene-inner about-layout">
          <div class="about-top-grid">
            <div class="about-copy">
              <span class="scene-eyebrow">${about.eyebrow}</span>
              <h2 class="scene-heading">${about.title}</h2>
              <div class="about-paragraphs">
                ${paragraphsHtml}
                ${programHtml}
              </div>
            </div>

            <div class="about-diorama-wrap">
              ${buildMiniDioramaSvg(palette)}
            </div>
          </div>

          <div class="about-for-who">
            <h3 class="section-subhead">${about.forWhoTitle}</h3>
            <div class="for-who-grid">
              ${cardsHtml}
            </div>
          </div>
        </div>
      </div>
    `;

    this.container.appendChild(this.root);
    this.dioramaSvg = this.root.querySelector('.about-diorama-svg');
  }

  _startDioramaCycle() {
    this._stopDioramaCycle();
    if (this.reducedMotionQuery.matches) {
      this.dioramaSvg?.classList.add('is-resolved');
      return;
    }
    this.cycleTimer = setInterval(() => {
      if (!this.isActive || !this.dioramaSvg) return;
      this.isResolvedPhase = !this.isResolvedPhase;
      this.dioramaSvg.classList.toggle('is-resolved', this.isResolvedPhase);
    }, 4200);
  }

  _stopDioramaCycle() {
    if (this.cycleTimer !== null) {
      clearInterval(this.cycleTimer);
      this.cycleTimer = null;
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
    this._stopDioramaCycle();
  }

  resume() {
    if (!this.isActive) return;
    this._startDioramaCycle();
  }

  unmount() {
    this.pause();
    if (this.root) {
      this.root.remove();
      this.root = null;
    }
  }
}
