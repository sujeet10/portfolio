import { useState } from 'react'
import { useContent } from '../useContent'
import { tone } from '../palette'
import Section from './Section'

const Projects = () => {
  const { projects, projectFilters } = useContent()
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? projects : projects.filter((p) => (p.categories || []).includes(filter))

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Client work"
      intro="Selected Salesforce projects across real estate, finance, manufacturing and services."
      tinted
    >
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {projectFilters.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              filter === f
                ? 'bg-gradient-to-r from-sky-500 via-violet-500 to-pink-500 text-white shadow-md shadow-violet-500/25'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {shown.map((p, i) => {
          const t = tone(p.color, i)
          return (
            <article
              key={p.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
            >
              <div className={`h-2 bg-gradient-to-r ${t.gradient}`} />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start gap-4">
                  <span className={`flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-gradient-to-br ${t.gradient} text-lg font-black text-white shadow-md`}>
                    {p.title.charAt(0)}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{p.title}</h3>
                    <p className={`text-sm font-semibold ${t.text}`}>{p.subtitle}</p>
                  </div>
                </div>
                <p className="mt-4 text-slate-700 dark:text-slate-300">{p.description}</p>
                <ul className="mt-4 space-y-1.5">
                  {(p.highlights || []).map((h) => (
                    <li key={h} className="flex gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                      <span className="text-emerald-500">✔</span> {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {(p.tech || []).map((tech) => (
                    <span key={tech} className={`rounded-md px-2.5 py-1 text-xs font-semibold ${t.soft}`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}

export default Projects
