import { projects } from '../data/portfolio'
import { ArrowUpRight, Sparkle } from './Icons'
import Reveal from './Reveal'

function ProjectCover({ project, index }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#0f0c0a]">
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:36px_36px]"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-9 -right-1 select-none font-display text-[9rem] font-bold leading-none text-black/20 sm:text-[11rem]"
      >
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="absolute inset-0 grid place-items-center p-6">
        <div className="w-full max-w-[15rem] overflow-hidden rounded-xl border border-white/30 bg-black/25 shadow-xl backdrop-blur-sm transition-transform duration-500 ease-out-expo group-hover:-translate-y-1.5">
          <div className="flex items-center gap-1.5 border-b border-white/20 px-3 py-2">
            <span className="size-1.5 rounded-full bg-white/50" />
            <span className="size-1.5 rounded-full bg-white/30" />
            <span className="size-1.5 rounded-full bg-white/20" />
            <span className="ml-auto font-mono text-[8px] tracking-wide text-white/50">
              {project.title.toLowerCase()}.app
            </span>
          </div>
          <div className="p-3">
            <div className="h-1.5 w-2/3 rounded-full bg-white/60" />
            <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-white/30" />
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              <div className="h-7 rounded-md bg-white/20" />
              <div className="h-7 rounded-md bg-white/12" />
              <div className="h-7 rounded-md bg-white/20" />
            </div>
            <div className="mt-2 h-1.5 w-3/4 rounded-full bg-white/20" />
          </div>
        </div>
      </div>

      <span className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-white text-[#1a0d06] opacity-0 transition-all duration-300 group-hover:opacity-100">
        <ArrowUpRight className="size-4" />
      </span>
    </div>
  )
}

function ProjectCard({ project, index }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className="group block h-full rounded-3xl border border-white/[0.07] bg-[#12100e] p-3 transition-colors duration-300 hover:border-white/20"
    >
      <ProjectCover project={project} index={index} />

      <div className="flex flex-col gap-4 px-2 pb-3 pt-5 sm:px-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight text-white">
              {project.title}
            </h3>
            <p className="mt-0.5 text-xs text-zinc-400">{project.kind}</p>
          </div>
          <span className="mt-1 font-mono text-[11px] text-zinc-400">{project.year}</span>
        </div>

        <p className="text-sm leading-relaxed text-zinc-400">{project.blurb}</p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-medium text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 border-y border-white/5 bg-[#0c0b0a]">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-10 sm:py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-2 text-sm font-medium text-ember-400">
              <Sparkle />
              Selected work
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              Things I&apos;ve built
            </h2>
          </div>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
          >
            More on GitHub
            <ArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 2) * 90} className="h-full">
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
