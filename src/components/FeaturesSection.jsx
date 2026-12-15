import {
  Heart,
  LayoutGrid,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react'
import { FEATURES } from '../data/content'

const ICON_MAP = {
  ShoppingBag,
  LayoutGrid,
  MessageCircle,
  ShieldCheck,
  Heart,
  PhoneCall,
}

export function FeaturesSection() {
  return (
    <section
      id="features"
      tabIndex={-1}
      className="bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[76rem] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.18em] text-[#1d4ed8] uppercase">
            BUY. SELL. CONNECT.
          </p>
          <h2 className="headline-section mt-3 text-[#0a1628]">
            Designed for how MSRIT students actually trade on campus.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#42526e] sm:text-lg">
            Every feature in MSRIT MART removes friction—from verified college sign-in to direct messaging and flexible seller contact options.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = ICON_MAP[feature.icon]
            const isHighlighted = index === 3 // Verified MSRIT Students subtle navy accent card
            return (
              <li
                key={feature.id}
                className={`reveal-on-scroll group flex flex-col justify-between rounded-3xl p-7 transition duration-300 hover:-translate-y-1 ${
                  isHighlighted
                    ? 'navy-showcase text-white shadow-[0_20px_48px_-16px_rgba(10,22,40,0.45)]'
                    : 'border border-slate-200/80 bg-[#f9fbff] text-[#0a1628] shadow-[var(--shadow-card)] hover:border-blue-300/70 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex size-12 items-center justify-center rounded-2xl transition ${
                        isHighlighted
                          ? 'bg-white/12 text-blue-300 ring-1 ring-white/20'
                          : 'bg-gradient-to-br from-[#0a1628] to-[#1d4ed8] text-white shadow-sm'
                      }`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        isHighlighted
                          ? 'bg-blue-500/20 text-blue-200 ring-1 ring-blue-300/25'
                          : 'bg-blue-50 text-[#1d4ed8]'
                      }`}
                    >
                      {feature.tag}
                    </span>
                  </div>

                  <h3
                    className={`mt-6 font-['Plus_Jakarta_Sans',sans-serif] text-xl font-bold ${
                      isHighlighted ? 'text-white' : 'text-[#0a1628]'
                    }`}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed sm:text-[0.95rem] ${
                      isHighlighted ? 'text-slate-200' : 'text-[#42526e]'
                    }`}
                  >
                    {feature.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
