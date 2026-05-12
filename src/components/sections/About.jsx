import FadeInView from '../motion/FadeInView'
import { profile } from '../../data/projects'
import { siteCopy } from '../../i18n/siteCopy'
import SoftwareLoop from '../ui/SoftwareLoop'

const About = ({ lang }) => {
  const copy = siteCopy?.[lang] ?? siteCopy.zh
  const paragraphs = profile.about?.[lang] ?? profile.about.zh

  return (
    <section id="about" className="section-shell py-16 sm:py-20 md:py-24 lg:py-28">
      <div className="mx-auto max-w-3xl">

        {/* Eyebrow + title */}
        <FadeInView>
          <p className={`eyebrow ${lang === 'zh' ? 'tracking-[0.14em]' : ''}`}>{copy.about.eyebrow}</p>
          <h2 className={`mt-4 font-display font-medium text-ink ${lang === 'zh' ? 'text-[1.85rem] leading-[1.22] tracking-normal sm:text-[2.1rem] md:text-[2.4rem]' : 'text-[1.75rem] leading-[1.1] tracking-display sm:text-[2rem] md:text-[2.3rem]'}`}>
            {copy.about.title}
          </h2>
        </FadeInView>

        {/* Body copy */}
        <FadeInView delay={0.08}>
          <div className="mt-8 space-y-5">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className={`text-sm text-ink/68 sm:text-[15px] md:text-base ${lang === 'zh' ? 'leading-8' : 'leading-7'}`}>
                {paragraph}
              </p>
            ))}
          </div>

          {/* Resume button */}
          <div className="mt-8">
            <a
              href={lang === 'zh' ? '/resumes/resume-cn.pdf' : '/resumes/resume-en.pdf'}
              download={lang === 'zh' ? 'resume-cn.pdf' : 'resume-en.pdf'}
              className={`ui-hover-lift inline-flex items-center justify-center rounded-full border border-ink/20 bg-white/60 px-6 py-3 text-sm text-ink/70 backdrop-blur-sm transition hover:border-ink/40 hover:bg-white/80 hover:text-ink active:scale-[0.98] ${lang === 'zh' ? 'tracking-[0.08em]' : 'tracking-[0.06em]'}`}
            >
              {copy.about.resume}
            </a>
          </div>

          {/* Software compact card */}
          <div className="mt-10 rounded-[1.6rem] border border-ink/8 bg-white/55 px-5 py-5 backdrop-blur-sm sm:px-6 sm:py-6">
            <p className={`mb-4 text-ink/42 ${lang === 'zh' ? 'text-sm tracking-[0.1em]' : 'text-xs uppercase tracking-[0.2em]'}`}>
              {copy.about.softwareTitle}
            </p>
            <SoftwareLoop
              items={[
                { id: 'coreldraw', label: 'CorelDRAW', icon: '/icons/tools/coreldraw.svg', fallback: 'CDR' },
                { id: 'photoshop', label: 'Photoshop', icon: '/icons/tools/photoshop.svg', fallback: 'Ps' },
                { id: 'blender', label: 'Blender', icon: '/icons/tools/blender.svg', fallback: 'Blender' },
                { id: 'capcut', label: 'CapCut', icon: '/icons/tools/capcut.svg', fallback: 'CapCut' },
                { id: 'illustrator', label: 'Illustrator', icon: '/icons/tools/illustrator.svg', fallback: 'Ai' },
                { id: 'chatgpt', label: 'ChatGPT', icon: '/icons/tools/chatgpt.svg', fallback: 'ChatGPT' },
                { id: 'gemini', label: 'Gemini', icon: '/icons/tools/gemini.svg', fallback: 'Gemini' },
                { id: 'claude', label: 'Claude', icon: '/icons/tools/claude.svg', fallback: 'Claude' },
              ]}
              primaryTag={copy.about.softwarePrimary}
              lang={lang}
              compact
            />
          </div>
        </FadeInView>

      </div>
    </section>
  )
}

export default About