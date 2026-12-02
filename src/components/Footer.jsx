import { profile } from '../data'
import { CloudIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

const Footer = () => (
  <footer className="border-t border-slate-200 py-10 dark:border-slate-800">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
      <p className="text-sm text-slate-500 dark:text-slate-400">
        © {new Date().getFullYear()} {profile.name} · {profile.title}
      </p>
      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 hover:text-sky-700 dark:hover:text-sky-400"><LinkedInIcon /></a>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2 hover:text-slate-900 dark:hover:text-white"><GitHubIcon /></a>
        <a href={profile.trailhead} target="_blank" rel="noreferrer" aria-label="Trailhead" className="p-2 hover:text-sky-700 dark:hover:text-sky-400"><CloudIcon /></a>
        <a href={`mailto:${profile.email}`} aria-label="Email" className="p-2 hover:text-sky-700 dark:hover:text-sky-400"><MailIcon /></a>
      </div>
    </div>
  </footer>
)

export default Footer
