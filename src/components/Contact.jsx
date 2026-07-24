import { motion } from 'framer-motion'
import { FiMail, FiGithub, FiLinkedin, FiArrowRight, FiSend } from 'react-icons/fi'

const contactLinks = [
  {
    label: 'Email',
    value: 'khamwanisameer@gmail.com',
    href: 'mailto:khamwanisameer@gmail.com',
    icon: FiMail,
    hue: { icon: 'bg-accent-500/12 text-accent-400', border: 'border-accent-500/20', hover: 'hover:border-accent-500/50 hover:bg-accent-500/8' },
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'sameer-khamwani-413811278',
    href: 'https://www.linkedin.com/in/sameer-khamwani-413811278/',
    icon: FiLinkedin,
    hue: { icon: 'bg-accent-500/12 text-accent-400', border: 'border-accent-500/20', hover: 'hover:border-accent-500/50 hover:bg-accent-500/6' },
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/Sameer-Khamwani',
    href: 'https://github.com/Sameer-Khamwani',
    icon: FiGithub,
    hue: { icon: 'bg-stone-600/30 text-stone-300', border: 'border-stone-500/25', hover: 'hover:border-stone-400/45 hover:bg-stone-700/40' },
    external: true,
  },
]

/* Stagger for contact link rows */
const linkContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const linkItem = {
  hidden: { opacity: 0, y: 14 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <span className="section-label">Get in touch</span>
          <div className="section-divider" />
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Available for New Opportunities</h2>
          <p className="text-stone-400 text-base max-w-lg leading-relaxed">
            Open to full-time roles, freelance engagements, and technical collaborations. All enquiries are reviewed and responded to promptly.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">

          {/* Left — spans 3 cols */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <motion.a
              href="mailto:khamwanisameer@gmail.com"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-accent-500 text-stone-950 text-sm font-bold rounded-full hover:bg-accent-600 transition-colors duration-300 shadow-lg shadow-accent-500/20 hover:shadow-accent-500/35 mb-10"
            >
              <FiSend size={14} />
              Send a message
            </motion.a>

            {/* Staggered contact link rows */}
            <motion.div
              className="space-y-3"
              variants={linkContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {contactLinks.map(link => (
                <motion.a
                  key={link.label}
                  variants={linkItem}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer' : undefined}
                  className={`flex items-center gap-4 p-4 rounded-2xl border ${link.hue.border} bg-stone-800/50 ${link.hue.hover} transition-all duration-300 group`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${link.hue.icon}`}>
                    <link.icon size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-stone-500 font-bold uppercase tracking-[0.18em] mb-0.5">{link.label}</p>
                    <p className="text-sm text-stone-300 group-hover:text-white transition-colors truncate font-medium">{link.value}</p>
                  </div>
                  <FiArrowRight
                    size={13}
                    className="text-stone-600 group-hover:text-stone-400 group-hover:translate-x-1 transition-all duration-200 shrink-0"
                  />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — availability card, spans 2 cols */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="card-border bg-stone-800/60 rounded-2xl p-8">
              <div className="flex items-center gap-2.5 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-sm font-semibold">Available now</span>
              </div>

              <h3 className="text-lg font-bold text-white mb-3 leading-snug">
                Open to full-time roles &amp; freelance
              </h3>
              <p className="text-stone-400 text-sm leading-relaxed mb-6">
                Based in <span className="text-stone-200 font-medium">Karachi, Pakistan</span>. Open to remote positions worldwide and on-site opportunities in major tech hubs.
              </p>

              <div className="space-y-3">
                {['Mobile App Development', 'React Native Consulting', 'Full-Stack Projects'].map(item => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-stone-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-400 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
