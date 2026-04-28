'use client'

import { useEffect, useState } from 'react'
import Reveal from './Reveal'

const TARGET = new Date('2026-07-01T00:00:00Z').getTime()

type Parts = { days: number; hours: number; minutes: number; seconds: number }

function compute(now: number): Parts {
  let diff = Math.max(0, TARGET - now)
  const days = Math.floor(diff / 86400000)
  diff -= days * 86400000
  const hours = Math.floor(diff / 3600000)
  diff -= hours * 3600000
  const minutes = Math.floor(diff / 60000)
  diff -= minutes * 60000
  const seconds = Math.floor(diff / 1000)
  return { days, hours, minutes, seconds }
}

function pad(n: number, w = 2) {
  return n.toString().padStart(w, '0')
}

function Cell({ value, label, width = 2 }: { value: number; label: string; width?: number }) {
  const display = pad(value, width)
  return (
    <div className="cd-cell px-4 py-6">
      <div className="cell-corner cell-corner--tl" />
      <div className="cell-corner cell-corner--tr" />
      <div className="cell-corner cell-corner--bl" />
      <div className="cell-corner cell-corner--br" />
      <div
        key={display}
        className="digit-in font-mono font-extrabold tabular-nums leading-none text-white"
        style={{
          fontSize: 'clamp(48px, 7vw, 92px)',
          textShadow: '0 0 18px rgba(155,84,255,0.55), 0 0 36px rgba(155,84,255,0.25)',
        }}
      >
        {display}
      </div>
      <div className="font-mono mt-3 text-[11px] uppercase tracking-[0.45em] text-[rgba(216,211,232,0.7)]">
        {label}
      </div>
    </div>
  )
}

export default function Countdown() {
  const [parts, setParts] = useState<Parts>(() => compute(Date.now()))

  useEffect(() => {
    const id = setInterval(() => setParts(compute(Date.now())), 250)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative z-10 px-5 py-24 sm:py-32">
      <Reveal className="mx-auto max-w-[1080px]">
        <div className="text-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.5em] text-[var(--color-violet-hot)]">
            //&nbsp;T-MINUS&nbsp;//&nbsp;ARENA UNLOCK
          </div>
          <h2
            className="mt-4 font-display font-black uppercase leading-none"
            style={{ fontSize: 'clamp(36px, 6.5vw, 76px)' }}
          >
            <span className="silver-text skew-display">THE CLOCK IS LIVE.</span>
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-[1000px] grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
          <Cell value={parts.days} label="Days" width={3} />
          <Cell value={parts.hours} label="Hours" />
          <Cell value={parts.minutes} label="Minutes" />
          <Cell value={parts.seconds} label="Seconds" />
        </div>
      </Reveal>
    </section>
  )
}
