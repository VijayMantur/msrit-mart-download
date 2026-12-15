import { Calendar, FileArchive, HardDrive, Layers, ShieldCheck, Smartphone, Sparkles } from 'lucide-react'
import { appConfig } from '../config/appConfig'
import { ApkDownloadButton } from './ApkDownloadButton'
import { BrandLogo } from './BrandLogo'
import { QrCodeCard } from './QrCodeCard'

export function DownloadSection() {
  const metadataItems = [
    { label: 'APK File', value: appConfig.apkFileName, icon: FileArchive },
    { label: 'Version', value: appConfig.appVersion, icon: Layers },
    { label: 'APK Size', value: appConfig.apkFileSize, icon: HardDrive },
    { label: 'Release', value: appConfig.releaseDate, icon: Calendar },
    { label: 'Compatibility', value: appConfig.androidCompatibility, icon: Smartphone },
  ]

  return (
    <section
      id="download"
      tabIndex={-1}
      className="bg-white pb-20 sm:pb-28"
    >
      <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
        <div className="navy-showcase reveal-on-scroll relative overflow-hidden rounded-[2rem] p-7 text-white shadow-[0_28px_64px_-20px_rgba(10,22,40,0.5)] sm:p-12 lg:p-14">
          {/* Beta Testing Announcement Banner */}
          <div className="mb-8 rounded-2xl border border-blue-400/30 bg-blue-500/12 p-5 backdrop-blur-sm sm:p-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.2em] text-blue-300 uppercase">
                  <Sparkles className="size-4" aria-hidden="true" />
                  <span>{appConfig.betaStatus}</span>
                </p>
                <p className="mt-1.5 font-['Plus_Jakarta_Sans',sans-serif] text-lg font-bold text-white sm:text-xl">
                  {appConfig.betaSubtitle}
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  {appConfig.betaCallToAction}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-blue-100 md:self-center">
                <ShieldCheck className="size-4 text-blue-300" aria-hidden="true" />
                <span>{appConfig.platform} Beta Build</span>
              </span>
            </div>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left App Info + Download CTA */}
            <div className="lg:col-span-7">
              <BrandLogo light />

              <h2 className="headline-section mt-5 text-white">
                Download {appConfig.appName} for {appConfig.platform}.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Install the official {appConfig.appName} APK on your Android device, verify with your{' '}
                <code className="rounded bg-white/12 px-1.5 py-0.5 text-sm text-blue-200">@msrit.edu</code>{' '}
                email, and join the campus marketplace.
              </p>

              {/* Release Metadata Grid */}
              <dl className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {metadataItems.map((item, idx) => {
                  const Icon = item.icon
                  const isWideTile = idx === metadataItems.length - 1
                  return (
                    <div
                      key={item.label}
                      className={`rounded-2xl border border-white/12 bg-white/8 px-4 py-3 ${
                        isWideTile ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <dt className="flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-200 uppercase">
                        <Icon className="size-3.5 text-blue-300" aria-hidden="true" />
                        <span>{item.label}</span>
                      </dt>
                      <dd className="mt-1 font-['Plus_Jakarta_Sans',sans-serif] text-sm font-bold text-white">
                        {item.value}
                      </dd>
                    </div>
                  )
                })}
              </dl>

              <div className="mt-8">
                <ApkDownloadButton
                  label="Download for Android"
                  variant="white"
                  showStatusMessage
                  statusTone="dark"
                />
                <p className="mt-3 max-w-lg text-xs leading-relaxed text-blue-100/85">
                  Opening the download redirects to Google Drive in a new tab. Because{' '}
                  <code className="rounded bg-white/12 px-1 py-0.5 text-white">{appConfig.apkFileName}</code>{' '}
                  exceeds Google Drive&apos;s automatic scan limit, confirm by tapping{' '}
                  <strong className="text-white">Download anyway</strong> if prompted.
                </p>
              </div>
            </div>

            {/* Right QR Code + Beta Testing Notice */}
            <div className="space-y-4 lg:col-span-5">
              <QrCodeCard />

              <div className="rounded-3xl border border-white/15 bg-white/8 p-5 backdrop-blur-md">
                <h3 className="font-['Plus_Jakarta_Sans',sans-serif] text-sm font-bold text-white">
                  Beta Testing Notice
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-200">
                  MSRIT Mart is currently in student beta testing. Features and visual polish are actively refined based on campus feedback. Registration is strictly limited to verified{' '}
                  <strong className="text-white">@msrit.edu</strong> email addresses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
