export function BrandLogo({ className = '', light = false }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`inline-flex items-center justify-center rounded-xl p-1.5 shadow-sm ${
          light
            ? 'bg-white/12 ring-1 ring-white/20'
            : 'bg-gradient-to-br from-[#0a1628] via-[#122b57] to-[#1d4ed8] ring-1 ring-[#1d4ed8]/20'
        }`}
        aria-hidden="true"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M6.5 8.5H17.5L18.6 19.2C18.68 19.97 18.08 20.65 17.3 20.65H6.7C5.92 20.65 5.32 19.97 5.4 19.2L6.5 8.5Z"
            stroke="#FFFFFF"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M9.25 8.5V6.75C9.25 5.23 10.48 4 12 4C13.52 4 14.75 5.23 14.75 6.75V8.5"
            stroke="#93C5FD"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M9.75 14.2L11.25 15.7L14.5 12.45"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-['Plus_Jakarta_Sans',sans-serif] text-[1.05rem] font-extrabold tracking-tight ${
            light ? 'text-white' : 'text-[#0a1628]'
          }`}
        >
          MSRIT <span className={light ? 'text-blue-300' : 'text-[#1d4ed8]'}>MART</span>
        </span>
      </span>
    </span>
  )
}
