import { useContent } from '../useContent'
import { tone } from '../palette'
import Avatar from './Avatar'
import Section from './Section'

const About = () => {
  const { profile, about, aboutHeadline, strengths = [], achievements = [], industries = [], quickFacts, education } = useContent()

  return (
    <Section id="about" eyebrow="About me" title={aboutHeadline || 'Salesforce developer who ships to production'} tinted>
      <div className="grid gap-10 lg:grid-cols-3">
        {/* left: profile card */}
        <aside className="space-y-6">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white text-center shadow-lg dark:border-slate-800 dark:bg-slate-900">
            <div className="h-24 bg-gradient-to-r from-sky-500 via-violet-500 to-pink-500" />
            <div className="-mt-14 flex justify-center">
              <Avatar photo={profile.photo} name={profile.name} className="h-28 w-28" textClass="text-3xl" />
            </div>
            <div className="px-6 pb-6 pt-3">
              <p className="text-xl font-bold text-slate-900 dark:text-white">{profile.name}</p>
              <p className="font-semibold text-violet-600 dark:text-violet-400">{profile.title}</p>
              {profile.rankBadge && (
                <span className="mt-3 inline-block rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-3 py-1 text-xs font-bold text-white">
                  {profile.rankBadge} · Trailhead
                </span>
              )}
              <dl className="mt-5 space-y-3 text-left">
                {quickFacts.map((f, i) => (
                  <div key={f.label} className="flex items-start gap-3">
                    <span className={`mt-1.5 h-2.5 w-2.5 flex-none rounded-full ${tone(null, i).dot}`} />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{f.label}</dt>
                      <dd className="text-sm font-medium text-slate-900 dark:text-white">{f.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>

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
        </aside>

        {/* right: story, strengths, impact, industries */}
        <div className="space-y-10 lg:col-span-2">
          <div className="space-y-4 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            {about.map((p, i) => (
              <p key={p.slice(0, 24)} className={i === 0 ? 'text-xl font-medium text-slate-800 dark:text-slate-200' : ''}>
                {p}
              </p>
            ))}
          </div>

          {strengths.length > 0 && (
            <div>
              <h3 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">What I bring</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {strengths.map((s, i) => {
                  const t = tone(s.color, i)
                  return (
                    <div key={s.title} className={`rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:bg-slate-900 ${t.border}`}>
                      <div className="flex items-center gap-3">
                        <span className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${t.gradient} text-sm font-black text-white`}>
                          {i + 1}
                        </span>
                        <p className="font-bold text-slate-900 dark:text-white">{s.title}</p>
                      </div>
                      <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{s.text}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {achievements.length > 0 && (
            <div>
              <h3 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">Impact delivered</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {achievements.map((a, i) => {
                  const t = tone(a.color, i)
                  return (
                    <div key={a.label} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900">
                      <span className={`bg-gradient-to-r ${t.gradient} bg-clip-text text-4xl font-black text-transparent`}>{a.value}</span>
                      <span className="text-sm text-slate-600 dark:text-slate-400">{a.label}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {industries.length > 0 && (
            <div>
              <h3 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">Industries I&apos;ve worked in</h3>
              <div className="flex flex-wrap gap-2">
                {industries.map((ind, i) => (
                  <span key={ind} className={`rounded-full px-4 py-2 text-sm font-semibold ${tone(null, i).soft}`}>
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}

export default About
