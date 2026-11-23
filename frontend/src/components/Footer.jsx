import { profile } from '../data/portfolio'
import { ArrowUpRight } from './Icons'
import SocialLinks from './SocialLinks'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-5 pb-8 pt-3 sm:px-10">
      <div className="flex flex-col gap-6 border-t border-white/5 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-white"
          >
            uzair<span className="text-white/40">.</span>dev
          </a>
          <p className="mt-1 text-xs text-zinc-400">
            © {CURRENT_YEAR} {profile.name}. Built with React &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-5">
          <SocialLinks iconClassName="size-3.5" />
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
