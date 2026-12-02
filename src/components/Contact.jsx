import { useState } from 'react'
import { profile } from '../data'
import { LinkedInIcon, MailIcon, PhoneIcon, PinIcon } from './Icons'
import Section from './Section'

// No backend: the form opens the visitor's email app with the message filled in,
// so a message is never shown as "sent" when it was not.
const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    const subject = `Portfolio enquiry from ${form.name}`
    const body = `${form.message}\n\n— ${form.name} (${form.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const channels = [
    { icon: MailIcon, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: PhoneIcon, label: 'Phone', value: profile.phone, href: profile.phoneLink },
    { icon: LinkedInIcon, label: 'LinkedIn', value: 'in/sujeetkumar06043', href: profile.linkedin },
    { icon: PinIcon, label: 'Location', value: profile.location, href: null },
  ]

  const input =
    'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-white'

  const card = (Icon, label, value) => (
    <>
      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400">
        <Icon />
      </span>
      <span>
        <span className="block text-sm text-slate-500 dark:text-slate-400">{label}</span>
        <span className="block font-medium text-slate-900 dark:text-white">{value}</span>
      </span>
    </>
  )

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
          {channels.map(({ icon, label, value, href }) => (
            <li key={label}>
              {href ? (
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 hover:border-sky-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-600"
                >
                  {card(icon, label, value)}
                </a>
              ) : (
                <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  {card(icon, label, value)}
                </div>
              )}
            </li>
          ))}
        </ul>

        <form
          onSubmit={onSubmit}
          className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
        >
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
          <button type="submit" className="w-full rounded-lg bg-sky-600 px-5 py-3 font-semibold text-white hover:bg-sky-700">
            Send message
          </button>
          <p className="text-center text-xs text-slate-500 dark:text-slate-400">Opens your email app with the message ready to send.</p>
        </form>
      </div>
    </Section>
  )
}

export default Contact
