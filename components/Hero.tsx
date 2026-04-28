'use client'

import dynamic from 'next/dynamic'
import CpBadge from './CpBadge'

const Logo3D = dynamic(() => import('./Logo3D'), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden
      className="relative aspect-square"
      style={{ width: 'min(560px, 75vw)' }}
    >
      <div className="halo" />
      <div className="absolute inset-0 flex items-center justify-center text-[var(--color-violet-hot)]">
        <CpBadge size={220} className="opacity-30" />
      </div>
    </div>
  ),
})

export default function Hero() {
  return (
    <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 pb-24 pt-28 sm:pt-32">
      <div className="relative">
        <Logo3D />
      </div>

      {/* Lockup */}
      <div className="mt-8 flex items-center gap-3 sm:gap-4">
        <div
          className="flex h-12 w-12 items-center justify-center bg-white text-black sm:h-14 sm:w-14"
          aria-label="CTRLPOINT mark"
        >
          <CpBadge size={32} />
        </div>
        <div className="flex flex-col leading-none">
          <span className="font-display text-[34px] font-extrabold tracking-tight text-white sm:text-[42px]">
            CTRLPOINT
          </span>
          <span className="font-mono mt-1 text-[11px] uppercase tracking-[0.55em] text-[rgba(216,211,232,0.85)] sm:text-[13px]">
            ASIA&nbsp;&nbsp;2026
          </span>
        </div>
      </div>

      {/* COMING SOON wordmark */}
      <h1
        className="mt-10 font-display font-black uppercase leading-none"
        style={{ fontSize: 'clamp(56px, 12vw, 180px)' }}
      >
        <span className="silver-text skew-display">COMING SOON</span>
      </h1>

      {/* JULY 2026 tagline with hairlines */}
      <div className="mt-8 flex w-full max-w-[640px] items-center gap-4 px-2">
        <div className="hairline-l" />
        <span className="font-mono text-[11px] uppercase tracking-[0.6em] text-[rgba(216,211,232,0.8)]">
          July&nbsp;&nbsp;2026
        </span>
        <div className="hairline-r" />
      </div>
    </section>
  )
}
