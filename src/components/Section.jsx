// Shared section wrapper: spacing, gradient eyebrow label and heading
const Section = ({ id, eyebrow, title, intro, children, tinted = false }) => (
  <section
    id={id}
    className={`relative scroll-mt-20 py-20 sm:py-24 ${
      tinted ? 'bg-gradient-to-b from-sky-50/80 via-violet-50/60 to-white dark:from-slate-900 dark:via-slate-900/70 dark:to-slate-950' : ''
    }`}
  >
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="mb-12 max-w-2xl">
        {eyebrow && (
          <p className="mb-3 inline-block bg-gradient-to-r from-sky-600 via-violet-600 to-pink-600 bg-clip-text text-sm font-bold uppercase tracking-[0.2em] text-transparent dark:from-sky-400 dark:via-violet-400 dark:to-pink-400">
            {eyebrow}
          </p>
        )}
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">{title}</h2>
        <div className="mt-4 h-1.5 w-20 rounded-full bg-gradient-to-r from-sky-500 via-violet-500 to-pink-500" />
        {intro && <p className="mt-5 text-lg text-slate-600 dark:text-slate-400">{intro}</p>}
      </div>
      {children}
    </div>
  </section>
)

export default Section
