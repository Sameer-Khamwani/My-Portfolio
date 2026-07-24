import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'

const NAV_LINKS = ['About', 'Skills', 'Experience', 'Projects', 'Contact']

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-stone-950/94 backdrop-blur-xl border-b border-white/[0.06] shadow-lg shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* Logo — full name */}
        <Link to="hero" smooth duration={600} className="cursor-pointer select-none group">
          <span className="font-bold text-base tracking-tight gradient-text">
            Sameer Khamwani
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-10 text-[13px] text-stone-400 tracking-wide">
          {NAV_LINKS.map(l => (
            <li key={l}>
              <Link
                to={l.toLowerCase()}
                smooth
                duration={650}
                spy
                activeClass="!text-accent-400"
                offset={-80}
                className="relative py-1 cursor-pointer hover:text-white transition-colors duration-200 group"
              >
                {l}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-accent-400 group-hover:w-full transition-all duration-300 ease-out" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] p-1.5 group"
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle navigation menu"
        >
          <span
            className="block w-5 h-[2px] rounded-full bg-stone-400 group-hover:bg-white transition-all duration-300"
            style={{ transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none' }}
          />
          <span
            className="block w-5 h-[2px] rounded-full bg-stone-400 group-hover:bg-white transition-all duration-300"
            style={{ opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="block w-5 h-[2px] rounded-full bg-stone-400 group-hover:bg-white transition-all duration-300"
            style={{ transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }}
          />
        </button>
      </div>

      {/* Mobile menu drawer */}
      <div
        className="md:hidden overflow-hidden transition-all duration-350 ease-in-out"
        style={{ maxHeight: menuOpen ? '300px' : '0', opacity: menuOpen ? 1 : 0 }}
      >
        <div className="bg-stone-950/98 border-t border-white/[0.06] px-8 py-5 backdrop-blur-xl">
          <ul className="flex flex-col">
            {NAV_LINKS.map(l => (
              <li key={l}>
                <Link
                  to={l.toLowerCase()}
                  smooth
                  duration={650}
                  offset={-80}
                  className="block py-3.5 text-stone-400 hover:text-accent-400 transition-colors cursor-pointer text-[15px] border-b border-white/[0.04] last:border-0"
                  onClick={() => setMenuOpen(false)}
                >
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.nav>
  )
}
