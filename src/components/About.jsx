import { useContent } from '../useContent'
import { tone } from '../palette'
import Section from './Section'

const About = () => {
  const { about, quickFacts, education } = useContent()
  return (
    <Section id="about" eyebrow="About" title="Salesforce developer who ships to production" tinted>
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="space-y-5 text-lg leading-relaxed text-slate-700 lg:col-span-3 dark:text-slate-300">
          {about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>

        <div className="space-y-6 lg:col-span-2">
          <dl className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            {quickFacts.map((f, i) => {
              const t = tone(null, i)
              return (
                <div key={f.label} className="flex items-start gap-3 border-b border-slate-100 p-4 last:border-0 dark:border-slate-800">
                  <span className={`mt-1.5 h-2.5 w-2.5 flex-none rounded-full ${t.dot}`} />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{f.label}</dt>
                    <dd className="mt-0.5 font-medium text-slate-900 dark:text-white">{f.value}</dd>
                  </div>
                </div>
              )
            })}
          </dl>

          <div className="rounded-2xl bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500 p-[2px] shadow-md">
            <div className="rounded-[14px] bg-white p-5 dark:bg-slate-900">
              <h3 className="text-sm font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">🎓 Education</h3>
              <ul className="mt-3 space-y-3">
                {education.map((e) => (
                  <li key={e.degree}>
                    <p className="font-semibold text-slate-900 dark:text-white">{e.degree}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {e.school} · {e.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default About
