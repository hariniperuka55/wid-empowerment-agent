import Profile from './Profile'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { labels } from '../Login/labels'
import SakhiLogo from '../SakhiLogo'
import image from '../Login/women.webp'
import '../Login/login.css'

// UI simulation only. Never use this code to authorize a request.
const DEMO_CODE = '123456'

export default function Start({ lang, close, finish }) {
  const text = labels[lang] || labels.en
  const modal = useRef(null)
  const field = useRef(null)
  const [step, setStep] = useState(0)
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState(false)
  const otp = step === 1

  useEffect(() => {
    const node = modal.current
    if (!node) return
    const previous = document.body.style.overflow
    node.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      if (node.open) node.close()
      document.body.style.overflow = previous
    }
  }, [])

  useEffect(() => {
    field.current?.focus()
  }, [step])

  function submit(event) {
    event.preventDefault()
    if (otp ? code !== DEMO_CODE : phone.length !== 10) {
      setError(true)
      field.current?.select()
      return
    }
    setError(false)
    setStep(otp ? 2 : 1)
  }

  return (
    <dialog
      className="sakhi-login"
      ref={modal}
      onCancel={e => { e.preventDefault(); close() }}
      aria-labelledby="sl-title"
      lang={lang}
    >
      <div className="sl-layout">
        <div className="sl-media" aria-hidden="true">
          <img className="sl-art" src={image} alt="" />
        </div>
        <div className="sl-body">
          <button type="button" className="sl-close" aria-label={text.close} onClick={close}>
            <X size={20} />
          </button>
          <div className="sl-logo">
            <SakhiLogo variant="dark" size="md" />
          </div>
          {step !== 2 && <h2 id="sl-title">{text.titles[step]}</h2>}
          {step === 2 ? (
            <Profile lang={lang} onAccept={finish} close={close} />
          ) : (
            <form onSubmit={submit} autoComplete="off">
              {otp ? (
                <>
                  <div className="sl-phone-row">
                    <p>+91 •••••• {phone.slice(-4)}</p>
                    <button
                      className="sl-edit"
                      type="button"
                      onClick={() => {
                        setCode('')
                        setError(false)
                        setStep(0)
                      }}
                    >
                      {text.edit}
                    </button>
                  </div>
                  <p className="sl-code" id="sl-note">
                    {text.hint} <strong>{DEMO_CODE}</strong>
                  </p>
                </>
              ) : (
                <p id="sl-note">{text.note}</p>
              )}
              <label htmlFor="sl-field">{otp ? text.code : text.phone}</label>
              <div className="sl-number">
                {!otp && <span>+91</span>}
                <input
                  key={step}
                  ref={field}
                  id="sl-field"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder={otp ? '••••••' : text.phone}
                  value={otp ? code : phone}
                  aria-invalid={error}
                  aria-describedby={error ? 'sl-error' : 'sl-note'}
                  onChange={e => {
                    const digits = e.target.value.replace(/[^0-9]/g, '')
                    if (otp) setCode(digits.slice(0, 6))
                    else setPhone(digits.slice(0, 10))
                    setError(false)
                  }}
                />
              </div>
              {error && <p role="alert" id="sl-error">{otp ? text.wrong : text.invalid}</p>}
              <button type="submit" className="solid">
                {otp ? text.verify : text.next}
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </dialog>
  )
}
