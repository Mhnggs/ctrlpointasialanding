'use client'

import Reveal from './Reveal'

function XIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M18.244 2H21l-6.52 7.45L22 22h-6.84l-4.78-6.25L4.85 22H2l7.04-8.04L1.5 2h6.99l4.36 5.78L18.244 2zm-1.2 18h1.86L7.05 4H5.06l11.984 16z" />
    </svg>
  )
}

function DiscordIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.317 4.369A19.79 19.79 0 0 0 16.558 3a14.43 14.43 0 0 0-.66 1.357 18.27 18.27 0 0 0-5.797 0A14.43 14.43 0 0 0 9.44 3a19.74 19.74 0 0 0-3.76 1.37C2.05 9.61 1.064 14.66 1.55 19.65a19.91 19.91 0 0 0 6.062 3.07c.487-.66.918-1.36 1.288-2.1a12.94 12.94 0 0 1-2.024-.97c.17-.124.336-.253.5-.385a14.13 14.13 0 0 0 12.246 0c.165.13.331.26.5.385-.65.385-1.33.71-2.027.97.371.74.802 1.44 1.289 2.1a19.85 19.85 0 0 0 6.06-3.07c.567-5.78-.97-10.78-3.927-15.28zM8.02 16.27c-1.183 0-2.157-1.085-2.157-2.42 0-1.336.952-2.43 2.156-2.43 1.205 0 2.18 1.094 2.158 2.43-.001 1.335-.952 2.42-2.157 2.42zm7.96 0c-1.184 0-2.158-1.085-2.158-2.42 0-1.336.952-2.43 2.158-2.43 1.205 0 2.179 1.094 2.157 2.43 0 1.335-.952 2.42-2.157 2.42z" />
    </svg>
  )
}

function InstagramIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" />
    </svg>
  )
}

function YoutubeIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.6 3.6 12 3.6 12 3.6s-7.6 0-9.4.5A3 3 0 0 0 .5 6.2C0 8 0 12 0 12s0 4 .5 5.8a3 3 0 0 0 2.1 2.1c1.8.5 9.4.5 9.4.5s7.6 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 16 24 12 24 12s0-4-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z" />
    </svg>
  )
}

function TwitchIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.265 0L1 4.084v15.488h5.474V24l4.084-4.428h3.27L21.265 12V0H4.265zM19.633 11.18l-3.27 3.27h-3.27l-2.86 2.857v-2.857H6.143V1.633h13.49V11.18zM16.78 4.084h-1.633v4.9h1.633v-4.9zm-4.49 0h-1.633v4.9h1.633v-4.9z" />
    </svg>
  )
}

const socials = [
  { label: 'Discord', icon: DiscordIcon, href: '#' },
  { label: 'X', icon: XIcon, href: '#' },
  { label: 'Instagram', icon: InstagramIcon, href: '#' },
  { label: 'YouTube', icon: YoutubeIcon, href: '#' },
  { label: 'Twitch', icon: TwitchIcon, href: '#' },
]

export default function SocialRail() {
  return (
    <section className="relative z-10 px-5 py-16 sm:py-24">
      <Reveal className="text-center">
        <div className="font-mono text-[11px] uppercase tracking-[0.5em] text-[var(--color-violet-hot)]">
          //&nbsp;FOLLOW THE FREQUENCY
        </div>
        <div className="mt-8 flex items-center justify-center gap-[14px] pb-12">
          {socials.map((s) => {
            const Icon = s.icon
            return (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="social-btn"
                target="_blank"
                rel="noreferrer noopener"
              >
                <Icon />
                <span className="social-label">{s.label}</span>
              </a>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}
