import { useEffect, useRef, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Loader2 } from 'lucide-react'
import PublicLayout from '../components/PublicLayout'
import SakhiLogo from '../sakhi/components/SakhiLogo'
import { useTranslation } from '../hooks/useTranslation'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useAuth } from '../context/AuthContext'
import { useNotifications } from '../context/NotificationContext'
import { USE_MOCKS } from '../services/api'
import { DEMO_OTP } from '../services/authService'
import womenImg from '../sakhi/components/Login/women.webp'

export default function LoginPage() {
  const { t } = useTranslation()
  const { isAuthenticated, requestOtp, verifyOtp } = useAuth()
  const { notify } = useNotifications()
  const navigate = useNavigate()
  const location = useLocation()
  useDocumentTitle('titles.login')

  const from = location.state?.from || '/dashboard'
  const [step, setStep] = useState('phone') // 'phone' | 'otp'
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [step])

  useEffect(() => {
    if (countdown <= 0) return
    const timer = setTimeout(() => setCountdown(c => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [countdown])

  if (isAuthenticated) {
    return <Navigate to={from} replace />
  }

  const handleRequestOtp = async e => {
    e.preventDefault()
    if (phone.length !== 10) {
      setError(t('auth.invalidPhone'))
      inputRef.current?.focus()
      return
    }
    setError('')
    setSubmitting(true)
    try {
      await requestOtp(phone)
      setStep('otp')
      setCountdown(30)
    } catch (err) {
      setError(t(err?.message || 'errors.network'))
    } finally {
      setSubmitting(false)
    }
  }

  const handleVerifyOtp = async e => {
    e.preventDefault()
    if (code.length !== 6) {
      setError(t('auth.wrongOtp'))
      inputRef.current?.select()
      return
    }
    setError('')
    setSubmitting(true)
    try {
      await verifyOtp(phone, code)
      navigate('/onboarding', { replace: true, state: { from } })
    } catch (err) {
      setError(t(err?.message || 'auth.wrongOtp'))
      inputRef.current?.select()
    } finally {
      setSubmitting(false)
    }
  }

  const handleResend = async () => {
    if (countdown > 0 || submitting) return
    setError('')
    setSubmitting(true)
    try {
      await requestOtp(phone)
      setCode('')
      setCountdown(30)
      notify(t('auth.otpResent'), 'info')
    } catch (err) {
      setError(t(err?.message || 'errors.network'))
    } finally {
      setSubmitting(false)
    }
  }

  const handleOtpPaste = e => {
    const pasted = (e.clipboardData?.getData('text') || '').replace(/\D/g, '').slice(0, 6)
    if (pasted) {
      e.preventDefault()
      setCode(pasted)
      setError('')
    }
  }

  return (
    <PublicLayout showBubble={false}>
      <div className="sakhi-auth-page">
        <div className="sakhi-auth-card">
          <div className="sl-layout">
            <div className="sl-media" aria-hidden="true">
              <img className="sl-art" src={womenImg} alt="" />
            </div>
            <div className="sl-body">
              <div className="sl-logo">
                <SakhiLogo variant="dark" size="md" />
              </div>
              <h1>{step === 'otp' ? t('auth.otpTitle') : t('auth.welcomeTitle')}</h1>
              <p style={{ color: 'var(--ink-muted)', fontSize: '15px' }}>
                {step === 'otp' ? `+91 •••••• ${phone.slice(-4)}` : t('auth.intro')}
              </p>

              {step === 'phone' ? (
                <form onSubmit={handleRequestOtp} noValidate>
                  <label htmlFor="login-phone">{t('auth.phoneLabel')}</label>
                  <div className="sl-number">
                    <span>+91</span>
                    <input
                      ref={inputRef}
                      id="login-phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder={t('auth.phonePlaceholder')}
                      value={phone}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? 'login-err' : 'login-note'}
                      onChange={e => {
                        setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                        setError('')
                      }}
                    />
                  </div>
                  {error && <p className="sakhi-field-error" id="login-err" role="alert">{error}</p>}
                  <button type="submit" className="solid" style={{ width: '100%' }} disabled={submitting}>
                    {submitting ? <><Loader2 size={17} className="sakhi-spin" /> {t('auth.requesting')}</> : <>{t('auth.getOtp')} <ArrowRight size={18} aria-hidden="true" /></>}
                  </button>
                  <small id="login-note" style={{ display: 'block', marginTop: '12px', color: 'var(--ink-muted)' }}>
                    {t('auth.note')}
                  </small>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} noValidate>
                  <div className="sl-resend-row">
                    <button
                      type="button"
                      onClick={() => {
                        setStep('phone')
                        setCode('')
                        setError('')
                      }}
                    >
                      {t('auth.changeNumber')}
                    </button>
                    {countdown > 0 ? (
                      <span>{t('auth.resendIn', { seconds: countdown })}</span>
                    ) : (
                      <button type="button" onClick={handleResend} disabled={submitting}>
                        {t('auth.resendOtp')}
                      </button>
                    )}
                  </div>

                  {USE_MOCKS && <p className="sl-code" id="login-note" style={{ marginTop: '12px', padding: '10px 14px', borderRadius: '10px', background: 'var(--peach-soft)' }}>
                    {t('auth.demoHint')}: <strong style={{ letterSpacing: '0.14em' }}>{DEMO_OTP}</strong>
                  </p>}

                  <label htmlFor="login-otp">{t('auth.codeLabel')}</label>
                  <div className="sl-number">
                    <input
                      ref={inputRef}
                      id="login-otp"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      placeholder="••••••"
                      value={code}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? 'login-err' : USE_MOCKS ? 'login-note' : undefined}
                      onPaste={handleOtpPaste}
                      onChange={e => {
                        setCode(e.target.value.replace(/\D/g, '').slice(0, 6))
                        setError('')
                      }}
                    />
                  </div>
                  {error && <p className="sakhi-field-error" id="login-err" role="alert">{error}</p>}
                  <button type="submit" className="solid" style={{ width: '100%' }} disabled={submitting}>
                    {submitting ? <><Loader2 size={17} className="sakhi-spin" /> {t('auth.verifying')}</> : <>{t('auth.verifyOtp')} <ArrowRight size={18} aria-hidden="true" /></>}
                  </button>
                  <small style={{ display: 'block', marginTop: '12px', color: 'var(--ink-muted)' }}>
                    {t('auth.demoWarning')}
                  </small>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}
