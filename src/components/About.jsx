import { motion } from 'framer-motion'
import { FiCode, FiSmartphone, FiUsers, FiAward } from 'react-icons/fi'

const stats = [
  { label: 'Projects Shipped',     value: '10+', icon: FiCode },
  { label: 'Apps on Stores',       value: '5+',  icon: FiSmartphone },
  { label: 'Agile Sprints',        value: '30+', icon: FiUsers },
  { label: 'Libraries Integrated', value: '20+', icon: FiAward },
]

/* Stagger for the three body paragraphs */
const paraContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const paraItem = {
  hidden: { opacity: 0, y: 14 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function About() {
  return (
    <section id="about" className="py-32 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="section-label">About Me</span>
            <div className="section-divider" />

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 leading-tight">
              Cross-platform development{' '}
              <span className="text-stone-500 font-normal">with a focus on reliability</span>
            </h2>

            {/* Staggered paragraphs */}
            <motion.div
              className="space-y-5 text-base"
              variants={paraContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <motion.p variants={paraItem} className="text-stone-300 leading-relaxed">
                A strong emphasis on{' '}
                <span className="text-white font-medium">clean, maintainable code</span>{' '}
                that scales — from reusable component libraries and real-time features to resilient media-upload pipelines for unstable networks.
              </motion.p>
              <motion.p variants={paraItem} className="text-stone-300 leading-relaxed">
                Ownership extends across the full development lifecycle: API contract design with backend teams, native module bridging on Android and iOS, and end-to-end distribution through{' '}
                <span className="text-accent-400 font-medium">Google Play Store and Apple App Store</span>.
              </motion.p>
              <motion.p variants={paraItem} className="text-stone-300 leading-relaxed">
                Committed to staying current with the React Native ecosystem, exploring emerging state-management patterns, and contributing to Agile workflows with a consistent focus on delivery quality.
              </motion.p>
            </motion.div>
          </motion.div>

          {/* Right: stat cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4 lg:mt-14"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.04, y: -4 }}
                className="card-border bg-stone-800/60 rounded-2xl p-7 transition-all duration-300 hover:shadow-xl hover:shadow-black/25 group cursor-default"
              >
                <stat.icon
                  size={18}
                  className="text-accent-400 mb-4 group-hover:text-accent-300 transition-colors"
                />
                <p className="text-3xl font-black text-white mb-1.5 tracking-tight">{stat.value}</p>
                <p className="text-stone-400 text-sm leading-snug font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
