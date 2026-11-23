import { profile, stats } from '../data/portfolio'
import { ArrowUpRight, Sparkle } from './Icons'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-10 sm:py-28">
        <Reveal className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <p className="flex items-center gap-2 text-sm font-medium text-ember-400">
              <Sparkle />
              Behind the code
            </p>
            <h2 className="mt-5 max-w-xl font-display text-4xl font-medium leading-[1.03] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.6rem]">
              Building products that feel{' '}
              <span className="text-white/35">simple</span> and work reliably.
            </h2>
          </div>

          <div className="lg:pt-14">
            <p className="text-base leading-relaxed text-zinc-400 sm:text-lg">
              I&apos;m a final-year Computer Science student who enjoys the messy middle of
              product work — shaping a rough idea into an interface people can actually use.
              Most of my time goes into React frontends, Django APIs, and the small details
              that make a site feel fast.
            </p>
            <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
              Outside of class you&apos;ll find me solving algorithm problems, contributing to
              open source, or rebuilding my dev setup for the third time this semester.
            </p>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    {stat.value}
                  </dd>
                  <dd className="mt-1.5 text-[11px] leading-snug text-zinc-400 sm:text-xs">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href={`mailto:${profile.email}`}
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-ember-500 py-2 pl-5 pr-2 text-sm font-semibold text-white transition-colors hover:bg-ember-400"
            >
              Let&apos;s build something
              <span className="grid size-8 place-items-center rounded-full bg-white text-ember-600 transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="size-3.5" />
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
