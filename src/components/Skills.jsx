import { skillGroups } from '../data'
import Section from './Section'

const Skills = () => (
  <Section id="skills" eyebrow="Skills" title="What I work with">
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map((g) => (
        <div key={g.title} className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-semibold text-slate-900 dark:text-white">{g.title}</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {g.skills.map((s) => (
              <span
                key={s}
                className="rounded-md border border-slate-200 px-2.5 py-1 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-300"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Section>
)

export default Skills
