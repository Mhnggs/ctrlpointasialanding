'use client'

import { useCallback, useEffect, useState } from 'react'

const SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]

const SEQUENCE_DISPLAY = '↑ ↑ ↓ ↓ ← → ← → B A'

export default function KonamiBrief() {
  const [open, setOpen] = useState(false)
  const [glitch, setGlitch] = useState<'big' | 'mini' | null>(null)
  const [progress, setProgress] = useState(0)

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    let progressLocal = 0
    let miniTimer: ReturnType<typeof setTimeout> | undefined
    let glitchTimer: ReturnType<typeof setTimeout> | undefined

    const onKey = (e: KeyboardEvent) => {
      if (open && e.key === 'Escape') {
        setOpen(false)
        return
      }
      const expected = SEQUENCE[progressLocal]
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (key === expected) {
        progressLocal += 1
        setProgress(progressLocal)
        if (progressLocal === SEQUENCE.length) {
          progressLocal = 0
          setProgress(0)
          setGlitch('big')
          if (glitchTimer) clearTimeout(glitchTimer)
          glitchTimer = setTimeout(() => {
            setGlitch(null)
            setOpen(true)
          }, 1600)
        }
      } else if (progressLocal > 0) {
        // mismatched mid-sequence — small flash and reset
        progressLocal = 0
        setProgress(0)
        setGlitch('mini')
        if (miniTimer) clearTimeout(miniTimer)
        miniTimer = setTimeout(() => setGlitch(null), 500)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      if (miniTimer) clearTimeout(miniTimer)
      if (glitchTimer) clearTimeout(glitchTimer)
    }
  }, [open])

  return (
    <>
      {/* hint */}
      <div
        className="font-mono pointer-events-none fixed bottom-14 left-1/2 z-30 -translate-x-1/2 text-center text-[10px] uppercase tracking-[0.4em] sm:bottom-16"
        style={{ color: 'rgba(216,211,232,0.55)', opacity: 0.55 }}
        aria-hidden
      >
        {SEQUENCE_DISPLAY}
        {progress > 0 && (
          <span className="ml-2 text-[var(--color-violet-hot)]">
            [{progress}/{SEQUENCE.length}]
          </span>
        )}
      </div>

      {glitch === 'big' && <div className="glitch-overlay" aria-hidden />}
      {glitch === 'mini' && <div className="glitch-mini" aria-hidden />}

      {open && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Classified brief"
          onClick={(e) => {
            if (e.target === e.currentTarget) close()
          }}
        >
          <div className="modal-shell modal-in">
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-sm text-[rgba(216,211,232,0.7)] transition-colors hover:bg-[rgba(155,84,255,0.18)] hover:text-white"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M2 2 L12 12 M12 2 L2 12" />
              </svg>
            </button>

            <div className="font-mono text-[11px] uppercase tracking-[0.5em] text-[var(--color-violet-hot)]">
              //&nbsp;CLEARANCE GRANTED
            </div>
            <h3
              className="mt-3 font-display font-black uppercase leading-none"
              style={{ fontSize: 'clamp(36px, 6vw, 64px)' }}
            >
              <span className="silver-text skew-display">CLASSIFIED BRIEF</span>
            </h3>

            <p className="mt-5 max-w-[560px] text-[14px] leading-relaxed text-[rgba(216,211,232,0.85)]">
              You found the dropzone. Coordinates are still encrypted, but here&apos;s
              what we can leak before launch day.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <BriefTile label="FORMAT" value="ONLINE // 5v5" />
              <BriefTile label="PRIZE POOL" value="$5,000" />
              <BriefTile label="REGIONS" value="SEA  //  OCEANIA  //  MENA" full />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function BriefTile({ label, value, full = false }: { label: string; value: string; full?: boolean }) {
  return (
    <div
      className={`relative rounded-sm border p-4 ${full ? 'col-span-2' : ''}`}
      style={{
        borderColor: 'rgba(107,47,191,0.5)',
        background:
          'linear-gradient(180deg, rgba(42,10,71,0.55) 0%, rgba(13,7,23,0.85) 100%)',
      }}
    >
      <div className="cell-corner cell-corner--tl" />
      <div className="cell-corner cell-corner--br" />
      <div className="font-mono text-[10px] uppercase tracking-[0.45em] text-[rgba(216,211,232,0.55)]">
        {label}
      </div>
      <div
        className="font-display mt-2 font-extrabold uppercase italic text-white"
        style={{ fontSize: full ? 'clamp(22px, 3vw, 30px)' : 'clamp(20px, 2.6vw, 28px)' }}
      >
        {value}
      </div>
    </div>
  )
}
