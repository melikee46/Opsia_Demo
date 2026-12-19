/**
 * Güvenlik Yardımcıları (URL Doğrulama & HTML Kaçış)
 * ---------------------------------------------------------------------------
 * Dış bağlantılar yalnızca http:/https: protokolleriyle (QR için yalnızca
 * https:) kabul edilir; javascript:, data:, vbscript: gibi protokoller
 * engellenir.
 */

const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => HTML_ESCAPE_MAP[ch]);
}

/**
 * Verilen URL'yi doğrular. Geçersiz veya izin verilmeyen protokollerde '' döner.
 * @param {unknown} rawUrl
 * @param {{ httpsOnly?: boolean }} [options]
 * @returns {string}
 */
export function sanitizeExternalUrl(rawUrl, { httpsOnly = false } = {}) {
  if (typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed === '#') return '';

  try {
    const parsed = new URL(trimmed);
    const allowed = httpsOnly ? ['https:'] : ['https:', 'http:'];
    if (!allowed.includes(parsed.protocol)) {
      return '';
    }
    return parsed.href;
  } catch {
    return '';
  }
}
