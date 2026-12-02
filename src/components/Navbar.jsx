import { useEffect, useState } from 'react'
import { useContent } from '../useContent'
import { resumeHref } from '../palette'
import { CloseIcon, DownloadIcon, MenuIcon, MoonIcon, SunIcon } from './Icons'

const links = [
  { href: '#about', label: 'About' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
]

const Navbar = ({ isDarkMode, setIsDarkMode }) => {
  const { profile } = useContent()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled || open
          ? 'border-b border-slate-200/70 bg-white/80 shadow-sm backdrop-blur-lg dark:border-slate-800 dark:bg-slate-950/80'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 via-violet-500 to-pink-500 text-sm text-white shadow">
            SK
          </span>
          {profile.name.split(' ')[0]}
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-400"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-amber-300 dark:hover:bg-slate-800"
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDarkMode ? <SunIcon /> : <MoonIcon />}
          </button>
          <a
            href={resumeHref(profile.resume)}
            download
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 via-violet-500 to-pink-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-violet-500/20 transition hover:shadow-lg hover:shadow-violet-500/30 sm:inline-flex"
          >
            <DownloadIcon width={16} height={16} /> Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-slate-200 px-4 pb-4 lg:hidden dark:border-slate-800">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-3 text-base font-medium text-slate-700 hover:bg-violet-50 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {l.label}
            </a>
          ))}
          <a
            href={resumeHref(profile.resume)}
            download
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 via-violet-500 to-pink-500 px-3 py-3 text-sm font-semibold text-white"
          >
            <DownloadIcon width={16} height={16} /> Download resume
          </a>
        </div>
      )}
    </header>
  )
}

export default Navbar
