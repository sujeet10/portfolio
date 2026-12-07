// Colour names used in public/content.json -> Tailwind classes.
// Class names are written out in full so Tailwind keeps them in the build.
const palette = {
  blue: {
    gradient: 'from-sky-500 to-blue-600',
    soft: 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
    border: 'border-sky-200 dark:border-sky-500/30',
    text: 'text-sky-600 dark:text-sky-400',
    dot: 'bg-sky-500',
  },
  purple: {
    gradient: 'from-violet-500 to-purple-600',
    soft: 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
    border: 'border-violet-200 dark:border-violet-500/30',
    text: 'text-violet-600 dark:text-violet-400',
    dot: 'bg-violet-500',
  },
  pink: {
    gradient: 'from-pink-500 to-rose-500',
    soft: 'bg-pink-50 text-pink-700 dark:bg-pink-500/15 dark:text-pink-300',
    border: 'border-pink-200 dark:border-pink-500/30',
    text: 'text-pink-600 dark:text-pink-400',
    dot: 'bg-pink-500',
  },
  teal: {
    gradient: 'from-teal-400 to-emerald-500',
    soft: 'bg-teal-50 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300',
    border: 'border-teal-200 dark:border-teal-500/30',
    text: 'text-teal-600 dark:text-teal-400',
    dot: 'bg-teal-500',
  },
  orange: {
    gradient: 'from-orange-400 to-amber-500',
    soft: 'bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300',
    border: 'border-orange-200 dark:border-orange-500/30',
    text: 'text-orange-600 dark:text-orange-400',
    dot: 'bg-orange-500',
  },
  red: {
    gradient: 'from-rose-500 to-red-600',
    soft: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
    border: 'border-rose-200 dark:border-rose-500/30',
    text: 'text-rose-600 dark:text-rose-400',
    dot: 'bg-rose-500',
  },
  indigo: {
    gradient: 'from-indigo-500 to-blue-700',
    soft: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
    border: 'border-indigo-200 dark:border-indigo-500/30',
    text: 'text-indigo-600 dark:text-indigo-400',
    dot: 'bg-indigo-500',
  },
  amber: {
    gradient: 'from-amber-400 to-yellow-500',
    soft: 'bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
    border: 'border-amber-200 dark:border-amber-500/30',
    text: 'text-amber-600 dark:text-amber-400',
    dot: 'bg-amber-500',
  },
  green: {
    gradient: 'from-green-500 to-emerald-600',
    soft: 'bg-green-50 text-green-700 dark:bg-green-500/15 dark:text-green-300',
    border: 'border-green-200 dark:border-green-500/30',
    text: 'text-green-600 dark:text-green-400',
    dot: 'bg-green-500',
  },
}

const order = Object.keys(palette)

// color: a name from content.json; i: position, used when no colour is given
export const tone = (color, i = 0) => palette[color] || palette[order[i % order.length]]

// Resume: a file name in /public, or a full https:// link (e.g. Google Drive)
export const resumeHref = (resume) =>
  /^https?:\/\//i.test(resume || '') ? resume : encodeURI(`${import.meta.env.BASE_URL}${resume || 'Sujeet_Kumar_Resume.pdf'}`)
