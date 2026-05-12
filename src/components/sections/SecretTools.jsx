import { useMemo, useState } from 'react'
import FadeInView from '../motion/FadeInView'
import { accessPhrase, toolGroups } from '../../data/tools'
import { siteCopy } from '../../i18n/siteCopy'

// For real access control, move verification to a Vercel API or Cloudflare Worker and return temporary private-storage download URLs.
const SecretTools = ({ lang }) => {
  const [phrase, setPhrase] = useState('')
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [showError, setShowError] = useState(false)
  const copy = siteCopy?.[lang] ?? siteCopy.zh
  const sectionCopy = copy.secretTools ?? siteCopy.zh.secretTools

  const localizedGroups = useMemo(
    () =>
      toolGroups.map((group) => ({
        ...group,
        title: group.title?.[lang] ?? group.title?.zh ?? group.title?.en ?? '',
        items: group.items.map((tool) => ({
          ...tool,
          description: tool.description?.[lang] ?? tool.description?.zh ?? tool.description?.en ?? '',
          system: tool.system?.[lang] ?? tool.system?.zh ?? tool.system?.en ?? '',
        })),
      })),
    [lang],
  )

  const handleSubmit = (event) => {
    event.preventDefault()

    if (phrase.trim() === accessPhrase) {
      setIsUnlocked(true)
      setShowError(false)
      return
    }

    setIsUnlocked(false)
    setShowError(true)
  }

  return (
    <section id="secret-tools" className="section-shell py-16 sm:py-20 md:py-24 lg:py-28">
      <FadeInView>
        <div className="flex flex-col gap-5 md:gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className={`eyebrow ${lang === 'zh' ? 'normal-case tracking-[0.14em]' : ''}`}>{sectionCopy.eyebrow}</p>
            <h2 className={`section-title ${lang === 'zh' ? 'tracking-normal leading-[1.18]' : ''}`}>{sectionCopy.title}</h2>
          </div>
          <p className={`section-copy max-w-xl ${lang === 'zh' ? 'leading-8' : ''}`}>{sectionCopy.intro}</p>
        </div>
      </FadeInView>

      <FadeInView delay={0.08}>
        <div className="mt-10 rounded-[1.75rem] border border-white/60 bg-white/70 p-6 shadow-soft backdrop-blur-xl sm:mt-12 sm:p-7 md:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className={`text-ink/75 ${lang === 'zh' ? 'text-sm tracking-[0.08em]' : 'text-xs uppercase tracking-[0.18em]'}`}>
              {sectionCopy.prompt}
            </label>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                type="password"
                value={phrase}
                onChange={(event) => setPhrase(event.target.value)}
                placeholder={sectionCopy.placeholder}
                className={`min-h-[3rem] w-full rounded-full border border-ink/12 bg-white/75 px-5 text-ink outline-none transition placeholder:text-ink/30 focus:border-ink/28 focus:bg-white ${lang === 'zh' ? 'text-sm tracking-[0.06em]' : 'text-sm'}`}
              />
              <button
                type="submit"
                className={`ui-hover-lift inline-flex min-h-[3rem] items-center justify-center rounded-full bg-ink px-6 text-white transition hover:opacity-90 active:scale-[0.98] sm:min-w-[7.5rem] ${lang === 'zh' ? 'text-sm tracking-[0.08em]' : 'text-xs uppercase tracking-[0.18em]'}`}
              >
                {sectionCopy.submit}
              </button>
            </div>
            {showError ? <p className="text-sm text-ink/60">{sectionCopy.error}</p> : null}
          </form>
        </div>
      </FadeInView>

      {isUnlocked ? (
        <FadeInView delay={0.12}>
          <div className="mt-8 sm:mt-10">
            <p className={`mb-5 text-ink/55 ${lang === 'zh' ? 'text-sm tracking-[0.08em]' : 'text-xs uppercase tracking-[0.18em]'}`}>
              {sectionCopy.unlocked}
            </p>
            <div className="grid gap-4 xl:grid-cols-3">
              {localizedGroups.map((group) => (
                <section
                  key={group.id}
                  className="rounded-[1.5rem] border border-white/60 bg-white/70 p-5 shadow-soft backdrop-blur-xl md:p-6"
                >
                  <h3 className={`font-display text-xl text-ink ${lang === 'zh' ? 'tracking-normal leading-[1.18]' : 'tracking-display'}`}>
                    {group.title}
                  </h3>
                  <div className="mt-4 space-y-4">
                    {group.items.map((tool) => (
                      <article key={tool.id} className="rounded-[1.25rem] border border-ink/8 bg-white/55 p-4">
                        <div className="space-y-3">
                          <div>
                            <h4 className={`text-base text-ink ${lang === 'zh' ? 'tracking-[0.04em]' : 'tracking-[0.02em]'}`}>{tool.name}</h4>
                            <p className={`mt-2 text-sm text-ink/60 ${lang === 'zh' ? 'leading-7' : 'leading-6'}`}>{tool.description}</p>
                          </div>
                          <dl className="space-y-2 text-sm text-ink/60">
                            <div className="flex items-center justify-between gap-4 border-t border-ink/8 pt-3">
                              <dt className={lang === 'zh' ? 'tracking-[0.08em] text-ink/40' : 'uppercase tracking-[0.16em] text-ink/40'}>{sectionCopy.version}</dt>
                              <dd className="text-right text-ink/72">{tool.version}</dd>
                            </div>
                            <div className="flex items-center justify-between gap-4">
                              <dt className={lang === 'zh' ? 'tracking-[0.08em] text-ink/40' : 'uppercase tracking-[0.16em] text-ink/40'}>{sectionCopy.size}</dt>
                              <dd className="text-right text-ink/72">{tool.size}</dd>
                            </div>
                            <div className="flex items-center justify-between gap-4">
                              <dt className={lang === 'zh' ? 'tracking-[0.08em] text-ink/40' : 'uppercase tracking-[0.16em] text-ink/40'}>{sectionCopy.system}</dt>
                              <dd className="text-right text-ink/72">{tool.system}</dd>
                            </div>
                          </dl>
                          <a
                            href={tool.downloadUrl}
                            download
                            className={`ui-hover-lift inline-flex min-h-[2.75rem] items-center justify-center rounded-full border border-ink/14 bg-white/65 px-5 text-ink/72 transition hover:border-ink/28 hover:bg-white hover:text-ink active:scale-[0.98] ${lang === 'zh' ? 'text-sm tracking-[0.08em]' : 'text-xs uppercase tracking-[0.18em]'}`}
                          >
                            {sectionCopy.download}
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </FadeInView>
      ) : null}
    </section>
  )
}

export default SecretTools
