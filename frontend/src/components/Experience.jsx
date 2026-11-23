import { experience, profile } from '../data/portfolio'
import { Download, Sparkle } from './Icons'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-10 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="flex items-center gap-2 text-sm font-medium text-ember-400">
              <Sparkle />
              Experience & education
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl">
              The journey
              <br />
              so far
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-zinc-400">
              A mix of coursework, internships, and late-night hackathon builds — each one
              taught me something the last one didn&apos;t.
            </p>
            <a
              href={profile.resumeUrl}
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white"
            >
              <span className="grid size-9 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-white/40">
                <Download className="size-4" />
              </span>
              Download résumé
            </a>
          </Reveal>

          <Reveal delay={100}>
            <ol className="relative ml-1 border-l border-white/10">
              {experience.map((item) => (
                <li key={`${item.period}-${item.title}`} className="relative pb-10 pl-7 last:pb-0 sm:pl-9">
                  <span className="absolute -left-[5px] top-1.5 size-2.5 rounded-full border-2 border-ember-500 bg-ink-950" />
                  <p className="font-mono text-[11px] tracking-wide text-ember-400 sm:text-xs">
                    {item.period}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-zinc-400">{item.org}</p>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-medium text-zinc-400 ring-1 ring-inset ring-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
