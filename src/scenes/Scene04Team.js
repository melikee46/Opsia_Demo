/**
 * Scene04Team — Biz Kimiz Sahnesi (5 Büyük Tuğla Oyuncak Figür)
 * ---------------------------------------------------------------------------
 * Ekip üyelerini tek bir maket rafı/bant üzerinde büyük, net ve birbirine
 * değmeden gösterir. Her figür gerçek bir <a> öğesidir: linkedinUrl geçerliyse
 * yeni sekmede açar, "#" veya boşsa yalnızca kısa bir el sallama yapar.
 */

import { CONFIG } from '../config.js';
import { CONTENT } from '../content.js';
import { escapeHtml, sanitizeExternalUrl } from '../utils/security.js';

function buildHairBackSvg(hairStyle, hairColor, outline) {
  if (hairStyle === 'long') {
    return `<path d="M-26,-24 C-31,4 -28,34 -20,44 L20,44 C28,34 31,4 26,-24 Z" fill="${hairColor}" stroke="${outline}" stroke-width="2.4" stroke-linejoin="round"/>`;
  }
  if (hairStyle === 'shoulder') {
    return `<path d="M-26,-22 C-30,-2 -27,20 -18,24 L18,24 C27,20 30,-2 26,-22 Z" fill="${hairColor}" stroke="${outline}" stroke-width="2.4" stroke-linejoin="round"/>`;
  }
  if (hairStyle === 'bob') {
    return `<path d="M-27,-22 C-29,-4 -26,12 -18,14 L18,14 C26,12 29,-4 27,-22 Z" fill="${hairColor}" stroke="${outline}" stroke-width="2.4" stroke-linejoin="round"/>`;
  }
  if (hairStyle === 'ponytail') {
    return `<path d="M18,-22 C36,-18 40,8 28,28 C23,18 22,2 17,-8 Z" fill="${hairColor}" stroke="${outline}" stroke-width="2.3" stroke-linejoin="round"/>`;
  }
  if (hairStyle === 'bun') {
    return `<circle cx="0" cy="-42" r="12" fill="${hairColor}" stroke="${outline}" stroke-width="2.4"/>`;
  }
  return '';
}

function buildHeadAccessorySvg(member, palette) {
  const { hairColor, hairStyle, glasses, accessory } = member;
  const outline = palette.outline;

  const frontHair =
    accessory === 'hardhat'
      ? `
        <!-- Sarı baret + üst stud -->
        <rect x="-8.5" y="-44" width="17" height="8" rx="2.6" fill="${palette.accentYellow}" stroke="${outline}" stroke-width="2.2"/>
        <path d="M-25,-26 C-25,-42 25,-42 25,-26 Z" fill="${palette.accentYellow}" stroke="${outline}" stroke-width="2.5"/>
        <rect x="-28" y="-28" width="56" height="7" rx="3.5" fill="${palette.accentYellow}" stroke="${outline}" stroke-width="2.2"/>
      `
      : `
        <path d="M-23,-20 C-23,-37 23,-37 23,-20 L23,-15 C14,-21 4,-22 -8,-20 C-15,-19 -20,-16 -23,-15 Z" fill="${hairColor}" stroke="${outline}" stroke-width="2.2" stroke-linejoin="round"/>
        ${hairStyle === 'bun' ? '' : `<rect x="-7.5" y="-40" width="15" height="7" rx="2.4" fill="${hairColor}" stroke="${outline}" stroke-width="2"/>`}
      `;

  const glassesSvg = glasses
    ? `
      <g stroke="${outline}" stroke-width="2.2" fill="rgba(246, 241, 231, 0.14)">
        <rect x="-16.5" y="-17.5" width="13" height="10" rx="3"/>
        <rect x="3.5" y="-17.5" width="13" height="10" rx="3"/>
        <line x1="-3.5" y1="-12.5" x2="3.5" y2="-12.5"/>
      </g>
    `
    : '';

  return `${frontHair}${glassesSvg}`;
}

function buildHandAccessorySvg(accessory, palette) {
  const outline = palette.outline;
  if (accessory === 'tablet') {
    return `
      <g transform="translate(2, 30) rotate(-14)">
        <rect x="-8" y="-11" width="16" height="22" rx="3" fill="${palette.industrialGrayDark}" stroke="${outline}" stroke-width="2"/>
        <rect x="-5.5" y="-8" width="11" height="16" rx="1.5" fill="${palette.accentYellow}"/>
      </g>
    `;
  }
  if (accessory === 'wrench') {
    return `
      <g transform="translate(1, 31) rotate(-25)">
        <rect x="-3" y="-16" width="6" height="24" rx="2.5" fill="${palette.creamText}" stroke="${outline}" stroke-width="1.9"/>
        <circle cx="0" cy="-17" r="6" fill="${palette.industrialGrayLight}" stroke="${outline}" stroke-width="2"/>
        <circle cx="0" cy="-17" r="2.2" fill="${palette.bgBase}"/>
      </g>
    `;
  }
  if (accessory === 'clipboard') {
    return `
      <g transform="translate(3, 30) rotate(-8)">
        <rect x="-8" y="-11" width="16" height="21" rx="2.5" fill="${palette.creamText}" stroke="${outline}" stroke-width="2"/>
        <rect x="-4" y="-13" width="8" height="4" rx="1.2" fill="${palette.accentOrange}" stroke="${outline}" stroke-width="1.4"/>
        <line x1="-4.5" y1="-3" x2="4.5" y2="-3" stroke="${palette.industrialGray}" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="-4.5" y1="2.5" x2="3" y2="2.5" stroke="${palette.industrialGray}" stroke-width="1.8" stroke-linecap="round"/>
      </g>
    `;
  }
  return '';
}

