import { useState } from 'react'
import { useContent } from '../useContent'
import { tone } from '../palette'
import { LinkedInIcon, MailIcon, PhoneIcon, PinIcon } from './Icons'
import Section from './Section'

// No backend: the form opens the visitor's email app with the message filled in,
// so a message is never shown as "sent" when it was not.
const Contact = () => {
  const { profile } = useContent()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    const subject = `Portfolio enquiry from ${form.name}`
    const body = `${form.message}\n\n— ${form.name} (${form.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const channels = [
    { icon: MailIcon, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, color: 'pink' },
    { icon: PhoneIcon, label: 'Phone', value: profile.phone, href: `tel:${(profile.phone || '').replace(/\s/g, '')}`, color: 'teal' },
    { icon: LinkedInIcon, label: 'LinkedIn', value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: profile.linkedin, color: 'blue' },
    { icon: PinIcon, label: 'Location', value: profile.location, href: null, color: 'orange' },
  ]

  const input =
    'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-white'

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's work together"
      intro="Open to Salesforce developer roles and freelance projects. The fastest way to reach me is email or LinkedIn."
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
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Send me a message ✉️</h3>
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
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-sky-500 via-violet-500 to-pink-500 px-5 py-3 font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:shadow-xl"
            >
              Send message
            </button>
            <p className="text-center text-xs text-slate-500 dark:text-slate-400">Opens your email app with the message ready to send.</p>
          </form>
        </div>
      </div>
    </Section>
  )
}

export default Contact
