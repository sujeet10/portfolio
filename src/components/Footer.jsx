import { useContent } from '../useContent'
import { CloudIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

const Footer = () => {
  const { profile } = useContent()
  return (
    <footer className="bg-slate-950 py-12 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="h-1 w-full rounded-full bg-gradient-to-r from-sky-500 via-violet-500 to-pink-500" />
        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <p className="text-lg font-bold text-white">{profile.name}</p>
            <p className="text-sm text-slate-400">
              {profile.title} · © {new Date().getFullYear()}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-lg bg-slate-800 p-2.5 transition hover:bg-[#0A66C2] hover:text-white"><LinkedInIcon /></a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-lg bg-slate-800 p-2.5 transition hover:bg-slate-700 hover:text-white"><GitHubIcon /></a>
            <a href={profile.trailhead} target="_blank" rel="noreferrer" aria-label="Trailhead" className="rounded-lg bg-slate-800 p-2.5 transition hover:bg-sky-600 hover:text-white"><CloudIcon /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="rounded-lg bg-slate-800 p-2.5 transition hover:bg-pink-600 hover:text-white"><MailIcon /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