function buildTeamFigureSvg(member, palette) {
  const rolePalette = palette.workers[member.outfit] || palette.workers.blueCollar;
  const outline = palette.outline;

  const badgeAccent =
    member.accessory === 'badge'
      ? `<rect x="-11" y="-73" width="12" height="14" rx="2.2" fill="${palette.creamText}" stroke="${outline}" stroke-width="1.6"/>
         <circle cx="-5" cy="-67" r="2.4" fill="${palette.accentOrange}"/>`
      : member.outfit === 'yellowHat'
      ? `<rect x="-21" y="-74" width="42" height="6.5" rx="2" fill="${palette.accentYellow}"/>
         <rect x="-18" y="-58" width="36" height="6" rx="2" fill="${palette.accentYellow}"/>`
      : `<rect x="-18" y="-74" width="36" height="25" rx="4.5" fill="${rolePalette.secondary}"/>
         <circle cx="-9" cy="-69" r="2.6" fill="${palette.accentYellow}"/>
         <circle cx="9" cy="-69" r="2.6" fill="${palette.accentYellow}"/>`;

  return `
    <svg class="team-fig-svg" viewBox="-52 -168 104 178" aria-hidden="true">
      <ellipse cx="0" cy="4" rx="30" ry="7" fill="rgba(6, 9, 17, 0.52)"/>

      <g class="team-fig-breathe">
        <!-- Sol Bacak -->
        <rect x="-17" y="-42" width="15.5" height="39" rx="4.5" fill="${palette.bgDeep}" stroke="${outline}" stroke-width="2.4"/>
        <rect x="-17" y="-12" width="17" height="10" rx="3.5" fill="${palette.industrialGrayDark}" stroke="${outline}" stroke-width="2.1"/>

        <!-- Sağ Bacak -->
        <rect x="1.5" y="-42" width="15.5" height="39" rx="4.5" fill="${palette.industrialGrayDark}" stroke="${outline}" stroke-width="2.4"/>
        <rect x="0.5" y="-12" width="17" height="10" rx="3.5" fill="${palette.bgDeep}" stroke="${outline}" stroke-width="2.1"/>

        <!-- Arka saç (uzun / bob / omuz / at kuyruğu / topuz) -->
        <g transform="translate(0, -96)">
          ${buildHairBackSvg(member.hairStyle, member.hairColor, outline)}
        </g>

        <!-- Sol Kol (El sallama animasyonu) -->
        <g class="team-fig-arm-l">
          <g transform="translate(-25, -80) rotate(12)">
            <rect x="-6.5" y="0" width="13" height="32" rx="6.5" fill="${rolePalette.secondary}" stroke="${outline}" stroke-width="2.3"/>
            <path d="M-5,31 C-7.5,39 5.5,39 5.5,31" fill="none" stroke="${palette.toyHead}" stroke-width="5.6" stroke-linecap="round"/>
          </g>
        </g>

        <!-- Gövde -->
        <path d="M-24,-87 L24,-87 L28,-40 L-28,-40 Z" fill="${rolePalette.primary}" stroke="${outline}" stroke-width="2.6" stroke-linejoin="round"/>
        ${badgeAccent}

        <!-- Boyun -->
        <rect x="-7.5" y="-96" width="15" height="10" fill="${palette.toyHeadShade}" stroke="${outline}" stroke-width="2"/>

        <!-- Kare Tuğla Kafa -->
        <g transform="translate(0, -96)">
          <rect x="-22" y="-34" width="44" height="34" rx="8" fill="${palette.toyHead}" stroke="${outline}" stroke-width="2.6"/>
          <!-- Gözler -->
          <g class="team-fig-eyes">
            <ellipse cx="-8" cy="-16" rx="3.2" ry="3.2" fill="${outline}"/>
            <ellipse cx="8" cy="-16" rx="3.2" ry="3.2" fill="${outline}"/>
          </g>
          <!-- Gülümseme -->
          <path d="M-7,-7.5 Q0,-2 7,-7.5" fill="none" stroke="${outline}" stroke-width="2.4" stroke-linecap="round"/>
          ${buildHeadAccessorySvg(member, palette)}
        </g>

        <!-- Sağ Kol + Küçük Aksesuar -->
        <g transform="translate(25, -80) rotate(-10)">
          <rect x="-6.5" y="0" width="13" height="32" rx="6.5" fill="${rolePalette.primary}" stroke="${outline}" stroke-width="2.3"/>
          <path d="M-5,31 C-7.5,39 5.5,39 5.5,31" fill="none" stroke="${palette.toyHead}" stroke-width="5.6" stroke-linecap="round"/>
          ${buildHandAccessorySvg(member.accessory, palette)}
        </g>
      </g>
    </svg>
  `;
}

