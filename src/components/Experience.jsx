import { useContent } from '../useContent'
import { tone } from '../palette'
import Section from './Section'

const Experience = () => {
  const { experience } = useContent()
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked" tinted>
      <ol className="relative space-y-8 border-l-2 border-dashed border-violet-200 pl-6 sm:pl-10 dark:border-violet-500/30">
        {experience.map((job, i) => {
          const t = tone(job.color, i)
          return (
            <li key={job.company} className="relative">
              <span className={`absolute -left-[35px] top-6 h-5 w-5 rounded-full bg-gradient-to-br ${t.gradient} ring-4 ring-white sm:-left-[51px] dark:ring-slate-950`} />
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
                <div className={`h-1.5 bg-gradient-to-r ${t.gradient}`} />
                <div className="p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{job.role}</h3>
                      <p className={`font-semibold ${t.text}`}>{job.company}</p>
                    </div>
                    <span className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${t.soft}`}>{job.period}</span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {job.points.map((pt) => (
                      <li key={pt.slice(0, 30)} className="flex gap-3 text-slate-700 dark:text-slate-300">
                        <span className={`mt-2.5 h-1.5 w-1.5 flex-none rounded-full ${t.dot}`} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

export default Experience
