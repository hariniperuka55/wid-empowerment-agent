import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { requestOtp as apiRequestOtp, verifyOtp as apiVerifyOtp, clearSessionToken } from '../services/authService'
import { updateProfile as apiUpdateProfile } from '../services/profileService'
import { recordConsent as apiRecordConsent, deleteAccount as apiDeleteAccount } from '../services/consentService'

// ALL authentication, phone, consent, and profile state is held IN MEMORY ONLY.
// Nothing sensitive is persisted to localStorage.
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [phoneVerified, setPhoneVerified] = useState(false)
  const [phoneLast4, setPhoneLast4] = useState('')
  const [consentAccepted, setConsentAccepted] = useState(false)
  const [consentTimestamp, setConsentTimestamp] = useState(null)
  const [profile, setProfile] = useState(null)

  const isAuthenticated = Boolean(phoneVerified && consentAccepted && profile)

  const requestOtp = useCallback(async phone => {
    const result = await apiRequestOtp(phone)
    setPhoneLast4(result?.phoneLast4 || phone.slice(-4))
    return result
  }, [])

  const verifyOtp = useCallback(async (phone, otp) => {
    const result = await apiVerifyOtp(phone, otp)
    setPhoneVerified(true)
    setPhoneLast4(result?.phoneLast4 || phone.slice(-4))
    return result
  }, [])

  const setConsent = useCallback(async accepted => {
    const result = await apiRecordConsent({ accepted })
    setConsentAccepted(Boolean(accepted))
    setConsentTimestamp(accepted ? (result?.recordedAt || new Date().toISOString()) : null)
    return result
  }, [])

  const saveProfile = useCallback(async nextProfile => {
    const cleaned = {
      name: (nextProfile.name || '').trim(),
      age: String(nextProfile.age || '').trim(),
      state: nextProfile.state || '',
      occupation: nextProfile.occupation || '',
      customOccupation: nextProfile.occupation === 'custom' ? (nextProfile.customOccupation || '').trim() : '',
      income: nextProfile.income || '',
      bank: nextProfile.bank || '',
      goal: nextProfile.goal || '',
      customGoal: nextProfile.goal === 'custom' ? (nextProfile.customGoal || '').trim() : '',
    }
    const saved = await apiUpdateProfile(cleaned)
    setProfile(saved)
    return saved
  }, [])

  const logout = useCallback(() => {
    clearSessionToken()
    setPhoneVerified(false)
    setPhoneLast4('')
    setConsentAccepted(false)
    setConsentTimestamp(null)
    setProfile(null)
  }, [])

  const deleteDemoAccount = useCallback(async () => {
    const res = await apiDeleteAccount()
    logout()
    return res
  }, [logout])

  const value = useMemo(() => ({
    phoneVerified,
    phoneLast4,
    consentAccepted,
    consentTimestamp,
    profile,
    isAuthenticated,
    requestOtp,
    verifyOtp,
    setConsent,
    saveProfile,
    logout,
    deleteDemoAccount,
  }), [
    phoneVerified,
    phoneLast4,
    consentAccepted,
    consentTimestamp,
    profile,
    isAuthenticated,
    requestOtp,
    verifyOtp,
    setConsent,
    saveProfile,
    logout,
    deleteDemoAccount,
  ])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
