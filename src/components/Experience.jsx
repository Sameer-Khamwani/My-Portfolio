import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiBriefcase, FiCalendar, FiArrowRight } from 'react-icons/fi'

const jobs = [
  {
    title: 'Mobile App Developer',
    company: 'Enorness (Pvt.) Ltd.',
    period: 'Oct 2025 – Present',
    type: 'Full-time',
    tools: ['TypeScript', 'Redux Toolkit', 'Axios', 'Native Modules', 'Git'],
    points: [
      'Architect cross-platform mobile apps from scratch in TypeScript, designing scalable folder structures and bridging native modules (Java/Kotlin & Obj-C/Swift) to unlock platform-specific capabilities such as camera, Bluetooth, and biometric authentication.',
      'Implement RESTful APIs using Axios with JWT/OAuth2 auth flows and RTK Query for server-state caching and automatic re-fetching, cutting redundant network calls by ~40% and improving perceived app responsiveness.',
      'Manage end-to-end release lifecycle — versioning, code signing, environment-specific builds, staged rollouts, and hotfix deployments — across Google Play Store and Apple App Store while maintaining high crash-free release stability.',
      'Lead technical discussions with product and backend teams to define API contracts, clarify requirements, and establish coding standards that keep the codebase consistent and onboarding-friendly.',
    ],
    current: true,
  },
  {
    title: 'React Native Developer',
    company: 'Meta Frolic Labs (Pvt.) Ltd.',
    period: 'Oct 2024 – Oct 2025',
    type: 'Full-time',
    tools: ['JSX / TSX', 'Redux', 'Socket.io', 'Firebase', 'REST APIs', 'Git'],
    points: [
      'Developed a reusable UI component library (modals, form inputs, navigators, loaders) in JSX/TSX, adopted across 6+ projects, enforcing consistent design patterns and reducing per-screen development time by ~30%.',
      'Optimized app performance by profiling render cycles, applying memoization (React.memo, useMemo, useCallback), and lazy-loading heavy screens, resulting in smoother navigation and reduced JS thread jank.',
      'Collaborated in Agile sprints — daily standups, code reviews, and API contract discussions — consistently delivering features on schedule across 2 simultaneous projects.',
    ],
    current: false,
  },
  {
    title: 'React Native Developer — Intern',
    company: 'Meta Frolic Labs (Pvt.) Ltd.',
    period: 'Jul 2024 – Sep 2024',
    type: 'Internship',
    tools: ['JavaScript', 'Git', 'Android Studio', 'Xcode'],
    points: [
      'Contributed to live production codebases by building UI screens with functional components and React hooks, handling form validation and navigation flows.',
      'Resolved Android (Gradle) and iOS (CocoaPods) build issues to unblock the team.',
    ],
    current: false,
  },
]

/* Animated timeline line that draws itself on scroll */
function TimelineLine() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <div ref={ref} className="absolute left-5 top-0 bottom-0 w-px overflow-hidden hidden md:block">
      <motion.div
        className="w-full h-full bg-gradient-to-b from-accent-500/70 via-accent-500/25 to-transparent origin-top"
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      />
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="py-32 px-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <span className="section-label">Work History</span>
          <div className="section-divider" />
          <h2 className="text-3xl sm:text-4xl font-bold">Experience</h2>
        </motion.div>

        <div className="relative">
          <TimelineLine />

          <div className="flex flex-col gap-8">
            {jobs.map((job, i) => {
              /* Alternate slide direction: even → left, odd → right */
              const xFrom = i % 2 === 0 ? -22 : 22
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: xFrom }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="relative md:pl-16"
                >
                  {/* Timeline dot */}
                  <div className="hidden md:block absolute left-0 top-8 w-10 text-center">
                    <div
                      className={`inline-block w-3 h-3 rounded-full border-2 ${
                        job.current
                          ? 'border-accent-400 bg-accent-400 shadow-md shadow-accent-400/50'
                          : 'border-stone-600 bg-stone-950'
                      }`}
                    />
                  </div>

                  {/* Card */}
                  <div className="card-border bg-stone-800/60 rounded-2xl p-7 hover:bg-stone-800/80 hover:shadow-xl hover:shadow-black/25 transition-all duration-300">

                    {/* Header row */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap mb-1.5">
                          <h3 className="font-bold text-white text-lg leading-snug">{job.title}</h3>
                          {job.current && (
                            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold tracking-wide uppercase">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-stone-400">
                          <FiBriefcase size={12} className="text-accent-400" />
                          <span className="font-medium">{job.company}</span>
                          <span className="text-stone-600">·</span>
                          <span className="text-stone-500">{job.type}</span>
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-xs text-stone-500 bg-stone-700/50 border border-white/8 px-3 py-1.5 rounded-full shrink-0 self-start font-medium">
                        <FiCalendar size={10} />
                        {job.period}
                      </div>
                    </div>

                    {/* Tool tags — bumped from text-[11px] to text-[12px] */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {job.tools.map(t => (
                        <span
                          key={t}
                          className="text-xs px-2.5 py-0.5 rounded-md bg-accent-500/10 text-accent-400 border border-accent-500/20 font-semibold"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Bullet points */}
                    <ul className="space-y-3">
                      {job.points.map((pt, j) => (
                        <li key={j} className="flex items-start gap-3 text-sm text-stone-300 leading-relaxed">
                          <FiArrowRight size={12} className="text-accent-500/60 mt-[4px] shrink-0" />
                          {pt}
                        </li>
                      ))}
                    </ul>

                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}
