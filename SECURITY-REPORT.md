# Opsia Tanıtım Sitesi — Güvenlik Denetimi ve Sıkılaştırma Raporu

**Tarih:** 19 Aralık 2026  
**Proje:** `/Users/melikearslan/Desktop/demosayfa` (Vite + Vanilla JS)  
**Kapsam:** Çalışma ağacı, bağımlılıklar, `dist/` derleme çıktısı, kod seviyesi açıklar, Vercel güvenlik başlıkları ve içerik/gizlilik denetimi. Commit veya push yapılmamıştır.

---

## 1. Gizli Bilgi Taraması (Çalışma Ağacı ve Git Geçmişi)

### 1.1 Hassas dosya adları (`.env`, `*.pem`, `*.key`, `id_rsa*` vb.)
- **Komut:**
  ```bash
  find . -path ./node_modules -prune -o \( -name ".env" -o -name ".env.*" -o -name "*.pem" -o -name "*.key" -o -name "*.p12" -o -name "*.pfx" -o -name "serviceAccount*.json" -o -name "id_rsa*" -o -name "*.keystore" \) -print
  ```
- **Çıktı özeti:** Hiçbir dosya eşleşmedi (`(end)`).
- **Sonuç:** **TEMİZ**

### 1.2 Kaynak kod, config ve HTML içinde gizli bilgi / PII desenleri
- **Komut:**
  ```bash
  grep -rnIE "(api[_-]?key|secret|token|password|passwd|bearer|authorization|-----BEGIN|AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9]{10,}|ghp_[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{20,}|eyJ[A-Za-z0-9_-]{10,}\.|supabase|firebase|stripe|openai|anthropic|VITE_)" src index.html package.json vite.config.js
  # + e-posta, telefon (+90/05xx), IPv4, localhost/iç ağ adresleri için ayrı grep taramaları
  ```
- **Çıktı özeti:** Tüm desenlerde `(no matches)`.
- **Sonuç:** **TEMİZ**

### 1.3 `gitleaks` / `trufflehog` ve Git geçmişi taraması
- **Komutlar:**
  ```bash
  git rev-parse --is-inside-work-tree
  which gitleaks trufflehog docker brew
  ```
- **Çıktı özeti:**
  - `fatal: not a git repository (or any of the parent directories): .git`
  - `gitleaks not found`, `trufflehog not found`, `docker not found`, `brew not found`
