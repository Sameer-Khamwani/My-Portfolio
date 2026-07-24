import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiDownload, FiArrowDown, FiUser } from 'react-icons/fi'
import { Link } from 'react-scroll'

/* Stagger container — children animate in sequence */
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-8 overflow-hidden"
    >
      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-accent-500/8 blur-[130px]" />
      </div>

      {/* Faint dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
        aria-hidden
      />

      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-8 items-center min-h-screen py-28 lg:py-0">

          {/* ── Left: text content ── */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="text-center lg:text-left"
          >
            {/* Availability badge */}
            <motion.div variants={item} className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-accent-500/30 bg-accent-500/10 text-xs text-accent-300 font-semibold tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              Open to new opportunities
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={item}
              className="font-black tracking-tight mb-5 text-white"
              style={{ fontSize: 'clamp(2.6rem, 6.5vw, 4.8rem)', lineHeight: '1.05' }}
            >
              Sameer<br />
              <span className="gradient-text">Khamwani</span>
            </motion.h1>

            {/* Role */}
            <motion.p variants={item} className="text-lg text-stone-300 font-medium mb-5 tracking-wide">
              React Native &amp; Full-Stack Developer
            </motion.p>

            {/* Tagline */}
            <motion.p variants={item} className="text-stone-400 max-w-[420px] mb-10 text-base leading-relaxed mx-auto lg:mx-0">
              Specialised in cross-platform mobile development and full-stack web engineering — with end-to-end ownership from architecture to App Store release.
            </motion.p>

            {/* CTA buttons */}
            <motion.div variants={item} className="flex flex-wrap items-center gap-3 mb-14 mt-6 justify-center lg:justify-start">
              <motion.a
                href="/resume.pdf"
                download
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="inline-flex items-center gap-2 px-7 py-3 bg-accent-500 text-stone-950 text-sm font-bold rounded-full hover:bg-accent-600 transition-colors duration-300 shadow-lg shadow-accent-500/20 hover:shadow-accent-500/35"
              >
                <FiDownload size={14} />
                Download CV
              </motion.a>
              <motion.a
                href="https://github.com/Sameer-Khamwani"
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="inline-flex items-center gap-2 px-7 py-3 border border-white/15 text-sm text-stone-300 rounded-full hover:border-accent-500/40 hover:text-white hover:bg-accent-500/8 transition-colors duration-300"
              >
                <FiGithub size={14} />
                GitHub
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/sameer-khamwani-413811278/"
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="inline-flex items-center gap-2 px-7 py-3 border border-white/15 text-sm text-stone-300 rounded-full hover:border-accent-500/40 hover:text-white hover:bg-accent-500/6 transition-colors duration-300"
              >
                <FiLinkedin size={14} />
                LinkedIn
              </motion.a>
            </motion.div>

            {/* Scroll cue */}
            <motion.div variants={item} className="flex justify-center lg:justify-start">
              <Link to="about" smooth duration={700} offset={-80} className="cursor-pointer inline-flex flex-col items-center lg:items-start gap-1.5 text-stone-600 hover:text-accent-500 transition-colors group">
                <span className="text-xs tracking-[0.22em] uppercase font-semibold">Scroll down</span>
                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                >
                  <FiArrowDown size={15} />
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>

          {/* ── Right: profile picture ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Outer soft glow */}
              <div className="absolute -inset-6 rounded-full bg-accent-500/8 blur-2xl animate-pulse-teal pointer-events-none" />

              {/* Static orbit ring */}
              <div className="absolute -inset-4 rounded-full border border-dashed border-accent-500/20" />
              <div className="absolute -inset-8 rounded-full border border-accent-500/10" />

              {/* Profile image */}
              <div className="profile-ring relative w-[270px] h-[270px] lg:w-[320px] lg:h-[320px] rounded-full overflow-hidden bg-stone-800">
                <img
                  src="/profile.png"
                  alt="Sameer Khamwani"
                  className="w-full h-full object-cover"
                  onError={e => {
                    e.currentTarget.style.display = 'none'
                    e.currentTarget.nextElementSibling.style.display = 'flex'
                  }}
                />
                {/* Placeholder */}
                <div className="absolute inset-0 hidden flex-col items-center justify-center bg-gradient-to-br from-stone-700 to-stone-800">
                  <FiUser size={58} className="text-stone-500 mb-3" />
                  <p className="text-stone-500 text-xs font-medium tracking-widest uppercase">Profile Photo</p>
                  <p className="text-stone-600 text-[10px] mt-1">Add profile.jpg to /public</p>
                </div>
              </div>

              {/* Floating stat — Years */}
              {/* <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                  className="absolute -right-4 top-10 bg-gray-800/95 backdrop-blur-sm border border-white/10 rounded-2xl px-4 py-2.5 shadow-xl"
                >
                  <p className="text-teal-400 font-bold text-lg leading-none">1.5+</p>
                  <p className="text-gray-400 text-[11px] mt-0.5 font-medium">Years Exp.</p>
                </motion.div>
              </motion.div> */}

              {/* Floating stat — Projects */}
              {/* <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1, duration: 0.5 }}
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 0.8 }}
                  className="absolute -left-4 bottom-16 bg-gray-800/95 backdrop-blur-sm border border-white/10 rounded-2xl px-4 py-2.5 shadow-xl"
                >
                  <p className="text-sky-400 font-bold text-lg leading-none">10+</p>
                  <p className="text-gray-400 text-[11px] mt-0.5 font-medium">Projects</p>
                </motion.div>
              </motion.div> */}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
