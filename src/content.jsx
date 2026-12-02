import { useEffect, useState } from 'react'
import { ContentContext } from './useContent'

// Site content is loaded at run time from public/content.json, so it can be edited
// on GitHub without touching the code. "no-store" makes a fresh visit see the latest file.

export const ContentProvider = ({ children }) => {
  const [content, setContent] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}content.json`, { cache: 'no-store' })
      .then((r) => {
        if (!r.ok) throw new Error(`content.json: HTTP ${r.status}`)
        return r.json()
      })
      .then(setContent)
      .catch((e) => setError(e.message))
  }, [])

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6 text-center text-slate-600">
        <p>
          The page content could not be loaded ({error}).
          <br />
          If you just edited <code>public/content.json</code>, check it is valid JSON (commas and quotes).
        </p>
      </div>
    )
  }
  if (!content) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white dark:bg-slate-950">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-sky-200 border-t-violet-600" />
      </div>
    )
  }
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>
}
