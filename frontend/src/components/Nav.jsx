import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/portfolio'
import { ArrowUpRight, Close, Menu } from './Icons'

export default function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="relative z-30 mx-auto max-w-7xl px-5 pt-6 sm:px-10 sm:pt-8">
      <div className="flex items-center justify-between">
        <a
        href="#top"
        className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl"
      >
        uzair<span className="text-white/50">.</span>dev
      </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/75 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            className="group ml-2 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-sm font-semibold text-[#1a0d06] transition-colors hover:bg-[#fff4ec]"
          >
            Get in touch
            <span className="grid size-8 place-items-center rounded-full bg-ember-500 text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="size-3.5" />
            </span>
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid size-10 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 md:hidden"
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="absolute inset-x-4 top-full z-40 mt-3 rounded-2xl border border-white/15 bg-[#1c0c06]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`mailto:${profile.email}`}
              className="mt-2 inline-flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#1a0d06]"
            >
              Get in touch
              <ArrowUpRight />
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
