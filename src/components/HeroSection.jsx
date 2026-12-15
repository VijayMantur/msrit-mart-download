import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Heart,
  Laptop,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { appConfig } from '../config/appConfig'
import { ApkDownloadButton } from './ApkDownloadButton'

const SAMPLE_LISTINGS = [
  {
    id: 1,
    category: 'Books',
    title: 'Engineering Mathematics & Lab Manual Set',
    price: '₹450',
    seller: 'CSE • Verified Student',
    accent: 'from-blue-50 to-indigo-50',
    icon: BookOpen,
  },
  {
    id: 2,
    category: 'Tech',
    title: 'Casio fx-991EX Scientific Calculator',
    price: '₹800',
    seller: 'ECE • Verified Student',
    accent: 'from-slate-50 to-blue-50',
    icon: Laptop,
  },
]

export function HeroSection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const categories = ['All', 'Books', 'Tech', 'Hostel']

  const visibleListings =
    activeCategory === 'All'
      ? SAMPLE_LISTINGS
      : SAMPLE_LISTINGS.filter((item) => item.category === activeCategory)

  return (
    <section
      id="home"
      tabIndex={-1}
      className="hero-mesh relative overflow-x-clip border-b border-slate-200/70 pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid max-w-[76rem] items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy Column */}
        <div className="lg:col-span-7">
          <div className="hero-stagger-1 inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-200/80 bg-white/95 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#0a1628] shadow-xs">
            <span className="inline-flex items-center gap-1.5 text-[#1d4ed8]">
              <Sparkles className="size-3.5" aria-hidden="true" />
              <span>{appConfig.betaStatus}</span>
            </span>
            <span className="text-slate-300" aria-hidden="true">
              •
            </span>
            <span className="inline-flex items-center gap-1 text-slate-600">
              <MapPin className="size-3.5 text-[#1d4ed8]" aria-hidden="true" />
              <span>Ramaiah Institute of Technology, Bengaluru</span>
            </span>
          </div>

          <h1 className="hero-stagger-2 headline-hero mt-6 text-[#0a1628]">
            YOUR CAMPUS.
            <br />
            <span className="text-gradient-royal">YOUR MARKETPLACE.</span>
          </h1>

          <p className="hero-stagger-3 mt-6 max-w-[40rem] text-lg leading-relaxed text-[#42526e] sm:text-xl">
            Buy, sell and connect with fellow MSRIT students. Everything your campus community needs, in one place.
          </p>

          <div className="hero-stagger-4 mt-8 flex flex-col items-start gap-3.5 sm:flex-row sm:items-start">
            <ApkDownloadButton
              label="Download for Android"
              variant="primary"
              showStatusMessage
            />

            <a
              href="#features"
              className="inline-flex min-h-[3.25rem] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-full border border-slate-300/90 bg-white/95 px-7 py-3.5 text-base font-semibold text-[#0a1628] shadow-xs transition hover:border-[#1d4ed8]/40 hover:bg-blue-50/50"
            >
              <span>Explore Features</span>
              <ArrowRight className="size-4 text-[#1d4ed8]" aria-hidden="true" />
            </a>
          </div>

          {/* Honest Campus Trust Pillars */}
          <ul className="hero-stagger-4 mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-[#42526e]">
            <li className="inline-flex items-center gap-2">
              <ShieldCheck className="size-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
              <span>Verified @msrit.edu access</span>
            </li>
            <li className="inline-flex items-center gap-2">
              <MessageCircle className="size-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
              <span>Direct student-to-student chat</span>
            </li>
            <li className="inline-flex items-center gap-2">
              <Heart className="size-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
              <span>BUY. SELL. CONNECT.</span>
            </li>
          </ul>
        </div>

        {/* Right Phone Mockup Column */}
        <div className="hero-stagger-4 relative mx-auto w-full max-w-[21.5rem] lg:col-span-5 lg:max-w-[22.5rem]">
          {/* Subtle atmospheric glow behind hardware frame */}
          <div
            className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-[#1d4ed8]/20 via-blue-400/10 to-transparent blur-2xl"
            aria-hidden="true"
          />

          {/* Smartphone Bezel */}
          <div
            className="relative rounded-[2.85rem] bg-[#0a1628] p-2.5 shadow-[var(--shadow-device)] ring-1 ring-slate-900/15"
            aria-label="MSRIT MART Android application preview mockup"
          >
            {/* Inner Screen */}
            <div className="overflow-hidden rounded-[2.25rem] bg-[#f8faff] text-[#0a1628]">
              {/* Android Status Bar + Camera Punch */}
              <div className="flex items-center justify-between bg-[#0a1628] px-6 pt-3 pb-2.5 text-[0.7rem] font-semibold text-white/90">
                <span>MSRIT MART</span>
                <span className="h-3 w-3 rounded-full bg-slate-800 ring-1 ring-white/15" aria-hidden="true" />
                <span className="inline-flex items-center gap-1 text-blue-300">
                  <ShieldCheck className="size-3" aria-hidden="true" />
                  <span>@msrit.edu</span>
                </span>
              </div>

              {/* App Header */}
              <div className="bg-gradient-to-b from-[#0a1628] to-[#11264b] px-4 pt-2 pb-5 text-white">
                <p className="text-[0.7rem] font-medium tracking-wider text-blue-200 uppercase">
                  Campus Marketplace
                </p>
                <p className="mt-0.5 font-['Plus_Jakarta_Sans',sans-serif] text-base font-bold">
                  Find what you need on campus
                </p>

                {/* Simulated Search Bar */}
                <div className="mt-3 flex items-center gap-2 rounded-xl bg-white/12 px-3 py-2 text-xs text-blue-100 ring-1 ring-white/15">
                  <Search className="size-3.5 text-blue-200" aria-hidden="true" />
                  <span>Search textbooks, calculators, cycles...</span>
                </div>
              </div>

              {/* Interactive Filter Pills inside Phone */}
              <div className="px-4 pt-3.5">
                <div className="flex gap-1.5 overflow-x-auto pb-1" role="group" aria-label="Sample categories">
                  {categories.map((cat) => {
                    const active = activeCategory === cat
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setActiveCategory(cat)}
                        aria-pressed={active}
                        className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
                          active
                            ? 'bg-[#1d4ed8] text-white shadow-xs'
                            : 'bg-white text-[#42526e] ring-1 ring-slate-200 hover:bg-blue-50'
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Sample Listing Cards */}
              <div className="space-y-2.5 px-4 pt-3 pb-4">
                {visibleListings.length > 0 ? (
                  visibleListings.map((item) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs"
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.accent} text-[#1d4ed8]`}
                          >
                            <Icon className="size-5" aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[0.65rem] font-semibold text-[#1d4ed8]">
                                {item.category}
                              </span>
                              <span className="font-['Plus_Jakarta_Sans',sans-serif] text-sm font-extrabold text-[#0a1628]">
                                {item.price}
                              </span>
                            </div>
                            <p className="mt-1 truncate text-xs font-semibold text-[#0a1628]">
                              {item.title}
                            </p>
                            <p className="mt-0.5 text-[0.68rem] text-[#42526e]">{item.seller}</p>
                          </div>
                        </div>
                      </div>
                    )
                  })
                ) : (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-4 text-center">
                    <p className="text-xs font-semibold text-[#0a1628]">Hostel Essentials</p>
                    <p className="mt-1 text-[0.7rem] text-[#42526e]">
                      Explore student-listed lamps, kettles, and study desks in the app.
                    </p>
                  </div>
                )}

                {/* Bottom App Pill Bar */}
                <div className="mt-2 flex items-center justify-between rounded-2xl bg-[#0a1628] px-4 py-2.5 text-[0.68rem] font-medium text-blue-100">
                  <span className="font-semibold text-white">Home</span>
                  <span>Categories</span>
                  <span>Messages</span>
                  <span>Profile</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
