import { useEffect } from 'react'
import { usePreferences } from '../context/PreferencesContext'

export function useDocumentTitle(titleKey) {
  const { t } = usePreferences()
  useEffect(() => {
    document.title = t(titleKey)
  }, [t, titleKey])
}
