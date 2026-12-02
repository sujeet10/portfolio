import { experience } from '../data'
import Section from './Section'

const Experience = () => (
  <Section id="experience" eyebrow="Experience" title="Where I've worked">
    <ol className="relative space-y-10 border-l border-slate-200 pl-6 sm:pl-8 dark:border-slate-800">
      {experience.map((job) => (
        <li key={job.company} className="relative">
          <span className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-sky-600 sm:-left-[39px] dark:border-slate-950" />
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              {job.role} <span className="text-sky-600 dark:text-sky-400">· {job.company}</span>
            </h3>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{job.period}</p>
          </div>
          <ul className="mt-4 space-y-2">
            {job.points.map((pt) => (
              <li key={pt.slice(0, 30)} className="flex gap-3 text-slate-700 dark:text-slate-300">
                <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-slate-400" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  </Section>
)

export default Experience
