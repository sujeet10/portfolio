import { useContent } from '../useContent'
import { tone } from '../palette'
import { CloudIcon } from './Icons'
import Section from './Section'

const Expertise = () => {
  const { expertise } = useContent()
  return (
    <Section id="expertise" eyebrow="Expertise" title="Salesforce clouds I build on">
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {expertise.map((e, i) => {
          const t = tone(e.color, i)
          return (
            <div
              key={e.name}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition sm:p-6 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
            >
              <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${t.gradient} opacity-10 transition group-hover:opacity-25`} />
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${t.gradient} text-white shadow-md`}>
                <CloudIcon width={24} height={24} />
              </span>
              <h3 className="mt-3 text-base font-bold text-slate-900 sm:mt-4 sm:text-lg dark:text-white">{e.name}</h3>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-400">{e.text}</p>
            </div>
          )
        })}
      </div>
    </Section>
  )
}

export default Expertise
