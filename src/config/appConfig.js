const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {}

/**
 * Centralized configuration for the MSRIT Mart APK Download Website.
 * Edit these values directly (or set matching VITE_* environment variables in Vercel)
 * when publishing a new Android APK release or setting a custom domain.
 */
export const appConfig = {
  appName: 'MSRIT Mart',
  appVersion: env.VITE_APP_VERSION || '1.0.0', // Temporary version — update for each APK release
  platform: 'Android',

  // Official Google Drive APK share URL configured for MSRIT Mart
  apkDownloadUrl:
    env.VITE_APK_DOWNLOAD_URL ||
    'https://drive.google.com/file/d/1C81X9joVU7P07FxuI-ZdW-o6W6PDNqGk/view?usp=sharing',
  apkFileName: env.VITE_APK_FILE_NAME || 'MSRIT_MART.apk',

  // Editable release metadata
  apkFileSize: env.VITE_APK_FILE_SIZE || '54.1 MB',
  releaseDate: env.VITE_RELEASE_DATE || 'Beta Release',
  androidCompatibility: env.VITE_ANDROID_COMPATIBILITY || 'Android 8.0 (Oreo) or higher',

  // Optional explicit public website URL (e.g. 'https://msrit-mart.vercel.app').
  // When left empty on a deployed HTTPS domain (like Vercel), the QR code automatically
  // uses the live deployed website origin (`window.location.origin`).
  websiteUrl: env.VITE_WEBSITE_URL || '',

  // Beta announcement details
  betaStatus: 'BETA TESTING NOW OPEN',
  betaSubtitle: 'Be among the first MSRIT classmates to test MSRIT Mart on Android.',
  betaCallToAction:
    'Download MSRIT_MART.apk, explore the campus marketplace with your @msrit.edu account, and share your feedback.',
}

function isNonLocalPublicUrl(rawUrl) {
  const url = (rawUrl ?? '').trim()
  if (!url) return false
  try {
    const parsed = new URL(url)
    const isHttp = parsed.protocol === 'https:' || parsed.protocol === 'http:'
    const isLocal =
      parsed.hostname === 'localhost' ||
      parsed.hostname === '127.0.0.1' ||
      parsed.hostname === '0.0.0.0'
    return isHttp && !isLocal
  } catch {
    return false
  }
}

/**
 * Returns true only when a valid external HTTP(S) APK download URL is configured.
 */
export function isApkUrlConfigured(config = appConfig) {
  const url = (config?.apkDownloadUrl ?? '').trim()
  if (!url) return false
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}

/**
 * Extracts a Google Drive file ID from common Drive share/view/open/uc URLs.
 */
export function extractGoogleDriveFileId(rawUrl) {
  const url = (rawUrl ?? '').trim()
  if (!url) return null
  try {
    const parsed = new URL(url)
    const host = parsed.hostname.toLowerCase()
    if (
      host !== 'drive.google.com' &&
      host !== 'docs.google.com' &&
      host !== 'drive.usercontent.google.com'
    ) {
      return null
    }

    const pathMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)
    if (pathMatch?.[1]) return pathMatch[1]

    const idParam = parsed.searchParams.get('id')
    if (idParam && /^[a-zA-Z0-9_-]+$/.test(idParam)) return idParam

    return null
  } catch {
    return null
  }
}

/**
 * Resolves the reliable Google Drive download-flow href from the configured `apkDownloadUrl`.
 * Converts `/file/d/<ID>/view` links into `https://drive.google.com/uc?export=download&id=<ID>`
 * so users go directly to Google Drive's download flow (and can confirm the large-file warning
 * prompt if Google Drive displays one).
 */
export function resolveApkDownloadHref(config = appConfig) {
  if (!isApkUrlConfigured(config)) return ''
  const rawUrl = config.apkDownloadUrl.trim()
  const driveFileId = extractGoogleDriveFileId(rawUrl)
  if (driveFileId) {
    return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(driveFileId)}`
  }
  return rawUrl
}

/**
 * Resolves the public website URL for QR code generation:
 * 1. Explicit non-local `config.websiteUrl` if configured.
 * 2. Live deployed HTTPS origin (`window.location.origin`) when hosted on Vercel/production.
 * 3. Empty string `''` in local development so temporary localhost URLs are never encoded.
 */
export function getEffectiveWebsiteUrl(config = appConfig) {
  if (isNonLocalPublicUrl(config?.websiteUrl)) {
    return config.websiteUrl.trim()
  }

  if (typeof window !== 'undefined' && window.location) {
    const origin = window.location.origin
    if (window.location.protocol === 'https:' && isNonLocalPublicUrl(origin)) {
      return origin
    }
  }

  return ''
}

export function isWebsiteUrlConfigured(config = appConfig) {
  return Boolean(getEffectiveWebsiteUrl(config))
}
