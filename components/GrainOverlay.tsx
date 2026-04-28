'use client'

import { useEffect, useState } from 'react'

const KEY = 'cp:grain'

export default function GrainOverlay() {
  const [on, setOn] = useState(true)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setHydrated(true)
    try {
      const stored = localStorage.getItem(KEY)
      if (stored !== null) setOn(stored === '1')
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(KEY, on ? '1' : '0')
    } catch {
      // ignore
    }
  }, [on, hydrated])

  return (
    <>
      {on && <div className="grain-layer" aria-hidden />}
      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        className="font-mono fixed bottom-12 right-4 z-40 rounded border px-2.5 py-1.5 text-[9px] uppercase tracking-[0.4em] backdrop-blur transition-colors sm:bottom-14 sm:right-6"
        style={{
          color: 'rgba(216,211,232,0.7)',
          borderColor: 'rgba(155,84,255,0.4)',
          background: 'rgba(13,7,23,0.55)',
        }}
        aria-pressed={on}
        aria-label="Toggle film grain"
      >
        Grain&nbsp;·&nbsp;{on ? 'ON' : 'OFF'}
      </button>
    </>
  )
}
