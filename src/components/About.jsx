import { about, education, quickFacts } from '../data'
import Section from './Section'

const About = () => (
  <Section id="about" eyebrow="About" title="Salesforce developer who ships to production" tinted>
    <div className="grid gap-10 lg:grid-cols-5">
      <div className="space-y-5 text-lg leading-relaxed text-slate-700 lg:col-span-3 dark:text-slate-300">
        {about.map((p) => (
          <p key={p.slice(0, 20)}>{p}</p>
        ))}
      </div>

      <div className="space-y-6 lg:col-span-2">
        <dl className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {quickFacts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1 p-4 sm:flex-row sm:justify-between sm:gap-4">
              <dt className="text-sm text-slate-500 dark:text-slate-400">{f.label}</dt>
              <dd className="text-sm font-medium text-slate-900 sm:text-right dark:text-white">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Education</h3>
          <ul className="mt-3 space-y-3">
            {education.map((e) => (
              <li key={e.degree}>
                <p className="font-medium text-slate-900 dark:text-white">{e.degree}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {e.school} · {e.period}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </Section>
)

export default About
