import { profile } from '../data/portfolio'
import { ArrowUpRight, Mail, Sparkle } from './Icons'
import Reveal from './Reveal'
import SocialLinks from './SocialLinks'

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-3 pb-3 pt-4 sm:px-5 sm:pb-5 sm:pt-6">
      <div className="hero-surface relative overflow-hidden rounded-[1.75rem] sm:rounded-[2rem]">
        <div aria-hidden="true" className="hero-grid absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 size-80 rounded-full bg-white/15 blur-[90px]"
        />

        <div className="relative mx-auto max-w-7xl px-6 py-14 sm:px-12 sm:py-20 lg:px-14">
          <Reveal>
            <p className="flex items-center gap-2 text-sm font-medium text-white/85">
              <Sparkle />
              Let&apos;s work together
            </p>

            <div className="mt-6 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="max-w-2xl font-display text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-white">
                Have an idea?
                <br />
                Let&apos;s build it.
              </h2>

              <div className="flex flex-col items-start gap-4 lg:items-end">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pl-4 pr-2 text-sm font-semibold text-[#1a0d06] transition-colors hover:bg-[#fff4ec]"
                >
                  <Mail className="size-4 text-ember-600" />
                  {profile.email}
                  <span className="grid size-8 place-items-center rounded-full bg-[#1a0d06] text-white transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </a>
                <SocialLinks />
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/25 pt-6 text-xs text-white/85 sm:text-sm">
              <span>{profile.location}</span>
              <span>Open to internships &amp; freelance</span>
              <span>Replies within 24h</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
