import { useContent } from '../useContent'
import { tone } from '../palette'
import { ArrowIcon, BadgeIcon } from './Icons'
import Section from './Section'

const Certifications = () => {
  const { certifications, profile } = useContent()
  return (
    <Section id="certifications" eyebrow="Certifications" title="Certified and still learning" tinted>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => {
          const t = tone(c.color, i)
          return (
            <div
              key={c.name}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
            >
              <span className={`flex h-14 w-14 flex-none items-center justify-center rounded-2xl bg-gradient-to-br ${t.gradient} text-white shadow-md`}>
                <BadgeIcon width={26} height={26} />
              </span>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">{c.name}</p>
                <p className={`text-sm font-medium ${t.text}`}>{c.issuer}</p>
              </div>
            </div>
          )
        })}
      </div>
      <a
        href={profile.trailhead}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-sky-500/25 transition hover:-translate-y-0.5"
      >
        View my Trailhead profile <ArrowIcon width={16} height={16} />
      </a>
    </Section>
  )
}

export default Certifications
