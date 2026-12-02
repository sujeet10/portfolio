import { useContent } from '../useContent'
import { tone } from '../palette'
import Section from './Section'

const Skills = () => {
  const { skillGroups } = useContent()
  return (
    <Section id="skills" eyebrow="Skills" title="What I work with" tinted>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const t = tone(g.color, i)
          return (
            <div key={g.title} className={`rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-lg dark:bg-slate-900 ${t.border}`}>
              <div className="flex items-center gap-3">
                <span className={`h-8 w-1.5 rounded-full bg-gradient-to-b ${t.gradient}`} />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{g.title}</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <span key={s} className={`rounded-lg px-3 py-1.5 text-sm font-medium ${t.soft}`}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}

export default Skills
