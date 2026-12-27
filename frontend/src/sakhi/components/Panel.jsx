import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

function Savings({ t, lang }) {
  const [amount, setAmount] = useState('500')
  const [months, setMonths] = useState('12')
  const numAmount = Number(amount)
  const numMonths = Number(months)
  const amountValid = amount.trim() !== '' && Number.isFinite(numAmount) && numAmount >= 0 && numAmount <= 100000000
  const monthsValid = months.trim() !== '' && Number.isFinite(numMonths) && Number.isInteger(numMonths) && numMonths >= 1 && numMonths <= 1200
  const valid = amountValid && monthsValid
  const errMsg = {
    en: !amountValid
      ? 'Enter a valid monthly amount (₹0 to ₹10,00,00,000).'
      : 'Enter a whole number of months (1 to 1,200).',
    te: !amountValid
      ? 'సరైన నెలవారీ మొత్తాన్ని నమోదు చేయండి (₹0 నుండి ₹10,00,00,000).'
      : 'నెలల సంఖ్యను పూర్ణ సంఖ్యలో నమోదు చేయండి (1 నుండి 1,200).',
    hi: !amountValid
      ? 'सही मासिक राशि दर्ज करें (₹0 से ₹10,00,00,000)।'
      : 'महीनों की संख्या पूर्ण संख्या में दर्ज करें (1 से 1,200)।'
  }[lang] || (!amountValid
    ? 'Enter a valid monthly amount (₹0 to ₹10,00,00,000).'
    : 'Enter a whole number of months (1 to 1,200).')

  return (
    <>
      <label>
        {t.monthly}
        <input
          type="number"
          min="0"
          max="100000000"
          step="any"
          value={amount}
          aria-invalid={!amountValid}
          onChange={e => setAmount(e.target.value)}
        />
      </label>
      <label>
        {t.months}
        <input
          type="number"
          min="1"
          max="1200"
          step="1"
          value={months}
          aria-invalid={!monthsValid}
          onChange={e => setMonths(e.target.value)}
        />
      </label>
      {!valid && <p className="panel-error" role="alert">{errMsg}</p>}
      <output>
        {t.total} · {valid ? '₹' + (numAmount * numMonths).toLocaleString('en-IN', { maximumFractionDigits: 2 }) : '—'}
      </output>
    </>
  )
}

export default function Panel({ t, lang, page, open, close }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [])
  return (
    <dialog ref={ref} aria-labelledby="panel-title" onCancel={e => { e.preventDefault(); close() }}>
      <button type="button" className="dismiss" onClick={close} aria-label={t.close}><X /></button>
      <h2 id="panel-title">{t[page]}</h2>
      {page === 'plan' && <Savings t={t} lang={lang} />}
      {page === 'schemes' && (
        <>
          <p>{t.topics}</p>
          <ul>
            <li>{t.business}</li>
            <li>{t.training}</li>
          </ul>
        </>
      )}
      {page === 'chat' && (
        <>
          <p>{t.demo}</p>
          {['schemes', 'plan', 'check'].map(key => (
            <button type="button" className="topic" key={key} onClick={() => open(key)}>{t[key]} →</button>
          ))}
        </>
      )}
      {page === 'about' && <p>{t.info}</p>}
      {page === 'check' && <p>{t.unavailable}</p>}
      {page === 'login' && <p>{t.pending}</p>}
    </dialog>
  )
}
