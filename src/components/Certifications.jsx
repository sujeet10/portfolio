import { certifications, profile } from '../data'
import { ArrowIcon, BadgeIcon } from './Icons'
import Section from './Section'

const Certifications = () => (
  <Section id="certifications" eyebrow="Certifications" title="Certified and still learning" tinted>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {certifications.map((c) => (
        <div
          key={c.name}
          className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <span className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400">
            <BadgeIcon />
          </span>
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">{c.name}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{c.issuer}</p>
          </div>
        </div>
      ))}
    </div>
    <a
      href={profile.trailhead}
      target="_blank"
      rel="noreferrer"
      className="mt-8 inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      View my Trailhead profile <ArrowIcon width={16} height={16} />
    </a>
  </Section>
)

export default Certifications
