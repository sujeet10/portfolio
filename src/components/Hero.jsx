import { useEffect, useState } from 'react'
import { useContent } from '../useContent'
import { resumeHref, tone } from '../palette'
import { CloudIcon, DownloadIcon, GitHubIcon, LinkedInIcon, PinIcon } from './Icons'
import Avatar from './Avatar'

// Types and deletes each role in turn (respects "reduce motion")
const useTyped = (words) => {
  const [text, setText] = useState(words[0] || '')
  useEffect(() => {
    if (!words.length || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined
    let w = 0
    let i = words[0].length
    let deleting = true
    let timer
    const tick = () => {
      const word = words[w]
      if (deleting) {
        i -= 1
        if (i <= 0) {
          deleting = false
          w = (w + 1) % words.length
        }
      } else {
        i += 1
        if (i >= words[w].length) {
          setText(words[w])
          deleting = true
          timer = setTimeout(tick, 1800)
          return
        }
      }
      setText((deleting ? word : words[w]).slice(0, Math.max(i, 0)))
      timer = setTimeout(tick, deleting ? 45 : 85)
    }
    timer = setTimeout(tick, 2200)
    return () => clearTimeout(timer)
  }, [words])
  return text
}

const Hero = () => {
  const { profile, stats, certifications = [] } = useContent()
  const typed = useTyped(profile.typedRoles?.length ? profile.typedRoles : [profile.title])

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* colourful background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-pink-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900" />
        <div className="absolute -top-32 -left-24 h-[28rem] w-[28rem] animate-blob rounded-full bg-sky-300/50 blur-3xl dark:bg-sky-600/20" />
        <div className="absolute top-10 right-[-6rem] h-[26rem] w-[26rem] animate-blob rounded-full bg-violet-300/50 blur-3xl [animation-delay:3s] dark:bg-violet-600/20" />
        <div className="absolute bottom-[-8rem] left-1/3 h-[24rem] w-[24rem] animate-blob rounded-full bg-pink-300/40 blur-3xl [animation-delay:6s] dark:bg-pink-600/15" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col-reverse gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 flex-1">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-4 py-1.5 text-sm font-semibold text-violet-700 shadow-sm backdrop-blur dark:border-violet-500/30 dark:bg-slate-900/70 dark:text-violet-300">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          {profile.badge}
        </div>

        <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-900 sm:text-6xl dark:text-white">
          Hi, I&apos;m{' '}
          <span className="bg-gradient-to-r from-sky-500 via-violet-500 to-pink-500 bg-clip-text text-transparent">
            {profile.name}
          </span>
        </h1>

        {/* fixed job title, always visible */}
        <p className="mt-3 text-3xl font-extrabold text-slate-800 sm:text-5xl dark:text-slate-100">{profile.title}</p>

        {/* rotating specialities */}
        <p className="mt-3 min-h-[2rem] text-lg font-semibold text-slate-600 sm:text-2xl dark:text-slate-300">
          {profile.typedPrefix || 'Specialising in'}{' '}
          <span className="bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text font-bold text-transparent dark:from-violet-400 dark:to-pink-400">
            {typed}
          </span>
          <span className="ml-0.5 inline-block w-[3px] animate-pulse bg-violet-500 align-middle" style={{ height: '1em' }} />
        </p>

        {/* top certifications */}
        <div className="mt-4 flex flex-wrap gap-2">
          {certifications.slice(0, 3).map((c, i) => (
            <span key={c.name} className={`rounded-full px-3 py-1 text-xs font-bold sm:text-sm ${tone(c.color, i).soft}`}>
              ✓ {c.name}
            </span>
          ))}
        </div>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl dark:text-slate-300">{profile.tagline}</p>

        <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <PinIcon width={16} height={16} className="text-pink-500" /> {profile.location}
          {profile.availability && (
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              {profile.availability}
            </span>
          )}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="rounded-xl bg-gradient-to-r from-sky-500 via-violet-500 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/30"
          >
            Get in touch
          </a>
          <a
            href="#projects"
            className="rounded-xl border-2 border-violet-200 bg-white/80 px-6 py-3 text-sm font-semibold text-violet-700 backdrop-blur transition hover:-translate-y-0.5 hover:border-violet-400 dark:border-violet-500/40 dark:bg-slate-900/70 dark:text-violet-300"
          >
            View projects
          </a>
          <a
            href={resumeHref(profile.resume)}
            download
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-700 dark:bg-white dark:text-slate-900"
          >
            <DownloadIcon width={16} height={16} /> Download resume
          </a>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A66C2] text-white shadow-md transition hover:-translate-y-0.5">
            <LinkedInIcon />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white shadow-md transition hover:-translate-y-0.5 dark:bg-slate-700">
            <GitHubIcon />
          </a>
          <a href={profile.trailhead} target="_blank" rel="noreferrer" aria-label="Trailhead profile"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-md transition hover:-translate-y-0.5">
            <CloudIcon />
          </a>
        </div>
        </div>

        {/* profile photo (or initials) */}
        <div className="relative mx-auto lg:mx-0">
          <div className="absolute -inset-6 animate-blob rounded-full bg-gradient-to-br from-sky-400/30 via-violet-400/30 to-pink-400/30 blur-2xl" />
          <Avatar photo={profile.photo} name={profile.name} className="relative h-32 w-32 sm:h-56 sm:w-56 lg:h-80 lg:w-80" textClass="text-4xl sm:text-7xl" />
          {profile.rankBadge && (
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-1.5 text-sm font-bold text-white shadow-lg">
              {profile.rankBadge}
            </span>
          )}
        </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s, i) => {
            const t = tone(['blue', 'purple', 'pink', 'orange'][i % 4])
            return (
              <div key={s.label} className="relative overflow-hidden rounded-2xl border border-white/60 bg-white/80 p-5 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${t.gradient}`} />
                <dd className={`bg-gradient-to-r ${t.gradient} bg-clip-text text-3xl font-black text-transparent`}>{s.value}</dd>
                <dt className="mt-1 text-sm text-slate-600 dark:text-slate-400">{s.label}</dt>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}

export default Hero