export class Scene04Team {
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
    const { team, showProgramCredit, programCreditText } = this.content;
    const { palette } = this.config;

    this.root = document.createElement('section');
    this.root.className = 'scene-panel scene-team';
    this.root.dataset.sceneId = 'team';
    this.root.setAttribute('aria-label', `${team.eyebrow} — ${team.title}`);

    const figuresHtml = team.members
      .map((member, idx) => {
        const safeUrl = sanitizeExternalUrl(member.linkedinUrl);
        const hasUrl = Boolean(safeUrl);
        const safeName = escapeHtml(member.name);
        const hrefAttr = hasUrl
          ? `href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer"`
          : `href="#"`;
        const roleHtml = member.role && member.role.trim()
          ? `<span class="team-fig-role">${escapeHtml(member.role.trim())}</span>`
          : '';
        const logosList = Array.isArray(member.logos)
          ? member.logos.filter((l) => l && typeof l.src === 'string' && l.src.startsWith('/'))
          : [];
        const logosHtml = logosList.length
          ? `<div class="team-fig-logos">${logosList
              .map(
                (l) =>
                  `<img src="${escapeHtml(l.src)}" alt="${escapeHtml(l.alt || '')}" class="team-fig-logo" loading="lazy" />`
              )
              .join('')}</div>`
          : '';
        const breathDelay = (idx * -0.7).toFixed(2);
        const blinkDelay = (idx * 1.15).toFixed(2);
        const waveDelay = (1.2 + idx * 1.9).toFixed(2);

        return `
          <a
            ${hrefAttr}
            class="team-figure${hasUrl ? ' has-link' : ''}"
            data-member-index="${idx}"
            data-has-link="${hasUrl ? 'true' : 'false'}"
            aria-label="${safeName}, LinkedIn profilini yeni sekmede aç"
            style="--breath-delay: ${breathDelay}s; --blink-delay: ${blinkDelay}s; --wave-delay: ${waveDelay}s;"
          >
            <div class="team-fig-art">
              ${buildTeamFigureSvg(member, palette)}
            </div>
            <div class="team-fig-label">
              <span class="team-fig-name">${safeName}</span>
              ${logosHtml}
              ${roleHtml}
            </div>
          </a>
        `;
      })
      .join('');

    const creditHtml = showProgramCredit
      ? `<p class="team-program-credit">${programCreditText}</p>`
      : '';

    this.root.innerHTML = `
      <div class="scene-scroll-body">
        <div class="scene-inner team-layout">
          <header class="team-header">
            <span class="scene-eyebrow">${team.eyebrow}</span>
            <h2 class="scene-heading">${team.title}</h2>
            <p class="team-subtitle">${team.subtitle}</p>
          </header>

          <div class="team-stage">
            <div class="team-figures-row">
              ${figuresHtml}
            </div>
            <div class="team-shelf" aria-hidden="true">
              <div class="team-shelf-accent"></div>
            </div>
          </div>

          ${creditHtml}
        </div>
      </div>
    `;

    this.container.appendChild(this.root);

    this.root.querySelectorAll('.team-figure').forEach((fig) => {
      fig.addEventListener('click', (e) => {
        if (fig.dataset.hasLink !== 'true') {
          e.preventDefault();
          fig.classList.remove('is-waving');
          // Reflow to restart wave animation cleanly
          void fig.offsetWidth;
          fig.classList.add('is-waving');
          clearTimeout(fig._waveTimer);
          fig._waveTimer = setTimeout(() => {
            fig.classList.remove('is-waving');
          }, 950);
        }
      });
    });
  }

  setActive(active) {
    this.isActive = active;
    if (this.root) {
      this.root.classList.toggle('is-scene-active', active);
    }
  }

  pause() {
    this.root?.classList.remove('is-scene-active');
  }

  resume() {
    if (this.isActive) {
      this.root?.classList.add('is-scene-active');
    }
  }

  unmount() {
    if (this.root) {
      this.root.querySelectorAll('.team-figure').forEach((fig) => {
        clearTimeout(fig._waveTimer);
      });
      this.root.remove();
      this.root = null;
    }
  }
}
