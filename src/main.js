/**
 * Uygulama Giriş Noktası & 4 Sahneli Yönlendirici (SceneManager + Hash Router)
 * ---------------------------------------------------------------------------
 * Sahne sırası CONTENT.scenes dizisinden okunur:
 *   ["intro", "about", "product", "team"]
 * Adresler: #/ , #/hakkimizda , #/urunumuz , #/biz-kimiz
 */

import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import './styles/base.css';
import './styles/scene01.css';
import './styles/scenes.css';
import { CONFIG } from './config.js';
import { CONTENT } from './content.js';
import { Scene01Intro } from './scenes/Scene01Intro/index.js';
import { Scene02About } from './scenes/Scene02About.js';
import { Scene03Product } from './scenes/Scene03Product.js';
import { Scene04Demo } from './scenes/Scene04Demo.js';
import { Scene04Team } from './scenes/Scene04Team.js';
import { createCustomCursor } from './scenes/Scene01Intro/cursor.js';

function applyThemeVariables(config) {
  const { palette, effects } = config;
  const rootStyle = document.documentElement.style;

  rootStyle.setProperty('--bg-base', palette.bgBase);
  rootStyle.setProperty('--bg-elevated', palette.bgElevated);
  rootStyle.setProperty('--bg-deep', palette.bgDeep);

  rootStyle.setProperty('--accent-yellow', palette.accentYellow);
  rootStyle.setProperty('--accent-yellow-soft', palette.accentYellowSoft);
  rootStyle.setProperty('--accent-orange', palette.accentOrange);

  rootStyle.setProperty('--ind-blue', palette.industrialBlue);
  rootStyle.setProperty('--ind-blue-light', palette.industrialBlueLight);
  rootStyle.setProperty('--ind-blue-dark', palette.industrialBlueDark);

  rootStyle.setProperty('--ind-gray', palette.industrialGray);
  rootStyle.setProperty('--ind-gray-light', palette.industrialGrayLight);
  rootStyle.setProperty('--ind-gray-dark', palette.industrialGrayDark);

  rootStyle.setProperty('--cream', palette.creamText);
  rootStyle.setProperty('--cream-muted', palette.creamMuted);
  rootStyle.setProperty('--grain-opacity', String(effects.grainOpacity));
}

const SCENE_FACTORIES = {
  intro: (ctx) => new Scene01Intro(ctx),
  about: (ctx) => new Scene02About(ctx),
  product: (ctx) => new Scene03Product(ctx),
  demo: (ctx) => new Scene04Demo(ctx),
  team: (ctx) => new Scene04Team(ctx),
};

