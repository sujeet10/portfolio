// Shared section wrapper: consistent spacing, eyebrow label and heading
const Section = ({ id, eyebrow, title, intro, children, tinted = false }) => (
  <section
    id={id}
    className={`scroll-mt-20 py-20 sm:py-24 ${tinted ? 'bg-slate-100/70 dark:bg-slate-900/60' : ''}`}
  >
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="mb-12 max-w-2xl">
        {eyebrow && (
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            {eyebrow}
          </p>
        )}
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">{title}</h2>
        {intro && <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">{intro}</p>}
      </div>
      {children}
    </div>
  </section>
)

export default Section
