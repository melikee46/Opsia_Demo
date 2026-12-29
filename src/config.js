/**
 * Merkezi Diorama Yapılandırma Dosyası (Config)
 * ---------------------------------------------------------------------------
 * Marka adı, slogan, renk paleti, bant hızı, işçi sayısı, parçacık/grain/
 * tilt-shift ve özel imleç ayarlarının tamamını buradan değiştirebilirsiniz.
 */

import { CONTENT } from './content.js';

export const CONFIG = {
  // 1. Marka ve Başlık Metinleri (content.js içindeki brandName tek kaynaktır)
  brand: {
    name: CONTENT.brandName,
    slogan: CONTENT.intro.slogan,
  },

  // 2. Ana Tema Renk Paleti (Ink Black #071522 + Dark Wine #7C2A27 + Blushed Brick #C75450 + Aura Mavisi)
  palette: {
    bgBase: '#071522',
    bgElevated: '#0f2236',
    bgDeep: '#040c14',

    accentYellow: '#c75450', // Ana vurgu: Blushed Brick
    accentYellowSoft: '#7c2a27', // Koyu vurgu: Dark Wine
    accentOrange: '#7c2a27', // Dark Wine ikincil aksan

    industrialBlue: '#3c6491',
    industrialBlueLight: '#6f99ce',
    industrialBlueDark: '#1e3754',

    industrialGray: '#475e78',
    industrialGrayLight: '#7e98b5',
    industrialGrayDark: '#16283d',

    creamText: '#f3f6fa',
    creamMuted: '#b5c5d8',

    outline: '#030a11',
    toyHead: '#f2c98a',
    toyHeadShade: '#d9a966',

    workers: {
      blueCollar: {
        primary: '#3c6491',
        secondary: '#1e3754',
        accent: '#c75450',
        hat: '#1e3754',
      },
      grayCollar: {
        primary: '#475e78',
        secondary: '#16283d',
        accent: '#6f99ce',
        hat: '#16283d',
      },
      yellowHat: {
        primary: '#7c2a27',
        secondary: '#4d1917',
        accent: '#c75450',
        hat: '#c75450',
      },
    },
  },

  // 3. Montaj Bandı (Conveyor) Ayarları
  conveyor: {
    speed: 46, // px / saniye (sakin, düzenli akış)
    slatSpacing: 44, // palet çizgileri arası mesafe (px)
    rollerRadius: 21, // uç silindir yarıçapı (px)
    partSpacing: 168, // parçalar arası eşit mesafe (px, asla birbirine değmez)
  },

  // 4. İşçi Sayısı ve Hareket Hızları
  workers: {
    counts: {
      desktop: 7, // >= 1024px (4 arka sabit istasyon + 3 ayrık ön koşucu şeridi)
      tablet: 5, // 640px - 1023px (3 arka istasyon + 2 ön koşucu)
      mobile: 4, // < 640px (2 arka istasyon + 2 ön koşucu)
    },
    runSpeed: 82, // ön şeritlerde koşan işçilerin hızı (px/sn)
    mouseLookRadius: 280, // en yakın işçinin fareye başını çevireceği mesafe
    clickRadius: 260, // tıklamada kısa el sallama tepkisi verecek işçi yarıçapı
  },

  // 5. Atmosfer Efektleri (Toz Parçacıkları, Buhar, Tilt-Shift, Film Grain)
  effects: {
    dustCount: {
      desktop: 20,
      mobile: 6,
    },
    steamInterval: 7.5, // çok seyrek ve hafif buhar (saniye)
    enableTiltShift: true,
    enableGrain: true,
    grainOpacity: 0.035, // %3.5 film greni
  },

  // 6. Yumuşak Fare Parallax Ayarları
  parallax: {
    enabled: true,
    damping: 0.06,
    layers: {
      bg: 7,
      mid: 11,
      belt: 5,
      fg: 14,
    },
  },

  // 7. Açılış Koreografisi Süresi (saniye)
  intro: {
    duration: 3.0,
  },

  // 8. Özel İmleç Ayarı (false = normal sistem fare imleci)
  cursor: {
    enabled: false,
  },

  // 9. Erişilebilirlik (prefers-reduced-motion) Ayarları
  reducedMotion: {
    speedFactor: 0.12,
    skipIntro: true,
    disableParallax: true,
    disableParticles: true,
  },
};
