'use client'

import { useEffect, useState } from 'react'

function pad(n: number) {
  return n.toString().padStart(2, '0')
}

function formatUtc(d: Date) {
  return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} UTC`
}

function fakeCoords(t: number) {
  const lat = (Math.sin(t / 1900) * 38).toFixed(2)
  const lon = (Math.cos(t / 2300) * 142).toFixed(2)
  return `LAT ${lat} / LON ${lon}`
}

export default function HudFrame() {
  const [clock, setClock] = useState('')
  const [coords, setCoords] = useState('LAT 0.00 / LON 0.00')

  useEffect(() => {
    setClock(formatUtc(new Date()))
    setCoords(fakeCoords(Date.now()))
    const t1 = setInterval(() => setClock(formatUtc(new Date())), 1000)
    const t2 = setInterval(() => setCoords(fakeCoords(Date.now())), 600)
    return () => {
      clearInterval(t1)
      clearInterval(t2)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-30">
      {/* corner brackets */}
      <div className="absolute" style={{ inset: 18 }}>
        <div className="hud-bracket hud-bracket--tl" style={{ top: 0, left: 0 }} />
        <div className="hud-bracket hud-bracket--tr" style={{ top: 0, right: 0 }} />
        <div className="hud-bracket hud-bracket--bl" style={{ bottom: 0, left: 0 }} />
        <div className="hud-bracket hud-bracket--br" style={{ bottom: 0, right: 0 }} />
      </div>

      {/* top strip */}
      <div className="absolute left-0 right-0 top-0 px-5 py-3 sm:px-8 sm:py-4">
        <div className="font-mono flex items-center justify-between text-[10px] uppercase tracking-[0.4em] text-[rgba(216,211,232,0.55)]">
          <div className="flex items-center gap-2">
            <span className="pulse-dot" />
            <span className="hidden sm:inline">SIGNAL ACQUIRED</span>
            <span className="sm:hidden">LIVE</span>
          </div>
          <div className="hidden md:block text-[rgba(216,211,232,0.85)]">
            CTRLPOINT&nbsp;//&nbsp;ASIA&nbsp;//&nbsp;2026
          </div>
          <div className="tabular-nums">{clock || '00:00:00 UTC'}</div>
        </div>
      </div>

      {/* bottom strip */}
      <div className="absolute bottom-0 left-0 right-0 px-5 py-3 sm:px-8 sm:py-4">
        <div className="font-mono flex items-center justify-between text-[10px] uppercase tracking-[0.4em] text-[rgba(216,211,232,0.55)]">
          <div>SYS_BUILD&nbsp;26.07.alpha</div>
          <div className="hidden md:block text-[rgba(216,211,232,0.7)]">
            //&nbsp;STANDBY&nbsp;FOR&nbsp;DEPLOYMENT
          </div>
          <div className="tabular-nums">{coords}</div>
        </div>
      </div>
    </div>
  )
}
