import { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion, useAnimation } from 'framer-motion'
import { languages, siteCopy } from '../../i18n/siteCopy'

const LockIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
)

const Navbar = ({ lang, setLang, onOpenContact }) => {
  const prefersReducedMotion = useReducedMotion()
  const compactMotion = typeof window !== 'undefined' && window.innerWidth < 768
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('#gallery')
  const [sliderStyle, setSliderStyle] = useState({ left: 0, width: 0, opacity: 0 })
  const navRef = useRef(null)
  const itemRefs = useRef({})
  const lockControls = useAnimation()
  const copy = siteCopy?.[lang] ?? siteCopy.zh
  const navCopy = copy.nav ?? siteCopy.zh.nav

  const navItems = [
    { label: navCopy.gallery, href: '#gallery' },
    { label: navCopy.about, href: '#about' },
    { label: navCopy.experience, href: '#experience' },
    { label: navCopy.library, href: '#/library' },
    { label: navCopy.tutorials, href: '#/tutorials' },
    { label: navCopy.secretTools, href: '#/super-tools', hasLock: true },
  ]

  const handleLockShake = () => {
    if (prefersReducedMotion) return
    lockControls.start({
      rotate: [0, -10, 8, -4, 0],
      transition: { duration: 0.5, ease: 'easeInOut' },
    })
  }

  // 测量 active item 位置，更新滑块
  useEffect(() => {
    const activeEl = itemRefs.current[activeNav]
    const navEl = navRef.current
    if (!activeEl || !navEl) return
    const navRect = navEl.getBoundingClientRect()
    const itemRect = activeEl.getBoundingClientRect()
    setSliderStyle({
      left: itemRect.left - navRect.left + navEl.scrollLeft,
      width: itemRect.width,
      opacity: 1,
    })
  }, [activeNav, lang])

  // 监听页面滚动，更新当前激活的导航项
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['gallery', 'about', 'experience', 'contact']
      const scrollPosition = window.scrollY + 200
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveNav(`#${section}`)
            return
          }
        }
      }
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const controls = (
    <div className="flex items-center gap-2 sm:gap-3">
      <div className="flex rounded-full border border-ink/10 bg-white/55 p-1">
        {languages.map((item) => {
          const active = item.id === lang
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setLang(item.id)}
              className={`ui-hover-lift rounded-full px-3 py-1.5 text-[11px] transition sm:text-xs ${
                active ? 'bg-ink text-white' : 'text-ink/55 hover:text-ink'
              } ${lang === 'zh' ? 'tracking-[0.08em]' : 'uppercase tracking-[0.16em]'}`}
            >
              {item.label}
            </button>
          )
        })}
      </div>
      <button
        type="button"
        onClick={onOpenContact}
        className={`ui-hover-lift shrink-0 rounded-full border border-ink/10 px-4 py-2 text-ink transition hover:border-ink/20 ${lang === 'zh' ? 'text-sm tracking-[0.08em]' : 'text-xs uppercase tracking-[0.18em]'}`}
      >
        {copy.nav.cta}
      </button>
    </div>
  )

  return (
    <motion.header
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : compactMotion ? -12 : -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: compactMotion ? 0.45 : 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40"
    >
      <div className="section-shell pt-4 md:pt-6">
        <div className="glass-panel rounded-[1.75rem] px-4 py-3 shadow-soft sm:px-5 md:rounded-full md:px-6">

          {/* Mobile layout */}
          <div className="flex items-center justify-between gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              className={`ui-hover-lift rounded-full border border-ink/10 bg-white/55 px-3.5 py-2 text-ink/70 transition hover:border-ink/20 hover:text-ink ${lang === 'zh' ? 'text-sm tracking-[0.08em]' : 'text-xs uppercase tracking-[0.16em]'}`}
            >
              {mobileNavOpen ? '✕' : '☰'}
            </button>
            {controls}
          </div>

          {/* Mobile nav */}
          {mobileNavOpen && (
            <nav className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:hidden">
              {navItems.map((item) => {
                const isActive = activeNav === item.href
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveNav(item.href)
                      setMobileNavOpen(false)
                      if (item.hasLock) handleLockShake()
                    }}
                    className={`ui-hover-lift rounded-full border px-3 py-2 text-center transition ${
                      isActive
                        ? 'border-ink/15 bg-white/70 text-ink shadow-sm backdrop-blur-sm'
                        : 'border-ink/8 bg-white/50 text-ink/65 hover:border-ink/20 hover:text-ink'
                    } ${lang === 'zh' ? 'text-sm tracking-[0.08em]' : 'text-[11px] uppercase tracking-[0.12em] sm:text-xs'}`}
                  >
                    {item.hasLock && (
                      <motion.span
                        animate={lockControls}
                        className="inline-block"
                        style={{ display: 'inline-block', marginRight: '0.35rem' }}
                      >
                        <LockIcon className="inline-block h-3.5 w-3.5" />
                      </motion.span>
                    )}
                    {item.label}
                  </a>
                )
              })}
            </nav>
          )}

          {/* Desktop nav */}
          <div className="hidden md:flex md:items-center md:justify-between md:gap-3 lg:gap-6">
            <nav ref={navRef} className="relative flex min-w-0 flex-1 items-center gap-3 overflow-x-auto scrollbar-hide lg:gap-5">
              {/* 独立滑块，不参与文字布局，通过 DOM 测量定位 */}
              <motion.div
                className="nav-glass-slider pointer-events-none absolute top-0 z-0"
                style={{ height: '100%' }}
                animate={{
                  left: sliderStyle.left,
                  width: sliderStyle.width,
                  opacity: sliderStyle.opacity,
                }}
                transition={prefersReducedMotion ? { duration: 0 } : {
                  left: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
                  width: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.2 },
                }}
              />

              {navItems.map((item) => {
                const isActive = activeNav === item.href
                return (
                  <a
                    key={item.href}
                    ref={(el) => { itemRefs.current[item.href] = el }}
                    href={item.href}
                    onClick={() => {
                      setActiveNav(item.href)
                      if (item.hasLock) handleLockShake()
                    }}
                    className={`relative z-10 shrink-0 whitespace-nowrap px-3 py-2 transition-colors duration-300 lg:px-4 ${
                      isActive ? 'text-ink' : 'text-ink/65 hover:text-ink/80'
                    } ${lang === 'zh' ? 'text-sm tracking-[0.1em]' : 'text-[12px] uppercase tracking-[0.08em] lg:text-[13px]'}`}
                    style={{ WebkitTapHighlightColor: 'transparent' }}
                  >
                    {item.hasLock && (
                      <motion.span
                        animate={lockControls}
                        className="inline-block"
                        style={{ display: 'inline-block', marginRight: '0.35rem', verticalAlign: 'middle' }}
                      >
                        <LockIcon className="inline-block h-[14px] w-[14px] lg:h-4 lg:w-4" />
                      </motion.span>
                    )}
                    {item.label}
                  </a>
                )
              })}
            </nav>

            <div className="shrink-0">{controls}</div>
          </div>

        </div>
      </div>
    </motion.header>
  )
}

export default Navbar
