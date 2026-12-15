import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { QrCode, Smartphone } from 'lucide-react'
import { appConfig, getEffectiveWebsiteUrl } from '../config/appConfig'

export function QrCodeCard() {
  const [effectiveUrl, setEffectiveUrl] = useState(() => getEffectiveWebsiteUrl(appConfig))
  const [qrDataUrl, setQrDataUrl] = useState('')

  useEffect(() => {
    setEffectiveUrl(getEffectiveWebsiteUrl(appConfig))
  }, [])

  useEffect(() => {
    if (!effectiveUrl) {
      setQrDataUrl('')
      return
    }

    let cancelled = false
    QRCode.toDataURL(effectiveUrl, {
      width: 320,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0a1628',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url)
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('')
      })

    return () => {
      cancelled = true
    }
  }, [effectiveUrl])

  return (
    <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
        {effectiveUrl && qrDataUrl ? (
          <div className="shrink-0 overflow-hidden rounded-2xl bg-white p-2.5 shadow-md">
            <img
              src={qrDataUrl}
              alt={`QR code linking to ${effectiveUrl}`}
              width={136}
              height={136}
              className="block size-[8.5rem]"
            />
          </div>
        ) : (
          <div
            className="flex size-[9.75rem] shrink-0 flex-col items-center justify-center rounded-2xl border border-dashed border-blue-300/40 bg-white/5 p-3 text-center"
            aria-label="QR code waiting for deployed website URL"
          >
            <QrCode className="size-9 text-blue-300" aria-hidden="true" />
            <span className="mt-2 text-[0.7rem] font-semibold text-blue-100">
              QR Code Slot
            </span>
            <span className="mt-0.5 text-[0.65rem] text-blue-200/80">
              Pending deployed URL
            </span>
          </div>
        )}

        <div className="text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-blue-300 uppercase">
            <Smartphone className="size-3.5" aria-hidden="true" />
            <span>Scan on Your Phone</span>
          </div>
          <h4 className="mt-1.5 font-['Plus_Jakarta_Sans',sans-serif] text-base font-bold text-white">
            Open on Android
          </h4>
          {effectiveUrl ? (
            <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
              Scan with your phone camera to open the {appConfig.appName} download page directly at{' '}
              <span className="font-semibold break-all text-white">{effectiveUrl}</span>.
            </p>
          ) : (
            <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
              Once deployed to Vercel (HTTPS) or configured via{' '}
              <code className="rounded bg-white/15 px-1.5 py-0.5 text-[0.7rem] text-blue-200">websiteUrl</code> in{' '}
              <code className="rounded bg-white/15 px-1.5 py-0.5 text-[0.7rem] text-blue-200">src/config/appConfig.js</code>,
              the scannable QR code generates automatically.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
