import { useState } from 'react'
import { Smartphone } from 'lucide-react'
import { APP_SCREENS } from '../data/content'

function ScreenFrame({ screen, priority = false }) {
  return (
    <img
      src={screen.imageSrc}
      alt={screen.alt}
      width={screen.width}
      height={screen.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className="h-full w-full object-contain"
    />
  )
}

export function AppPreviewSection() {
  const [selectedId, setSelectedId] = useState(APP_SCREENS[0].id)
  const activeScreen = APP_SCREENS.find((s) => s.id === selectedId) ?? APP_SCREENS[0]

  return (
    <section
      id="preview"
      tabIndex={-1}
      className="border-y border-slate-200/80 bg-[#f5f8ff] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-[#1d4ed8] uppercase">
              App Preview
            </p>
            <h2 className="headline-section mt-3 text-[#0a1628]">
              Inside MSRIT MART.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#42526e] sm:text-lg">
              Explore five real screens from the MSRIT Mart Android application—from campus discovery and category browsing to posting items and student verification.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-semibold text-[#1d4ed8] shadow-2xs md:self-auto">
            <Smartphone className="size-4 shrink-0" aria-hidden="true" />
            <span>Actual Android App Screenshots</span>
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="MSRIT MART application screens"
        >
          {APP_SCREENS.map((screen) => {
            const isSelected = screen.id === selectedId
            return (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(screen.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isSelected
                    ? 'bg-[#0a1628] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-[#42526e] hover:border-blue-300 hover:text-[#0a1628]'
                }`}
              >
                {screen.title}
              </button>
            )
          })}
        </div>

        {/* Selected Screen Spotlight */}
        <div className="mt-6 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#1d4ed8]">
                {activeScreen.subtitle}
              </span>
              <h3 className="mt-4 font-['Plus_Jakarta_Sans',sans-serif] text-2xl font-bold text-[#0a1628] sm:text-3xl">
                {activeScreen.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#42526e]">
                {activeScreen.description}
              </p>
            </div>

            <div className="flex justify-center md:col-span-6">
              <div className="w-[15.5rem] rounded-[2.25rem] bg-[#0a1628] p-2 shadow-[var(--shadow-device)]">
                <div className={`aspect-[9/19] overflow-hidden rounded-[1.8rem] ${activeScreen.frameBg}`}>
                  <ScreenFrame screen={activeScreen} priority />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full 5-Screen Gallery Strip */}
        <div className="mt-10">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {APP_SCREENS.map((screen) => {
              const isSelected = screen.id === selectedId
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setSelectedId(screen.id)}
                  className={`reveal-on-scroll group flex cursor-pointer flex-col rounded-3xl border p-4 text-left transition ${
                    isSelected
                      ? 'border-[#1d4ed8] bg-white ring-2 ring-[#1d4ed8]/20 shadow-[var(--shadow-card)]'
                      : 'border-slate-200/90 bg-white/85 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-md'
                  }`}
                >
                  <div className="w-full rounded-[1.5rem] bg-[#0a1628] p-1.5 shadow-sm">
                    <div className={`aspect-[9/19] overflow-hidden rounded-[1.15rem] ${screen.frameBg}`}>
                      <ScreenFrame screen={screen} />
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="font-['Plus_Jakarta_Sans',sans-serif] text-sm font-bold text-[#0a1628]">
                      {screen.title}
                    </p>
                    <p className="mt-1 text-xs text-[#42526e]">{screen.subtitle}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
