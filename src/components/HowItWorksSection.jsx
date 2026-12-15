import { BadgeCheck, Download, FileDown, Mail, ShieldAlert, Smartphone } from 'lucide-react'
import { INSTALL_STEPS } from '../data/content'

const STEP_ICONS = {
  Download,
  FileDown,
  ShieldAlert,
  Smartphone,
  Mail,
  BadgeCheck,
}

export function HowItWorksSection() {
  return (
    <section
      id="how-to-install"
      tabIndex={-1}
      className="bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.18em] text-[#1d4ed8] uppercase">
            Installation Guide
          </p>
          <h2 className="headline-section mt-3 text-[#0a1628]">
            How to install and get started.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#42526e] sm:text-lg">
            Follow these six steps to install the MSRIT Mart APK on your Android smartphone and verify your student account.
          </p>
        </div>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INSTALL_STEPS.map((item) => {
            const Icon = STEP_ICONS[item.icon]
            return (
              <li
                key={item.step}
                className="reveal-on-scroll relative flex flex-col justify-between rounded-3xl border border-slate-200/85 bg-[#f9fbff] p-6 shadow-[var(--shadow-card)] transition hover:border-blue-300/80 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0a1628] to-[#1d4ed8] text-white shadow-xs">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-blue-50 px-3 py-1 font-['Plus_Jakarta_Sans',sans-serif] text-xs font-extrabold tracking-wide text-[#1d4ed8] uppercase">
                      Step {Number(item.step)}
                    </span>
                  </div>

                  <h3 className="mt-5 font-['Plus_Jakarta_Sans',sans-serif] text-lg font-bold text-[#0a1628]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#42526e]">
                    {item.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
