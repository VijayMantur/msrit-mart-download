import { ApkDownloadButton } from './ApkDownloadButton'
import { BrandLogo } from './BrandLogo'
import { NAV_ITEMS } from '../data/content'

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-[#060e1c] text-slate-300">
      <div className="mx-auto max-w-[76rem] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <BrandLogo light />
            <p className="mt-4 font-['Plus_Jakarta_Sans',sans-serif] text-sm font-bold tracking-wider text-blue-300 uppercase">
              YOUR CAMPUS. YOUR MARKETPLACE.
            </p>
            <p className="mt-1.5 text-sm text-slate-400">
              Made for the MSRIT student community.
            </p>
          </div>

          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center lg:gap-8">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="text-sm font-medium text-slate-300 transition hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <ApkDownloadButton
              label="Download for Android"
              variant="footer"
              showStatusMessage
              statusTone="dark"
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>Ramaiah Institute of Technology, Bengaluru</p>
          <p>BUY. SELL. CONNECT.</p>
        </div>
      </div>
    </footer>
  )
}
