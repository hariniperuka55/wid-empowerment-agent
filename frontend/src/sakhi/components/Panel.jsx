import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

function Savings({ t }) {
  const [amount, setAmount] = useState('500')
  const [months, setMonths] = useState('12')
  const valid = amount !== '' && +amount >= 0 && +amount <= 100000000 && +months >= 1 && +months <= 1200 && Number.isInteger(+months)
  return <>
    <label>{t.monthly}<input type="number" min="0" max="100000000" value={amount} onChange={e => setAmount(e.target.value)}/></label>
    <label>{t.months}<input type="number" min="1" max="1200" value={months} onChange={e => setMonths(e.target.value)}/></label>
    <output>{t.total} · {valid ? '₹' + (amount * months).toLocaleString('en-IN', {maximumFractionDigits: 2}) : '—'}</output>
  </>
}

export default function Panel({ t, page, open, close }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} aria-labelledby="panel-title" onCancel={close}>
    <button className="dismiss" onClick={close} aria-label={t.close}><X/></button>
    <h2 id="panel-title">{t[page]}</h2>
    {page === 'plan' && <Savings t={t}/>}
    {page === 'schemes' && <><p>{t.topics}</p><ul><li>{t.business}</li><li>{t.training}</li></ul></>}
    {page === 'chat' && <><p>{t.demo}</p>
      {['schemes','plan','check'].map(key => <button className="topic" key={key} onClick={() => open(key)}>{t[key]} →</button>)}
    </>}
    {page === 'about' && <p>{t.info}</p>}
    {page === 'check' && <p>{t.unavailable}</p>}
    {page === 'login' && <p>{t.pending}</p>}
  </dialog>
}
