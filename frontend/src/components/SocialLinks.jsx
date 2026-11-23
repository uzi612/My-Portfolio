import { profile } from '../data/portfolio'
import { Github, Linkedin, XSocial } from './Icons'

const iconMap = {
  GitHub: Github,
  LinkedIn: Linkedin,
  X: XSocial,
}

export default function SocialLinks({ className = '', iconClassName = 'size-4' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {profile.socials.map((social) => {
        const Icon = iconMap[social.label]
        return (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${profile.name} on ${social.label}`}
            className="grid size-10 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white/50 hover:text-white"
          >
            {Icon ? <Icon className={iconClassName} /> : social.label}
          </a>
        )
      })}
    </div>
  )
}
