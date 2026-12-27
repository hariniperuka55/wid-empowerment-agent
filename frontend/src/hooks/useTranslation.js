import { usePreferences } from '../context/PreferencesContext'

export function useTranslation() {
  return usePreferences()
}
