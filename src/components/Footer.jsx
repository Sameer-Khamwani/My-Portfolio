import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const socials = [
  { href: 'mailto:khamwanisameer@gmail.com',                        icon: FiMail,     label: 'Email',    hover: 'hover:border-accent-500/50 hover:text-accent-400' },
  { href: 'https://www.linkedin.com/in/sameer-khamwani-413811278/', icon: FiLinkedin, label: 'LinkedIn', hover: 'hover:border-accent-500/50 hover:text-accent-400', external: true },
  { href: 'https://github.com/Sameer-Khamwani',                      icon: FiGithub,   label: 'GitHub',   hover: 'hover:border-stone-400/50 hover:text-stone-300', external: true },
]

export default function Footer() {
  return (
    <footer className="py-10 px-8 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">

        <p className="gradient-text font-bold text-base tracking-tight">Sameer Khamwani</p>

        <div className="flex items-center gap-2.5">
          {socials.map(s => (
            <a
              key={s.label}
              href={s.href}
              target={s.external ? '_blank' : undefined}
              rel={s.external ? 'noreferrer' : undefined}
              aria-label={s.label}
              className={`w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-stone-500 transition-all duration-200 ${s.hover}`}
            >
              <s.icon size={14} />
            </a>
          ))}
        </div>

        <p className="text-stone-600 text-xs">
          © {new Date().getFullYear()} Sameer Khamwani
        </p>

      </div>
    </footer>
  )
}
