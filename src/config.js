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

  // 2. Sıkı Renk Paleti (Koyu Lacivert/Antrasit + Sıcak Sarı + Tek Turuncu Aksan + Endüstriyel Mavi/Gri + Krem Beyaz)
  palette: {
    bgBase: '#0f1623',
    bgElevated: '#162033',
    bgDeep: '#090d16',

    accentYellow: '#ffc933',
    accentYellowSoft: '#e5ae1a',
    accentOrange: '#ff7a3d', // Yalnızca küçük vurgularda kullanılır

    industrialBlue: '#2c5d8a',
    industrialBlueLight: '#467eb0',
    industrialBlueDark: '#1e3f5f',

    industrialGray: '#526075',
    industrialGrayLight: '#8291a8',
    industrialGrayDark: '#263142',

    creamText: '#f6f1e7',
    creamMuted: '#c8c1b4',

    outline: '#0b101b',
    toyHead: '#ffc933',
    toyHeadShade: '#e0a91f',

    workers: {
      blueCollar: {
        primary: '#2c5d8a',
        secondary: '#1e3f5f',
        accent: '#ffc933',
        hat: '#1e3f5f',
      },
      grayCollar: {
        primary: '#526075',
        secondary: '#263142',
        accent: '#8291a8',
        hat: '#263142',
      },
      yellowHat: {
        primary: '#263142',
        secondary: '#162033',
        accent: '#ffc933',
        hat: '#ffc933',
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
