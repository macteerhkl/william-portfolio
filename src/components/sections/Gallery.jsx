import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState, useEffect, useRef } from 'react'
import FadeInView from '../motion/FadeInView'
import { projects } from '../../i18n/generatedGalleryData'
import { projects as fallbackProjects } from '../../data/projects'
import FilterBar from '../ui/FilterBar'
import { siteCopy } from '../../i18n/siteCopy'

// 使用生成的数据，如果为空则使用 fallback
const galleryProjects = projects.length > 0 ? projects : fallbackProjects

// 固定的筛选按钮
const galleryFilters = [
  { id: 'all', label: { zh: '全部', en: 'All' } },
  { id: 'design', label: { zh: '已上传平面设计', en: 'Uploaded Design' } },
  { id: 'dynamic', label: { zh: '动态', en: 'Dynamic' } },
]

// 从 project 取封面 src，优先新路径，fallback 到旧路径
const getCoverSrc = (project) => {
  return project.coverSrc ?? project.thumb?.src ?? null
}

const getCoverFallback = (project) => {
  return project.thumb?.fallback ?? project.thumb?.src ?? null
}

const GalleryCard = ({ lang, project, index, onOpen }) => {
  const prefersReducedMotion = useReducedMotion()
  const title = project.title?.[lang] ?? project.title
  const summary = project.summary?.[lang] ?? project.summary
  const coverSrc = getCoverSrc(project)
  const coverFallback = getCoverFallback(project)
  const hasVideo = Boolean(project.previewVideo)
  const isFeatured = project.slug === 'motion-showcase'

  const [isInCenterView, setIsInCenterView] = useState(false)
  const cardRef = useRef(null)
  const videoRef = useRef(null)

  // 观察卡片是否在视口中央附近（严格检测）
  useEffect(() => {
    if (!cardRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInCenterView(entry.isIntersecting)
      },
      {
        threshold: 0.3,
        rootMargin: '-20% 0px -20% 0px'
      }
    )
    observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [])

  // 控制视频播放
  useEffect(() => {
    if (!videoRef.current) return
    if (isInCenterView && !prefersReducedMotion) {
      videoRef.current.play().catch(() => {})
    } else {
      videoRef.current.pause()
    }
  }, [isInCenterView, prefersReducedMotion])

  const handleClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    console.log('ProjectCard clicked:', project.id, project.title)
    onOpen(project)
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={`break-inside-avoid ${isFeatured ? 'mb-8 md:mb-10' : 'mb-6 md:mb-8'}`}
      style={isFeatured ? { columnSpan: 'all' } : {}}
    >
      <button
        type="button"
        onClick={handleClick}
        className="group w-full cursor-pointer text-left"
      >
        {/* 媒体区 */}
        <div
          className="relative overflow-hidden rounded-2xl bg-ink/5"
          style={{ maxHeight: isFeatured ? '600px' : '800px' }}
        >
          {hasVideo ? (
            <video
              ref={videoRef}
              src={project.previewVideo}
              muted
              loop
              playsInline
              preload="metadata"
              className="w-full h-auto object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : coverSrc ? (
            <motion.img
              src={coverSrc}
              alt={title}
              loading={index < 3 ? 'eager' : 'lazy'}
              decoding="async"
              onError={(e) => { if (coverFallback && e.target.src !== coverFallback) e.target.src = coverFallback }}
              animate={isInCenterView && !prefersReducedMotion ? {
                x: [-12, 12],
                scale: 1.06
              } : {
                x: 0,
                scale: 1
              }}
              transition={{
                x: { duration: 10, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' },
                scale: { duration: 0.6, ease: 'easeOut' }
              }}
              className="w-full h-auto object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
              style={{ maxHeight: isFeatured ? '600px' : '800px' }}
            />
          ) : (
            <div className="flex w-full aspect-square items-center justify-center">
              <span className={`text-ink/20 ${lang === 'zh' ? 'text-sm tracking-[0.1em]' : 'text-xs uppercase tracking-[0.2em]'}`}>
                {title}
              </span>
            </div>
          )}

          {/* hover 遮罩 */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 px-5 pb-5 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <p className={`text-white/80 ${lang === 'zh' ? 'text-sm leading-relaxed' : 'text-xs leading-relaxed'}`}>
              {summary}
            </p>
          </div>
        </div>

        {/* 标题区 — 极简 */}
        <div className="mt-4 px-1">
          <h3 className={`text-ink transition duration-300 group-hover:text-ink/70 ${isFeatured ? 'text-lg md:text-xl' : ''} ${lang === 'zh' ? 'text-base tracking-[0.02em]' : 'text-sm tracking-tight'}`}>
            {title}
          </h3>
        </div>
      </button>
    </motion.div>
  )
}

const Gallery = ({ lang, onOpen }) => {
  const [activeCategory, setActiveCategory] = useState('all')
  const prefersReducedMotion = useReducedMotion()
  const copy = siteCopy?.[lang] ?? siteCopy.zh

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return galleryProjects
    return galleryProjects.filter((p) => p.group === activeCategory)
  }, [activeCategory])

  const sortedProjects = useMemo(() => {
    return [...filteredProjects].sort((a, b) => {
      const aHasVideo = Boolean(a.previewVideo) || a.gallery?.some((item) => typeof item === 'object' && item.type === 'video')
      const bHasVideo = Boolean(b.previewVideo) || b.gallery?.some((item) => typeof item === 'object' && item.type === 'video')

      if (aHasVideo && !bHasVideo) return -1
      if (!aHasVideo && bHasVideo) return 1
      return 0
    })
  }, [filteredProjects])

  const localizedFilters = galleryFilters.map((f) => ({
    ...f,
    label: f.label?.[lang] ?? f.label,
  }))

  return (
    <section id="gallery" className="section-shell py-16 sm:py-20 md:py-24 lg:py-28">
      <FadeInView>
        <div className="flex flex-col gap-6 md:gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className={`eyebrow ${lang === 'zh' ? 'normal-case tracking-[0.14em]' : ''}`}>{copy.gallery.eyebrow}</p>
            <h2 className={`section-title max-w-2xl ${lang === 'zh' ? 'tracking-normal leading-[1.18]' : ''}`}>
              {copy.gallery.title}
            </h2>
          </div>
          <FilterBar categories={localizedFilters} active={activeCategory} onChange={setActiveCategory} />
        </div>
      </FadeInView>

      <div className="mt-10 sm:mt-12 columns-1 sm:columns-2 lg:columns-3 gap-6 md:gap-8 lg:gap-10">
        <AnimatePresence mode="popLayout">
          {sortedProjects.map((project, index) => (
            <GalleryCard key={project.id} lang={lang} project={project} index={index} onOpen={onOpen} />
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default Gallery
