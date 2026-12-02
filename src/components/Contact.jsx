import { useState } from 'react'
import { useContent } from '../useContent'
import { tone } from '../palette'
import { LinkedInIcon, MailIcon, PhoneIcon, PinIcon } from './Icons'
import Section from './Section'

// Contact form.
// - With profile.formAccessKey (a free Web3Forms key, set in public/content.json) the message is
//   delivered straight to the owner's inbox.
// - Without a key it opens Gmail in the browser with the message filled in (works without any
//   email app), plus "email app" and "copy" fallbacks. A message is never shown as sent when it was not.
const Contact = () => {
  const { profile } = useContent()
  const [form, setForm] = useState({ name: '', email: '', message: '', botcheck: false })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error | manual
  const [copied, setCopied] = useState(false)
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const subject = `Portfolio enquiry from ${form.name}`
  const body = `${form.message}\n\n— ${form.name} (${form.email})`
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!profile.formAccessKey) {
      window.open(gmailUrl, '_blank', 'noopener')
      setStatus('manual')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: profile.formAccessKey,
          subject,
          from_name: 'Portfolio website',
          name: form.name,
          email: form.email,
          message: form.message,
          botcheck: form.botcheck,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || data.success === false) throw new Error(data.message || `HTTP ${res.status}`)
      setStatus('sent')
      setForm({ name: '', email: '', message: '', botcheck: false })
    } catch {
      setStatus('error')
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked: the address is shown anyway */
    }
  }

  const channels = [
    { icon: MailIcon, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, color: 'pink' },
    { icon: PhoneIcon, label: 'Phone', value: profile.phone, href: `tel:${(profile.phone || '').replace(/\s/g, '')}`, color: 'teal' },
    { icon: LinkedInIcon, label: 'LinkedIn', value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: profile.linkedin, color: 'blue' },
    { icon: PinIcon, label: 'Location', value: profile.location, href: null, color: 'orange' },
  ]

  const input =
    'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-white'
  const smallBtn =
    'rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's work together"
      intro="Open to Salesforce developer roles and freelance projects. The fastest way to reach me is email or LinkedIn."
      tinted
    >
      <div className="grid gap-10 lg:grid-cols-2">
        <ul className="space-y-4">
          {channels.map(({ icon: Icon, label, value, href, color }) => {
            const t = tone(color)
            const inner = (
              <>
                <span className={`flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-gradient-to-br ${t.gradient} text-white shadow-md`}>
                  <Icon />
                </span>
                <span>
                  <span className="block text-sm text-slate-500 dark:text-slate-400">{label}</span>
                  <span className="block font-semibold text-slate-900 dark:text-white">{value}</span>
                </span>
              </>
            )
            const cls = 'flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition dark:border-slate-800 dark:bg-slate-900'
            return (
              <li key={label}>
                {href ? (
                  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={`${cls} hover:-translate-y-0.5 hover:shadow-lg`}>
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            )
          })}
        </ul>

        <div className="rounded-2xl bg-gradient-to-br from-sky-500 via-violet-500 to-pink-500 p-[2px] shadow-xl shadow-violet-500/10">
          <form onSubmit={onSubmit} className="space-y-4 rounded-[14px] bg-white p-6 sm:p-8 dark:bg-slate-900">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Send me a message</h3>

            {status === 'sent' && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                ✓ Thank you! Your message has been sent. I&apos;ll get back to you soon.
              </div>
            )}
            {status === 'error' && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
                The message could not be sent. Please email me directly at{' '}
                <a href={`mailto:${profile.email}`} className="font-semibold underline">{profile.email}</a>.
              </div>
            )}
            {status === 'manual' && (
              <div className="space-y-3 rounded-xl border border-violet-200 bg-violet-50 p-4 text-sm text-violet-900 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-200">
                <p>Gmail has opened in a new tab with your message. Press <b>Send</b> there.</p>
                <p>Gmail did not open? Use one of these:</p>
                <div className="flex flex-wrap gap-2">
                  <a href={gmailUrl} target="_blank" rel="noreferrer" className={smallBtn}>Open Gmail</a>
                  <a href={mailtoUrl} className={smallBtn}>Open email app</a>
                  <button type="button" onClick={copyEmail} className={smallBtn}>{copied ? 'Copied ✓' : `Copy ${profile.email}`}</button>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Name</label>
              <input id="name" name="name" required value={form.name} onChange={onChange} className={input} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
              <input id="email" name="email" type="email" required value={form.email} onChange={onChange} className={input} placeholder="you@company.com" />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
              <textarea id="message" name="message" rows={5} required value={form.message} onChange={onChange} className={input} placeholder="Tell me about the role or project" />
            </div>
            {/* spam trap: hidden from people, bots fill it in */}
            <input type="checkbox" name="botcheck" checked={form.botcheck} onChange={onChange} className="hidden" tabIndex={-1} autoComplete="off" />

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full rounded-xl bg-gradient-to-r from-sky-500 via-violet-500 to-pink-500 px-5 py-3 font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:shadow-xl disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p className="text-center text-xs text-slate-500 dark:text-slate-400">
              {profile.formAccessKey ? 'Your message comes straight to my inbox.' : 'Opens Gmail with your message ready to send.'}
            </p>
          </form>
        </div>
      </div>
    </Section>
  )
}

export default Contact
