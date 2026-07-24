import { motion } from 'framer-motion'
import { FiSmartphone, FiBox, FiServer, FiDatabase, FiZap, FiTool } from 'react-icons/fi'

const skillGroups = [
  {
    category: 'Mobile',
    icon: FiSmartphone,
    hue: { bg: 'bg-accent-500/12', icon: 'text-accent-400', tag: 'bg-accent-500/12 text-accent-300 border-accent-500/25' },
    items: ['React Native', 'TypeScript', 'Android', 'iOS', 'Expo', 'Native Modules'],
  },
  {
    category: 'State Management',
    icon: FiBox,
    hue: { bg: 'bg-accent-500/12', icon: 'text-accent-400', tag: 'bg-accent-500/12 text-accent-300 border-accent-500/25' },
    items: ['Redux', 'Redux Toolkit', 'RTK Query', 'Context API'],
  },
  {
    category: 'Backend',
    icon: FiServer,
    hue: { bg: 'bg-accent-500/12', icon: 'text-accent-400', tag: 'bg-accent-500/12 text-accent-300 border-accent-500/25' },
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT / OAuth2'],
  },
  {
    category: 'Database',
    icon: FiDatabase,
    hue: { bg: 'bg-accent-500/12', icon: 'text-accent-400', tag: 'bg-accent-500/12 text-accent-300 border-accent-500/25' },
    items: ['MongoDB', 'Firebase', 'AsyncStorage', 'Google Maps API', 'Agora SDK'],
  },
  {
    category: 'Real-Time',
    icon: FiZap,
    hue: { bg: 'bg-accent-500/12', icon: 'text-accent-400', tag: 'bg-accent-500/12 text-accent-300 border-accent-500/25' },
    items: ['Socket.io', 'WebSockets'],
  },
  {
    category: 'Tools',
    icon: FiTool,
    hue: { bg: 'bg-accent-500/12', icon: 'text-accent-400', tag: 'bg-accent-500/12 text-accent-300 border-accent-500/25' },
    items: ['Git', 'GitHub', 'Postman', 'Android Studio', 'Xcode', 'VS Code'],
  },
]

/* Stagger container for skill tags inside each card */
const tagContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}
const tagItem = {
  hidden: { opacity: 0, scale: 0.85 },
  show:   { opacity: 1, scale: 1, transition: { duration: 0.3, ease: 'easeOut' } },
}

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-8 relative">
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
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">Skills &amp; Technologies</h2>
          <p className="text-stone-400 text-base max-w-xl leading-relaxed">
            A practical toolkit built through production work — spanning mobile, web, backend, and infrastructure.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="card-border bg-stone-800/60 rounded-2xl p-7 transition-all duration-300 hover:shadow-xl hover:shadow-black/25 cursor-default"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${group.hue.bg}`}>
                  <group.icon size={17} className={group.hue.icon} />
                </div>
                {/* Fixed: bumped from text-[13px] to text-sm (14px) */}
                <h3 className="font-semibold text-stone-200 text-sm tracking-wide">{group.category}</h3>
              </div>

              {/* Skill tags — staggered into view */}
              <motion.div
                className="flex flex-wrap gap-2"
                variants={tagContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                {group.items.map(item => (
                  <motion.span
                    key={item}
                    variants={tagItem}
                    /* Fixed: bumped from text-[11px] to text-[12px] */
                    className={`text-xs px-2.5 py-1 rounded-lg border font-medium ${group.hue.tag}`}
                  >
                    {item}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
