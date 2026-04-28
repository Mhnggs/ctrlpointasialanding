import CpBadge from './CpBadge'

export default function Footer() {
  return (
    <footer className="relative z-10 px-5">
      <div
        className="mx-auto flex max-w-[1080px] flex-col items-center justify-center gap-3 pb-16 pt-[60px]"
        style={{ borderTop: '1px solid rgba(107, 47, 191, 0.28)' }}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center bg-white text-black">
            <CpBadge size={20} />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-[rgba(216,211,232,0.55)]">
            © 2026 CTRLPOINT ASIA — ALL RIGHTS RESERVED
          </span>
        </div>
      </div>
    </footer>
  )
}
