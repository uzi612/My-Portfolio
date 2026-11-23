import { techStack } from '../data/portfolio'

function TechList({ hidden = false }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
    >
      {techStack.map((tech) => (
        <li
          key={tech}
          className="flex items-center gap-2.5 whitespace-nowrap text-sm font-medium text-white/60"
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-ember-500/70" />
          {tech}
        </li>
      ))}
    </ul>
  )
}

export default function TechMarquee() {
  return (
    <section
      aria-label="Technologies I work with"
      className="group border-b border-white/5 bg-[#0c0b0a] py-7 sm:py-8"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:px-10 md:flex-row md:items-center md:gap-10">
        <p className="shrink-0 text-xs font-medium text-white/60 md:max-w-[8.5rem] md:leading-relaxed">
          Tools I build with
        </p>

        <div className="marquee-mask flex-1 overflow-hidden">
          <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
            <TechList />
            <TechList hidden />
          </div>
        </div>
      </div>
    </section>
  )
}
