import { motion } from 'framer-motion'
import { FiGithub, FiArrowRight, FiActivity, FiHeart, FiShield } from 'react-icons/fi'

const projects = [
  {
    name: 'Athletica',
    tagline: 'Community of Athletes',
    icon: FiActivity,
    stack: ['React Native', 'TypeScript', 'Redux Toolkit', 'Node.js', 'MongoDB', 'Socket.io', 'Google Maps'],
    points: [
      'Arena booking, event management, real-time group chat, and performance dashboards in a single mobile client.',
      'Google Maps API for venue discovery; RTK Query cache layer cut server round-trips by ~35%.',
    ],
    github: 'https://github.com/Sameer-Khamwani',
    hue: {
      icon:    'text-teal-400',
      iconBg:  'bg-teal-500/12',
      tagline: 'text-teal-400',
      tag:     'bg-teal-500/12 text-teal-300 border-teal-500/25',
      bullet:  'text-teal-400/60',
    },
  },
  {
    name: 'Family Parenting App',
    tagline: 'Connected Family Experiences',
    icon: FiHeart,
    stack: ['React Native', 'Redux', 'Socket.io', 'Vision Camera', 'AsyncStorage', 'REST APIs'],
    points: [
      'Dynamic family tree with node rendering, shared diary, real-time group chat, and in-app video recording.',
      'Offline-first persistence via AsyncStorage; Socket.io live chat with media sharing and read receipts.',
    ],
    github: 'https://github.com/Sameer-Khamwani',
    hue: {
      icon:    'text-sky-400',
      iconBg:  'bg-sky-500/12',
      tagline: 'text-sky-400',
      tag:     'bg-sky-500/12 text-sky-300 border-sky-500/25',
      bullet:  'text-sky-400/60',
    },
  },
  {
    name: 'Evidence Witness App',
    tagline: 'Legal Evidence Capture Platform',
    icon: FiShield,
    stack: ['React Native', 'Voice Recognition', 'Audio Recorder', 'Vision Camera', 'REST APIs'],
    points: [
      'Timestamped audio/video evidence capture with voice-to-text transcription via Speech Recognition API.',
      'Chunked multipart media upload pipeline with exponential-backoff retry for unstable network conditions.',
    ],
    github: 'https://github.com/Sameer-Khamwani',
    hue: {
      icon:    'text-emerald-400',
      iconBg:  'bg-emerald-500/12',
      tagline: 'text-emerald-400',
      tag:     'bg-emerald-500/12 text-emerald-300 border-emerald-500/25',
      bullet:  'text-emerald-400/60',
    },
  },
]

/* Spring transition for the hover lift */
const hoverSpring = { type: 'spring', stiffness: 300, damping: 20 }

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-950/6 to-transparent pointer-events-none" aria-hidden />

      <div className="max-w-6xl mx-auto relative">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">Featured Projects</h2>
          <p className="text-gray-400 text-base max-w-xl leading-relaxed">
            End-to-end production builds across mobile and web, each shipped to live environments.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              /* Spring-based hover lift */
              whileHover={{ y: -8 }}
              style={{ transition: 'none' }} // let framer-motion own the transform
              className="card-border bg-gray-800/60 rounded-2xl p-6 flex flex-col justify-between group hover:bg-gray-800/80 shadow-lg cursor-default"
            >
              <div>
                {/* Card top row */}
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${proj.hue.iconBg}`}>
                    <proj.icon size={18} className={proj.hue.icon} />
                  </div>
                  <motion.a
                    href={proj.github}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.15 }}
                    transition={hoverSpring}
                    className="w-9 h-9 rounded-xl bg-gray-700/70 border border-white/8 flex items-center justify-center text-gray-500 hover:text-white hover:bg-gray-600 transition-colors duration-200"
                    aria-label={`${proj.name} on GitHub`}
                  >
                    <FiGithub size={14} />
                  </motion.a>
                </div>

                <h3 className="font-bold text-white text-[15px] mb-1 leading-snug">{proj.name}</h3>
                <p className={`text-xs font-semibold mb-5 ${proj.hue.tagline}`}>{proj.tagline}</p>

                <ul className="space-y-3 mb-6">
                  {proj.points.map((pt, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-[13px] text-gray-300 leading-[1.75]">
                      <FiArrowRight size={11} className={`${proj.hue.bullet} mt-[3px] shrink-0`} />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack tags — bumped from text-[10px] to text-[11px] */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
                {proj.stack.map(t => (
                  <span key={t} className={`text-xs px-2 py-0.5 rounded-md border font-semibold ${proj.hue.tag}`}>
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
