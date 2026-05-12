import { useState } from 'react'
import { profile } from '../../data/projects'
import { siteCopy } from '../../i18n/siteCopy'
import BossZhipinDrawer from '../ui/BossZhipinDrawer'

const Footer = ({ lang }) => {
  const [bossDrawerOpen, setBossDrawerOpen] = useState(false)
  const copy = siteCopy?.[lang] ?? siteCopy.zh
  const name = profile.name?.[lang] ?? profile.name.zh

  return (
    <>
      <footer className="section-shell pb-8 pt-12 sm:pb-10 sm:pt-14 md:pb-14">
        <div className="flex flex-col gap-4 border-t border-ink/10 pt-6 text-sm text-ink/48 md:flex-row md:items-start md:justify-between">
          <div className={`max-w-lg ${lang === 'zh' ? 'leading-7' : 'leading-6'}`}>
            <p className="text-[13px] sm:text-sm">
              © 2026 {name}
            </p>
            <p className="mt-2 text-[13px] sm:text-sm">
              {copy.footer.credit}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-ink/72 sm:gap-4">
            <span className={`text-ink/72 ${lang === 'zh' ? 'text-sm tracking-[0.08em]' : 'text-[11px] uppercase tracking-[0.14em] sm:text-xs sm:tracking-[0.18em]'}`}>
              {copy.footer.altContact}
            </span>
            <button
              type="button"
              onClick={() => setBossDrawerOpen(true)}
              className={`ui-hover-lift rounded-full border border-ink/10 bg-white/55 px-4 py-2 text-ink/72 transition hover:border-ink/22 hover:bg-white/75 hover:text-ink ${lang === 'zh' ? 'text-xs tracking-[0.08em]' : 'text-[11px] uppercase tracking-[0.14em]'}`}
            >
              {lang === 'zh' ? 'BOSS直聘' : 'BOSS Zhipin'}
            </button>
            <a
              href="https://wa.me/31613436264"
              aria-label="WhatsApp"
              className="ui-hover-lift inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-ink/72 transition hover:border-ink/22 hover:text-ink"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-current">
                <path d="M19.05 4.94A9.9 9.9 0 0 0 12.02 2C6.53 2 2.06 6.46 2.06 11.96c0 1.76.46 3.47 1.33 4.97L2 22l5.2-1.36a9.9 9.9 0 0 0 4.81 1.23h.01c5.49 0 9.96-4.46 9.96-9.96 0-2.66-1.04-5.16-2.93-6.97ZM12.02 20.2h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.09.81.82-3.01-.2-.31a8.18 8.18 0 0 1-1.26-4.4c0-4.54 3.69-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.17 8.17 0 0 1 2.4 5.82c0 4.54-3.69 8.23-8.23 8.23Zm4.52-6.17c-.25-.13-1.46-.72-1.69-.8-.23-.08-.4-.13-.57.13-.17.25-.66.8-.81.96-.15.17-.3.19-.55.06-.25-.13-1.08-.4-2.05-1.27-.76-.68-1.28-1.53-1.43-1.79-.15-.25-.02-.39.11-.52.12-.12.25-.3.38-.45.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.88-.21-.5-.42-.43-.57-.44l-.49-.01c-.17 0-.45.06-.68.32-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.61c.13.17 1.76 2.69 4.27 3.77.6.26 1.07.42 1.43.54.6.19 1.14.16 1.57.1.48-.07 1.46-.6 1.67-1.19.21-.59.21-1.1.15-1.2-.06-.1-.23-.16-.49-.29Z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>

      <BossZhipinDrawer isOpen={bossDrawerOpen} onClose={() => setBossDrawerOpen(false)} lang={lang} />
    </>
  )
}

export default Footer