- **Sonuç:** **DOĞRULANAMADI** — Proje klasörü henüz bir Git deposu olmadığı için `git log` / `git ls-files` çalıştırılamadı; makinede `gitleaks`/`trufflehog`/`docker` kurulu değil. *(Depoyu GitHub'a göndermeden önce `.gitignore` artık yerinde; daha önce başka bir klasörde/repoda commit edilmiş eski bir anahtarınız varsa geçmişten silmek yetmez, ilgili anahtarın mutlaka iptal edilip yenilenmesi gerekir.)*

---

## 2. `.gitignore` ve Repo Hijyeni

### 2.1 `.gitignore` kapsamı
- **Kontrol:** Denetim başında `.gitignore` dosyası yoktu.
- **Düzeltme:** `.env`, `.env.*`, `!.env.example`, `node_modules/`, `dist/`, `.vercel/`, `*.log`, `.DS_Store`, `*.pem`, `*.key`, `*.p12`, `*.pfx`, `serviceAccount*.json`, `id_rsa*`, `coverage/` satırlarıyla `.gitignore` oluşturuldu.
- **Sonuç:** **BULUNDU-DÜZELTİLDİ**

### 2.2 `git ls-files` kontrolü
- **Komut:** `git rev-parse --is-inside-work-tree`
- **Çıktı özeti:** Klasör henüz Git deposu değil (`fatal: not a git repository`). Bunun yerine `find . -path ./node_modules -prune -o -path ./dist -prune -o -type f -print | sort` ile tüm çalışma dosyaları listelendi; yalnızca proje kaynak kodları ve yapılandırma dosyaları mevcut.
- **Sonuç:** **DOĞRULANAMADI** (`git ls-files`, `git init` sonrası tekrar çalıştırılmalı)

### 2.3 `.env` ve `VITE_` değişkenleri
- **Kontrol:** `grep -rnIE "VITE_" src index.html package.json vite.config.js` → `(no matches)`. Projede gizli anahtar gerektiren hiçbir ayar yok; `.env` veya `.env.example` dosyasına ihtiyaç bulunmuyor.
- **Sonuç:** **TEMİZ**

---

## 3. Derlenmiş Çıktı (`dist/`) Taraması

### 3.1 Sourcemap (`.map`) kontrolü
- **Kontrol ve Düzeltme:** `vite.config.js` içine açıkça `build: { sourcemap: false, assetsInlineLimit: 0 }` eklendi.
- **Komut:** `npm run build && find dist -name "*.map" | wc -l`
- **Çıktı özeti:** `0` `.map` dosyası üretildi.
- **Sonuç:** **BULUNDU-DÜZELTİLDİ** (açık `sourcemap: false` yapılandırması eklendi ve doğrulandı)

### 3.2 `dist/` gizli bilgi ve üçüncü taraf URL taraması
- **Komut:**
  ```bash
  grep -rnoE "(api[_-]?key|secret|token|password|bearer|authorization|-----BEGIN|AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9]{10,}|ghp_[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{20,}|eyJ[A-Za-z0-9_-]{10,}\.|supabase|firebase|stripe|openai|anthropic|VITE_|fonts\.googleapis\.com|fonts\.gstatic\.com)" dist
  ```
- **Çıktı özeti:** Yalnızca 4 adet yanlış pozitif (`dist/assets/index-*.css:1:sk-vietnamese` — `space-grotesk-vietnamese` font dosya adından `sk-` kalıbı eşleşmesi). Gerçek anahtar/token veya harici Google Fonts URL'i yok.
- **Sonuç:** **TEMİZ**

### 3.3 `console.*`, `TODO`/`FIXME` ve yorum taraması
- **Komut:** `grep -rnIE "(console\.(log|info|warn|error)|TODO|FIXME)" src`
- **Çıktı özeti:**
  - `src/scenes/Scene03Product.js:241`: `<!-- TODO: İleride canlı önizleme için telefon çerçevesi içinde iframe açılabilir. -->` (istenen tek satırlık TODO)
  - `src/scenes/Scene03Product.js:285`: `console.warn('[Scene03Product] QR kod oluşturulamadı:', err);` (hassas veri yok)
- **Sonuç:** **TEMİZ**

---

## 4. Bağımlılıklar

### 4.1 `npm audit`
- **Komut:** `npm audit`
- **Çıktı özeti:** `found 0 vulnerabilities` (font paketleri eklendikten sonra tekrar çalıştırıldı: yine `found 0 vulnerabilities`).
- **Sonuç:** **TEMİZ**

### 4.2 Kullanılmayan bağımlılıklar (`npx depcheck`)
- **Komut:** `npx --yes depcheck`
- **Çıktı özeti:** `No depcheck issue`
- **Mevcut bağımlılıklar:** `dependencies`: `qrcode@^1.5.4`; `devDependencies`: `vite@^6.0.0`, `@fontsource/space-grotesk`, `@fontsource/plus-jakarta-sans`.
- **Sonuç:** **TEMİZ**

### 4.3 `package-lock.json` ve kurulum betikleri (`postinstall` vb.)
- **Kontrol:** `package-lock.json` mevcut. Tüm `node_modules/**/package.json` içindeki `preinstall`/`install`/`postinstall`/`prepare` betikleri tarandı.
- **Çıktı özeti:**
  - `esbuild@0.25.12 postinstall: node install.js` (Vite'ın standart derleyici ikili kurulum betiği)
  - `rollup@4.71.1`, `yargs@15.4.1`, `get-caller-file@2.0.5` `prepare` betikleri (yayınlanmış paketlerde `npm install` sırasında çalışmaz)
  - Şüpheli üçüncü taraf kurulum betiği bulunmadı.
- **Sonuç:** **TEMİZ** *(Not: `package-lock.json` henüz commit edilmediği için ilk commit'e mutlaka dahil edilmelidir.)*

---

## 5. Kod Seviyesinde Açıklar

### 5.1 `innerHTML`, `eval`, `location.hash` ve Hash XSS testi
- **Komut:** `grep -rnIE "(innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\(|new Function|setTimeout\(|setInterval\(|location\.hash)" src index.html`
- **Bulgular:**
  - `eval`, `new Function`, `document.write`, `outerHTML`, `insertAdjacentHTML` kullanımı **yok**. `setTimeout`/`setInterval` yalnızca fonksiyon referansı ile kullanılıyor (string çalıştırma yok).
  - `innerHTML` yalnızca sabit `content.js` metinleri ve uygulama içi SVG şablonları için kullanılıyor; yine de derinlemesine savunma için `escapeHtml()` yardımcı fonksiyonu eklendi.
  - `location.hash` yalnızca `src/main.js` içindeki `resolveSceneIndexFromHash()` allowlist kontrolünde okunuyor, hiçbir yerde HTML olarak yazılmıyor.
- **Canlı tarayıcı testi (`http://localhost:4173/`):**
  - `#/<img src=x onerror=alert(1)>` → `dialogFired: false`, DOM'da enjekte `<img>` sayısı `0`, 0 konsol/CSP hatası, `Scene01Intro` (`Opsia`) sahnesine güvenli düşüş.
  - `#/bilinmeyen` → 0 hata, `Scene01Intro` (`Opsia`) sahnesine güvenli düşüş.
- **Sonuç:** **BULUNDU-DÜZELTİLDİ** (`escapeHtml` savunma katmanı eklendi; hash XSS testi geçti)

### 5.2 Dış bağlantılar (LinkedIn & Demo) ve QR URL doğrulaması
- **Bulgu:** Önceki `isValidDemoUrl` ve `isValidExternalUrl` kontrolleri yalnızca boş string ve `"#"` kontrolü yapıyordu; `javascript:` veya `data:` protokollerini engellemiyordu ve QR kodu için `https:` zorunluluğu yoktu.
- **Düzeltme:** `src/utils/security.js` içine `sanitizeExternalUrl(rawUrl, { httpsOnly })` yazıldı ve `Scene03Product.js` ile `Scene04Team.js` içine bağlandı:
  - Dış bağlantılar yalnızca `http:` / `https:` kabul eder, tüm `target="_blank"` bağlantılarda `rel="noopener noreferrer"` bulunur.
  - QR kod üretiminde yalnızca doğrulanmış **`https:`** `demoUrl` (`httpsOnly: true`) kodlanır.
- **Doğrulama (`node` testi):**
  - `"javascript:alert(1)"` → `""` (engellendi)
  - `"data:text/html,<script>alert(1)</script>"` → `""` (engellendi)
  - `"http://example.com"` → bağlantı için `"http://example.com/"`, QR (`httpsOnly: true`) için `""` (engellendi)
  - `"https://demo.markaniz.com/?vitrin=1"` → her ikisi için geçerli
- **Sonuç:** **BULUNDU-DÜZELTİLDİ**

### 5.3 Ağ istekleri, depolama, çerezler ve üçüncü taraf kaynaklar
- **Kontrol:** `grep` ile `fetch(`, `XMLHttpRequest`, `localStorage`, `sessionStorage`, `document.cookie`, `window.open` tarandı → **0 eşleşme**. Analitik, izleme betiği veya form yok.
- **Bulgu (Üçüncü taraf fontlar):** `index.html` içinde `fonts.googleapis.com` ve `fonts.gstatic.com` bağlantıları vardı.
- **Düzeltme:** `@fontsource/space-grotesk` (600, 700) ve `@fontsource/plus-jakarta-sans` (400, 500, 600) paketleri yerel olarak dahil edildi, `index.html` içindeki Google Fonts `<link>` satırları kaldırıldı.
- **Tarayıcı doğrulaması (`http://localhost:4173/`):** Toplam harici ağ isteği = **0** (`externalUrls: []`), tüm `.woff2` fontlar `http://localhost:4173/assets/` üzerinden sunuldu.
- **Sonuç:** **BULUNDU-DÜZELTİLDİ**

---

## 6. Güvenlik Başlıkları (`vercel.json` ve Yerel Doğrulama)

- **Eklenen dosya:** `vercel.json` (tüm yollar için güvenlik başlıkları + `/assets/(.*)` için `public, max-age=31536000, immutable`, `/` ve `/index.html` için `no-cache`).
- **CSP başlığı:**
  `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; frame-src 'none'`
- **CSP testi sırasında yakalanan ve düzeltilen gerçek sorun:**
  - İlk `vite preview` tarayıcı testinde Vite'ın `<4 KB` boyutundaki 6 adet küçük `.woff`/`.woff2` dosyasını `data:font/...` olarak CSS içine gömmesi nedeniyle `font-src 'self'` kuralında **6 CSP ihlali** görüldü.
  - Politika **gevşetilmeden**, `vite.config.js` içine `build.assetsInlineLimit: 0` eklenip yeniden derlendi.
  - İkinci tarayıcı testinde 4 sahnenin tamamında (`#/`, `#/hakkimizda`, `#/urunumuz`, `#/biz-kimiz`) **0 konsol hatası ve 0 CSP ihlali** doğrulandı.
- **Yerel `curl -sI http://localhost:4173/` çıktısı (özet):**
  - `Content-Security-Policy`: tam politika döndü
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains` (`preload` bilinçli olarak eklenmedi)
  - `Cross-Origin-Opener-Policy: same-origin`
  - `Cache-Control: no-cache`
- **`vercel dev` / canlı Vercel doğrulaması:** Makinede `vercel` CLI kurulu değil (`vercel not found`) ve proje henüz Vercel'de yayında değil.
- **Sonuç:** **BULUNDU-DÜZELTİLDİ** (yerel `vite preview` doğrulandı; canlı Vercel için **yayın sonrası `curl -I` ile tekrar doğrulanmalı**)

---

## 7. İçerik ve Gizlilik

- **Komut:** `grep -rniE "(gizli|iç kullanım|fiyat|bütçe|lego|ford|turkishe|driventure|usta yolu|kazaları azaltır|maliyeti düşürür|etkisi kanıtlanmıştır)" src index.html`
- **Çıktı özeti:** Yalnızca `src/content.js` içinde izin verilen düz metin program kredisi (satır 15 ve satır 80 — `showProgramCredit: false` ile gizlenebilir). Logo, rakam, pazar verisi, fiyat, bütçe, yasaklı iddia veya `"Usta Yolu"` ifadesi **yok**.
- **Kişisel veri & görsel EXIF kontrolü:** Sitede yalnızca 5 ekip üyesinin ad-soyadı ve LinkedIn yer tutucuları var. Depoda harici fotoğraf/raster görsel (`.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, `.avif`) sayısı **0** olduğu için EXIF/GPS meta verisi riski yok.
- **Sonuç:** **TEMİZ**

---

## 8. Değiştirilen ve Eklenen Dosyalar

| Dosya | Değişiklik Nedeni |
| --- | --- |
| `.gitignore` | `.env`, anahtar dosyaları, `node_modules`, `dist`, `.vercel`, log ve `.DS_Store` dosyalarının Git'e girmesini engellemek için oluşturuldu. |
| `vercel.json` | CSP (`frame-src 'none'` dahil), `X-Frame-Options: DENY`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS` (preload'suz), `COOP` ve cache başlıkları eklendi. |
| `src/utils/security.js` | `sanitizeExternalUrl` (`http:`/`https:`, QR için yalnızca `https:`) ve `escapeHtml` yardımcıları eklendi. |
| `src/scenes/Scene03Product.js` | `demoUrl` ve QR üretimi `sanitizeExternalUrl` ile sıkılaştırıldı (`httpsOnly: true` QR için), HTML kaçış eklendi. |
| `src/scenes/Scene04Team.js` | LinkedIn URL doğrulaması `sanitizeExternalUrl` ile sıkılaştırıldı, `escapeHtml` eklendi. |
| `index.html` | Harici Google Fonts `<link>` istekleri kaldırıldı (sıfır üçüncü taraf isteği). |
| `src/main.js` | Yerel `@fontsource/space-grotesk` ve `@fontsource/plus-jakarta-sans` ağırlıkları eklendi. |
| `vite.config.js` | `build.sourcemap: false`, `build.assetsInlineLimit: 0` (font CSP uyumu için) ve `preview.headers` eklendi. |
| `package.json` / `package-lock.json` | Yerel fontlar için `@fontsource/space-grotesk` ve `@fontsource/plus-jakarta-sans` `devDependencies` olarak eklendi. |

---

## 9. Sizin Yapmanız Gerekenler (Dağıtım ve Panel Kontrol Listesi)

- [ ] **GitHub deposu:** Repoyu **Private** tutun (veya herkese açmadan önce ilk commit'i `git ls-files` ile gözden geçirin; `package-lock.json` dahil olsun, `node_modules`/`dist` hariç kalsın).
- [ ] **GitHub güvenliği:** Hesabınızda **2FA**'yı etkinleştirin; repo ayarlarından **Secret scanning** ve **Push protection** özelliklerini açın.
- [ ] **Vercel ayarları:** Vercel hesabınızda **2FA** açın. Bu tanıtım sitesi için **hiçbir ortam değişkeni (Environment Variable) eklemeyin**.
- [ ] **Alan adı / DNS:** Özel alan adınızda **DNSSEC** ve **CAA** kayıtlarını (ör. Let's Encrypt / Vercel için izinli CA) yapılandırın.
- [ ] **Yayın sonrası doğrulama:**
  - Canlı alan adına `curl -I https://alanadiniz.com` ve `curl -I https://alanadiniz.com/assets/<dosya>.js` çalıştırıp `vercel.json` başlıklarının gerçekten döndüğünü doğrulayın.
  - Siteyi **securityheaders.com** ve **Mozilla Observatory** üzerinden taratın.
- [ ] **Anahtar iptali (gerekirse):** Bu klasörde hiç anahtar/env bulunmadı; ancak daha önce başka bir projede/repoda commit edilmiş herhangi bir anahtar varsa ilgili servisten **iptal edip yenileyin**.

---

## 10. Kalan Riskler ve Bilinen Sınırlar

1. **`style-src 'self' 'unsafe-inline'`:** Sahnelerdeki dinamik animasyon değişkenleri (`--reveal-delay`, `--breath-delay`, JS `element.style.transform`) nedeniyle stil tarafında `'unsafe-inline'` bırakıldı. **`script-src` içinde `'unsafe-inline'` KESİNLİKLE yoktur.**
2. **HSTS `preload` (kararınız gerekiyor):** `Strict-Transport-Security` şu an `max-age=63072000; includeSubDomains` olarak ayarlandı ve `preload` bilinçli olarak eklenmedi. Tüm alt alan adlarınızın kalıcı olarak HTTPS desteklediğinden emin olduktan sonra `preload` ekleyip `hstspreload.org` kaydı yapabilirsiniz.
3. **Git geçmişi ve `gitleaks`:** Klasör henüz Git deposu olmadığı ve `gitleaks`/`trufflehog` kurulu olmadığı için geçmiş taraması **DOĞRULANAMADI**. İlk `git init` ve commit sonrasında `git ls-files` kontrolü yapmanız önerilir.
4. **Canlı Vercel başlıkları:** Başlıklar yerelde `vite preview` + `curl -I` ve tarayıcıyla doğrulandı; ancak Vercel sunucusundaki gerçek yanıtlar yalnızca yayın sonrası tekrar `curl -I` ile doğrulanabilir.
