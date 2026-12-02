import { createContext, useContext } from 'react'

// Holds the site content loaded from public/content.json (see ContentProvider in content.jsx)
export const ContentContext = createContext(null)

export const useContent = () => useContext(ContentContext)
