type Props = {
  size?: number
  className?: string
}

/**
 * Inline SVG of the CP monogram, used for crisp small renders
 * (lockup badge, footer, social fallback). Color via currentColor.
 */
export default function CpBadge({ size = 48, className = '' }: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 1000"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M 290 165 L 605 165 L 576 305 L 381 305 L 359 408 L 554 408 L 526 540 L 211 540 Z" />
      <path d="M 445 540 L 775 540 L 713 837 L 383 837 L 397 765 L 548 765 L 570 660 L 420 660 Z" />
    </svg>
  )
}
