import { useState } from 'react'

// Profile photo from public/ (name set in content.json "photo"), or a full https:// link.
// If the file is missing or fails to load, a gradient circle with the initials is shown instead.
const Avatar = ({ photo, name, className = 'h-40 w-40', textClass = 'text-5xl' }) => {
  const [failed, setFailed] = useState(false)
  const src = photo ? (/^https?:\/\//i.test(photo) ? photo : `${import.meta.env.BASE_URL}${photo}`) : null
  const initials = (name || '')
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className={`relative flex-none rounded-full bg-gradient-to-br from-sky-500 via-violet-500 to-pink-500 p-1 shadow-2xl shadow-violet-500/30 ${className}`}>
      {src && !failed ? (
        <img
          src={src}
          alt={name}
          onError={() => setFailed(true)}
          className="h-full w-full rounded-full border-4 border-white object-cover object-[50%_18%] dark:border-slate-900"
        />
      ) : (
        <div className={`flex h-full w-full items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-sky-500 via-violet-500 to-pink-500 font-black text-white dark:border-slate-900 ${textClass}`}>
          {initials}
        </div>
      )}
    </div>
  )
}

export default Avatar
