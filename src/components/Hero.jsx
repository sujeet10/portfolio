import { profile, stats } from '../data'
import { CloudIcon, DownloadIcon, GitHubIcon, LinkedInIcon, PinIcon } from './Icons'

const Hero = () => (
  <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
    {/* soft background shapes */}
    <div className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -top-24 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-sky-200/50 blur-3xl dark:bg-sky-500/10" />
      <div className="absolute top-40 -right-24 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl dark:bg-indigo-500/10" />
    </div>

    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/70 px-3 py-1 text-sm font-medium text-sky-700 dark:border-sky-900 dark:bg-slate-900/70 dark:text-sky-300">
        <CloudIcon width={16} height={16} /> 5x Salesforce Certified · Agentforce Specialist
      </div>

      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
        Hi, I&apos;m {profile.name}.
        <span className="mt-2 block bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent dark:from-sky-400 dark:to-indigo-400">
          {profile.title}
        </span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl dark:text-slate-300">
        {profile.tagline}
      </p>

      <p className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <PinIcon width={16} height={16} /> {profile.location} · Open to new opportunities
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href="#contact"
          className="rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-sky-700"
        >
          Get in touch
        </a>
        <a
          href="#projects"
          className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          View projects
        </a>
        <a
          href={`${import.meta.env.BASE_URL}${profile.resume}`}
          download
          className="inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
        >
          <DownloadIcon width={16} height={16} /> Download resume
        </a>
        <span className="mx-1 hidden h-6 w-px bg-slate-300 sm:block dark:bg-slate-700" />
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
          className="rounded-md p-2 text-slate-600 hover:text-sky-700 dark:text-slate-400 dark:hover:text-sky-400">
          <LinkedInIcon width={22} height={22} />
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"
          className="rounded-md p-2 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
          <GitHubIcon width={22} height={22} />
        </a>
        <a href={profile.trailhead} target="_blank" rel="noreferrer" aria-label="Trailhead profile"
          className="rounded-md p-2 text-slate-600 hover:text-sky-700 dark:text-slate-400 dark:hover:text-sky-400">
          <CloudIcon width={24} height={24} />
        </a>
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-200 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-900/80">
            <dt className="text-sm text-slate-500 dark:text-slate-400">{s.label}</dt>
            <dd className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
)

export default Hero
