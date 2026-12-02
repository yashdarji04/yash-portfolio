'use strict';

const path = require('path');

const UPLOADS_DIR = path.resolve(__dirname, '../uploads');

/**
 * Escape HTML special characters to prevent XSS / HTML injection in templates.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

/**
 * Escape RegExp metacharacters to prevent ReDoS / invalid regex errors on search queries.
 * @param {string} str
 * @returns {string}
 */
function escapeRegex(str) {
  return String(str ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Strip CR and LF characters to prevent email/HTTP header injection.
 * @param {string} str
 * @returns {string}
 */
function stripCrLf(str) {
  return String(str ?? '').replace(/[\r\n]+/g, ' ').trim();
}

/**
 * Safely resolve a stored `/uploads/...` path, returning null if it escapes UPLOADS_DIR.
 * @param {string} fileUrl
 * @returns {string|null}
 */
function resolveSafeUploadPath(fileUrl) {
  if (typeof fileUrl !== 'string' || !fileUrl.startsWith('/uploads/')) return null;
  const rel = fileUrl.slice('/uploads/'.length);
  if (!rel || rel.includes('/') || rel.includes('\\') || rel.includes('..')) return null;
  const resolved = path.resolve(UPLOADS_DIR, rel);
  if (!resolved.startsWith(UPLOADS_DIR + path.sep)) return null;
  return resolved;
}

module.exports = {
  UPLOADS_DIR,
  escapeHtml,
  escapeRegex,
  stripCrLf,
  resolveSafeUploadPath,
};