function resolveSceneIndexFromHash(sceneIds) {
  const raw = (window.location.hash || '#/').replace(/^#\/?/, '').replace(/\/+$/, '');
  if (!raw) return sceneIds.indexOf('intro') >= 0 ? sceneIds.indexOf('intro') : 0;

  for (let i = 0; i < sceneIds.length; i++) {
    const meta = CONTENT.sceneMeta[sceneIds[i]];
    if (meta && meta.route === raw) return i;
  }
  return 0;
}

function buildNavHtml(sceneIds) {
  const navSceneIds = sceneIds.filter((id) => id !== 'intro');
  const linksHtml = navSceneIds
    .map((id) => {
      const meta = CONTENT.sceneMeta[id];
      return `<a href="${meta.hash}" class="nav-link" data-nav-scene="${id}">${meta.navLabel}</a>`;
    })
    .join('<span class="nav-sep" aria-hidden="true">·</span>');

  const mobileLinksHtml = sceneIds
    .map((id) => {
      const meta = CONTENT.sceneMeta[id];
      const label = id === 'intro' ? CONTENT.brandName : meta.navLabel;
      return `<a href="${meta.hash}" class="nav-mobile-link" data-nav-scene="${id}">${label}</a>`;
    })
    .join('');

  return `
    <nav class="site-nav" aria-label="Ana menü">
      <a href="${CONTENT.sceneMeta.intro.hash}" class="nav-brand" data-nav-scene="intro">
        <span class="nav-brand-dot" aria-hidden="true"></span>
        <span>${CONTENT.brandName}</span>
      </a>
      <div class="nav-links">${linksHtml}</div>
      <button
        type="button"
        class="nav-hamburger"
        aria-label="Menüyü aç veya kapat"
        aria-expanded="false"
        aria-controls="mobile-nav-menu"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      </button>
    </nav>
    <div id="mobile-nav-menu" class="nav-mobile-menu" role="menu" aria-hidden="true">
      ${mobileLinksHtml}
    </div>
  `;
}

function buildDotsHtml(sceneIds) {
  return `
    <div class="scene-dots" role="tablist" aria-label="Sahne göstergesi">
      ${sceneIds
        .map((id) => {
          const meta = CONTENT.sceneMeta[id];
          return `<button type="button" role="tab" class="scene-dot" data-dot-scene="${id}" aria-label="${meta.dotLabel}" aria-selected="false"></button>`;
        })
        .join('')}
    </div>
  `;
}

function bootstrap() {
  applyThemeVariables(CONFIG);

  const sceneIds = CONTENT.scenes.filter((id) => Boolean(SCENE_FACTORIES[id]));
  const app = document.getElementById('app');
  app.innerHTML = `
    ${buildNavHtml(sceneIds)}
    <main class="scenes-viewport">
      <div class="scenes-track" style="--scene-count: ${sceneIds.length};"></div>
    </main>
    ${buildDotsHtml(sceneIds)}
  `;

  const track = app.querySelector('.scenes-track');
  const hamburger = app.querySelector('.nav-hamburger');
  const mobileMenu = app.querySelector('#mobile-nav-menu');
  const navLinks = Array.from(app.querySelectorAll('[data-nav-scene]'));
  const dotButtons = Array.from(app.querySelectorAll('[data-dot-scene]'));

  let activeIndex = -1;
  let lastWheelAt = 0;
  let menuOpen = false;
  let touchStartX = 0;
  let touchStartY = 0;

  const sceneInstances = sceneIds.map((id, idx) => {
    const instance = SCENE_FACTORIES[id]({
      container: track,
      config: CONFIG,
      content: CONTENT,
      onNext: (meta) => goToScene(idx + 1, meta),
      goToScene: (target, meta) => goToScene(target, meta),
    });
    instance.mount();
    return instance;
  });

  // Özel imleç yalnızca config.cursor.enabled === true ise etkinleşir (varsayılan: normal fare imleci)
  const sharedCursor = createCustomCursor({
    config: CONFIG,
    isHoverTarget: (x, y) => {
      const current = sceneInstances[activeIndex];
      if (current && typeof current.isPointerNearInteractive === 'function') {
        return current.isPointerNearInteractive(x, y);
      }
      return false;
    },
  });

  let cursorRaf = null;
  if (CONFIG.cursor.enabled) {
    const cursorLoop = () => {
      sharedCursor.update();
      cursorRaf = requestAnimationFrame(cursorLoop);
    };
    cursorRaf = requestAnimationFrame(cursorLoop);
  }

  function setMenuOpen(open) {
    menuOpen = open;
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    mobileMenu.classList.toggle('is-open', open);
  }

  function updateChrome(index) {
    const id = sceneIds[index];
    const meta = CONTENT.sceneMeta[id];

    document.title = meta?.pageTitle || CONTENT.brandName;
    track.style.setProperty('--active-scene-index', String(index));

    navLinks.forEach((el) => {
      const isActive = el.dataset.navScene === id;
      el.classList.toggle('is-active', isActive);
      if (isActive) {
        el.setAttribute('aria-current', 'page');
      } else {
        el.removeAttribute('aria-current');
      }
    });

    dotButtons.forEach((btn) => {
      const isActive = btn.dataset.dotScene === id;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    sceneInstances.forEach((inst, i) => {
      const isCurrent = i === index;
      if (inst.root) {
        if (isCurrent) {
          inst.root.removeAttribute('inert');
          inst.root.setAttribute('aria-hidden', 'false');
        } else {
          inst.root.setAttribute('inert', '');
          inst.root.setAttribute('aria-hidden', 'true');
        }
      }
      if (typeof inst.setActive === 'function') {
        inst.setActive(isCurrent);
      }
    });
  }

  function goToScene(target, { fromHash = false } = {}) {
    let nextIndex = typeof target === 'number' ? target : sceneIds.indexOf(target);
    if (nextIndex < 0 || nextIndex >= sceneIds.length) return;

    setMenuOpen(false);
    if (nextIndex === activeIndex) return;

    activeIndex = nextIndex;
    updateChrome(activeIndex);

    const targetHash = CONTENT.sceneMeta[sceneIds[activeIndex]]?.hash || '#/';
    if (!fromHash && window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  }

  // Menü & nokta tıklamaları
  navLinks.forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      goToScene(el.dataset.navScene);
    });
  });

  dotButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      goToScene(btn.dataset.dotScene);
    });
  });

  hamburger.addEventListener('click', () => {
    setMenuOpen(!menuOpen);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      hamburger.focus();
      return;
    }

    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === 'ArrowRight') {
      goToScene(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      goToScene(activeIndex - 1);
    }
  });

  // Tarayıcı geri / ileri tuşları ve doğrudan hash açılışları
  window.addEventListener('hashchange', () => {
    const idx = resolveSceneIndexFromHash(sceneIds);
    goToScene(idx, { fromHash: true });
  });

  // Fare tekerleği ile sakin sahne geçişi (içeride dikey kaydırma varsa önce onu tamamlar)
  window.addEventListener(
    'wheel',
    (e) => {
      const now = performance.now();
      if (now - lastWheelAt < 850) return;

      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const dominantDelta = absX > absY ? e.deltaX : e.deltaY;
      if (Math.abs(dominantDelta) < 28) return;

      const activeRoot = sceneInstances[activeIndex]?.root;
      const scroller = activeRoot?.querySelector('.scene-scroll-body');
      if (scroller && absY >= absX && scroller.scrollHeight > scroller.clientHeight + 4) {
        const atTop = scroller.scrollTop <= 2;
        const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
        if ((dominantDelta < 0 && !atTop) || (dominantDelta > 0 && !atBottom)) {
          return;
        }
      }

      if (dominantDelta > 0 && activeIndex < sceneIds.length - 1) {
        lastWheelAt = now;
        goToScene(activeIndex + 1);
      } else if (dominantDelta < 0 && activeIndex > 0) {
        lastWheelAt = now;
        goToScene(activeIndex - 1);
      }
    },
    { passive: true }
  );

  // Dokunmatik yatay kaydırma (swipe)
  window.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  window.addEventListener(
    'touchend',
    (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        if (dx < 0) goToScene(activeIndex + 1);
        else goToScene(activeIndex - 1);
      }
    },
    { passive: true }
  );

  // Başlangıç sahnesini URL hash'inden oku
  const initialIndex = resolveSceneIndexFromHash(sceneIds);
  activeIndex = initialIndex;
  updateChrome(activeIndex);

  window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(cursorRaf);
    sharedCursor.destroy();
  });
}

bootstrap();
