import { disciplines, profile } from '../data/portfolio'
import { ArrowUpRight, Download } from './Icons'
import Nav from './Nav'

function DeveloperCard() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-5 rounded-[2rem] bg-white/15 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-white/25 bg-[#250d04]/60 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.65)] backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-white/15 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2 rounded-full bg-white/40" />
            <span className="size-2 rounded-full bg-white/25" />
            <span className="size-2 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[10px] tracking-wide text-white/50">developer.js</span>
        </div>

        <pre className="overflow-x-auto px-4 py-4 font-mono text-[11px] leading-6 text-[#ffe6d5] sm:px-5 sm:text-xs">
          <code>
            <span className="text-white/40">const</span>{' '}
            <span className="text-[#ffd2ae]">developer</span> = {'{'}
            {'\n'}  <span className="text-[#ffb37a]">name</span>:{' '}
            <span className="text-white/85">'Uzair Shaikh'</span>,
            {'\n'}  <span className="text-[#ffb37a]">degree</span>:{' '}
            <span className="text-white/85">'B.Tech CSE · 2026'</span>,
            {'\n'}  <span className="text-[#ffb37a]">stack</span>: [
            <span className="text-white/85">'React'</span>,{' '}
            <span className="text-white/85">'Django'</span>],
            {'\n'}  <span className="text-[#ffb37a]">status</span>:{' '}
            <span className="text-emerald-300">'open to internships'</span>,
            {'\n'}
            {'}'}
          </code>
        </pre>

        <div className="flex items-center gap-2 border-t border-white/15 px-4 py-3 text-[10px] font-medium text-white/70">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-300" />
          </span>
          Available for Summer 2026
        </div>
      </div>

      <span className="absolute -right-3 -top-3 hidden rotate-3 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#1a0d06] shadow-lg sm:block">
        React
      </span>
      <span className="absolute -bottom-3 -left-3 hidden -rotate-2 rounded-full bg-[#1a0d06] px-3 py-1 text-[11px] font-semibold text-[#ffd2ae] shadow-lg ring-1 ring-white/20 sm:block">
        Python
      </span>
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="top"
      className="hero-surface relative isolate overflow-hidden rounded-b-[2rem] sm:rounded-b-[2.5rem]"
    >
      <div aria-hidden="true" className="hero-grid absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute -bottom-48 left-1/3 -z-10 size-[34rem] rounded-full bg-[#ff9a54]/35 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-32 top-1/3 -z-10 size-[26rem] rounded-full bg-[#5c0f03]/40 blur-[100px]"
      />

      <Nav />

      <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-12 sm:px-10 sm:pb-10 sm:pt-16 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="text-sm font-medium text-white/85 sm:text-base">
              Hey, I&apos;m Uzair <span aria-hidden="true">—</span>
            </p>
            <h1 className="mt-3 font-display text-[clamp(3.4rem,8vw,7.25rem)] font-semibold leading-[0.9] tracking-[-0.045em] text-white">
              Full-Stack
              <br />
              <span className="text-white/90">Developer</span>
            </h1>
          </div>

          <div className="w-full max-w-md md:max-w-none lg:max-w-md lg:justify-self-end">
            <div className="grid gap-8 md:grid-cols-2 md:items-center lg:block">
              <div className="hidden sm:block lg:mb-8">
                <DeveloperCard />
              </div>

              <div>
                <p className="text-base leading-relaxed text-white/90 sm:text-lg">
                  Final-year CS student crafting fast, accessible web products — from clean
                  interfaces to reliable APIs.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-sm font-semibold text-[#1a0d06] transition-colors hover:bg-[#fff4ec]"
                  >
                    View my work
                    <span className="grid size-8 place-items-center rounded-full bg-ember-500 text-white transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </a>
                  <a
                    href={profile.resumeUrl}
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <Download className="size-4" />
                    Résumé
                  </a>
                </div>

                <p className="mt-5 flex items-center gap-2 text-xs font-medium text-white/80">
                  <span className="size-1.5 rounded-full bg-emerald-300" />
                  {profile.availability}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/25 pt-7 sm:mt-16 sm:grid-cols-4">
          {disciplines.map((discipline, index) => (
            <div key={discipline.label}>
              <p className="font-mono text-xs text-white/65">
                #{String(index + 1).padStart(2, '0')}
              </p>
              <p className="mt-2 text-sm font-medium text-white sm:text-[15px]">
                {discipline.label}
              </p>
              <p className="mt-0.5 text-[11px] text-white/70">{discipline.hint}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
