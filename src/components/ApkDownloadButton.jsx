import { useId } from 'react'
import { Download } from 'lucide-react'
import { appConfig, isApkUrlConfigured, resolveApkDownloadHref } from '../config/appConfig'

const VARIANT_CLASSES = {
  primary:
    'inline-flex min-h-[3.25rem] shrink-0 whitespace-nowrap items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] px-7 py-3.5 text-base font-semibold text-white shadow-[0_14px_30px_-10px_rgba(29,78,216,0.55)] transition hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:bg-none disabled:text-slate-500 disabled:shadow-none',
  white:
    'inline-flex min-h-[3.25rem] shrink-0 whitespace-nowrap items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-base font-bold text-[#0a1628] shadow-lg transition hover:bg-blue-50 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-white/20 disabled:text-white/65 disabled:shadow-none',
  nav:
    'inline-flex min-h-[2.625rem] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0a1628] via-[#17356e] to-[#1d4ed8] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:bg-none disabled:text-slate-500 disabled:shadow-none',
  menu:
    'inline-flex w-full shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-xl bg-[#1d4ed8] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1e40af] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none',
  footer:
    'inline-flex min-h-[2.75rem] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-full bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#2563eb] disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-slate-400 disabled:shadow-none',
}

export function ApkDownloadButton({
  label = 'Download for Android',
  variant = 'primary',
  className = '',
  showStatusMessage = false,
  statusTone = 'light',
  onAction,
}) {
  const statusId = useId()
  const isReady = isApkUrlConfigured(appConfig)
  const downloadHref = resolveApkDownloadHref(appConfig)
  const buttonClasses = `${VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary} ${className}`

  const statusTextColor =
    statusTone === 'dark' ? 'text-blue-200/90' : 'text-[#42526e]'

  return (
    <div className="inline-flex flex-col items-start gap-2">
      {isReady ? (
        <a
          href={downloadHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onAction}
          aria-describedby={showStatusMessage ? statusId : undefined}
          className={buttonClasses}
        >
          <Download className="size-4 shrink-0 sm:size-5" aria-hidden="true" />
          <span>{label}</span>
        </a>
      ) : (
        <button
          type="button"
          disabled
          aria-describedby={showStatusMessage ? statusId : undefined}
          title="APK download will be available soon."
          className={buttonClasses}
        >
          <Download className="size-4 shrink-0 sm:size-5" aria-hidden="true" />
          <span>{label}</span>
        </button>
      )}

      {showStatusMessage && (
        <p id={statusId} className={`text-xs font-medium ${statusTextColor}`}>
          {isReady
            ? `${appConfig.apkFileName} • ${appConfig.apkFileSize}`
            : 'APK download will be available soon.'}
        </p>
      )}
    </div>
  )
}
