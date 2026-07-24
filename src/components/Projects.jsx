import { motion } from 'framer-motion'
import { FiGithub, FiArrowRight, FiActivity, FiVideo, FiShield } from 'react-icons/fi'

const projects = [
  {
    name: 'Athletica',
    tagline: 'Community of Athletes',
    icon: FiActivity,
    stack: ['React Native', 'TypeScript', 'Redux Toolkit', 'Node.js', 'MongoDB', 'Socket.io', 'Google Maps API'],
    points: [
      'Built mobile client with arena booking, event management, live group chat, and performance tracking dashboards.',
      'Configured Google Maps API for geolocation-based venue discovery; managed global state with RTK Query for efficient API caching.',
    ],
    github: 'https://github.com/Sameer-Khamwani',
    hue: {
      icon:    'text-accent-400',
      iconBg:  'bg-accent-500/12',
      tagline: 'text-accent-400',
      tag:     'bg-accent-500/12 text-accent-300 border-accent-500/25',
      bullet:  'text-accent-400/60',
    },
  },
  {
    name: 'Medical Appointment App',
    tagline: 'Telehealth Video Consultations',
    icon: FiVideo,
    stack: ['React Native', 'TypeScript', 'Agora SDK', 'React Navigation'],
    points: [
      'Integrated Agora RTC engine for low-latency peer-to-peer audio/video calls on Android and iOS, with channel-based session management and token authentication.',
      'Built a full call UI (mute, speaker toggle, camera switch, picture-in-picture local video) and managed the engine lifecycle inside React hooks to prevent memory leaks.',
    ],
    github: 'https://github.com/Sameer-Khamwani',
    hue: {
      icon:    'text-accent-400',
      iconBg:  'bg-accent-500/12',
      tagline: 'text-accent-400',
      tag:     'bg-accent-500/12 text-accent-300 border-accent-500/25',
      bullet:  'text-accent-400/60',
    },
  },
  {
    name: 'Evidence Witness App',
    tagline: 'Legal Evidence Capture Platform',
    icon: FiShield,
    stack: ['React Native', 'Voice Recognition API', 'Vision Camera', 'REST APIs'],
    points: [
      'Engineered audio/video evidence capture with timestamped uploads and voice-to-text transcription.',
      'Built a chunked multipart upload pipeline with retry logic, plus geolocation tagging and timestamped evidence metadata.',
    ],
    github: 'https://github.com/Sameer-Khamwani',
    hue: {
      icon:    'text-accent-400',
      iconBg:  'bg-accent-500/12',
      tagline: 'text-accent-400',
      tag:     'bg-accent-500/12 text-accent-300 border-accent-500/25',
      bullet:  'text-accent-400/60',
    },
  },
]

/* Spring transition for the hover lift */
const hoverSpring = { type: 'spring', stiffness: 300, damping: 20 }

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-500/5 to-transparent pointer-events-none" aria-hidden />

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
          <p className="text-stone-400 text-base max-w-xl leading-relaxed">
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
              className="card-border bg-stone-800/60 rounded-2xl p-7 flex flex-col justify-between group hover:bg-stone-800/80 shadow-lg hover:shadow-xl hover:shadow-black/25 transition-all duration-300 cursor-default"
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
                    whileTap={{ scale: 0.92 }}
                    transition={hoverSpring}
                    className="w-9 h-9 rounded-xl bg-stone-700/70 border border-white/8 flex items-center justify-center text-stone-500 hover:text-white hover:bg-stone-600 transition-colors duration-200"
                    aria-label={`${proj.name} on GitHub`}
                  >
                    <FiGithub size={14} />
                  </motion.a>
                </div>

                <h3 className="font-bold text-white text-[15px] mb-1 leading-snug">{proj.name}</h3>
                <p className={`text-xs font-semibold mb-5 ${proj.hue.tagline}`}>{proj.tagline}</p>

                <ul className="space-y-3 mb-6">
                  {proj.points.map((pt, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-[13px] text-stone-300 leading-[1.75]">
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
