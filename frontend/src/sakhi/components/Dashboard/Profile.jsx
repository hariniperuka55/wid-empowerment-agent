import {useEffect, useRef, useState} from 'react'
import Consent from '../Login/Consent'
import {groups, words, describe} from './fields'
import '../Login/Profile/profile.css'

export default function Profile({lang, close, onAccept, initial}) {
  const [page, setPage] = useState(initial ? 3 : -1)
  const [values, setValues] = useState(initial || {})
  const [editing, setEditing] = useState(false)
  const heading = useRef(null)
  const i = ({en:0, te:1, hi:2})[lang] ?? 0
  const label = n => words[n][i] ?? words[n][0]

  useEffect(() => {
    if (!heading.current) return
    heading.current.closest('dialog')?.scrollTo(0, 0)
    heading.current.focus({preventScroll:true})
  }, [page])

  if (page === -1) return <Consent lang={lang} close={close} onAccept={() => setPage(0)}/>

  function goNext(event) {
    event.preventDefault()
    if (page === 3) return onAccept({ ...values, name: (values.name || '').trim(), custom: values.goal === 'Custom goal' ? (values.custom || '').trim() : '' })
    setPage(editing ? 3 : page + 1)
    setEditing(false)
  }

  return <form className="sk-profile" autoComplete="off" onSubmit={goNext}>
    {page < 3 && <div className="sk-progress">
      {[0,1,2].map(n => <span key={n} className={n <= page ? 'filled' : ''}/>)}
      <b>{page + 1}/3</b>
    </div>}
    <h2 id="sl-title" ref={heading} tabIndex={-1}>{label(page)}</h2>
    <small>{label(9)}</small>
    {page < 3 ? groups[page].map(([key,title,options]) => {
      const control = {
        id:'sk-'+key, required:true, value:values[key] ?? '',
        onChange:e => setValues({...values,[key]:e.target.value})
      }
      return <div key={key}>
        <label htmlFor={control.id}>{title[i]}</label>
        {options ? <select {...control}>
          <option value="">{label(4)}</option>
          {options.map(item => <option key={item[0]} value={item[0]}>{item[i]}</option>)}
        </select> : key === 'age'
          ? <input {...control} type="number" min="1" max="120" step="1" inputMode="numeric"/>
          : <input {...control} type="text" maxLength={50} pattern=".*\S.*"/>}
        {key==='goal' && values.goal==='Custom goal' && <>
          <label htmlFor="customGoal">{['My goal','నా లక్ష్యం','मेरा लक्ष्य'][i]}</label>
          <input id="customGoal" required maxLength={65} pattern=".*\S.*" value={values.custom || ''} onChange={e=>setValues({...values,custom:e.target.value})}/>
        </>}
      </div>
    }) : groups.map((group,n) => <section className="sk-review" key={n}>
      <button type="button" aria-label={label(10)+' '+label(n)} onClick={() => {setEditing(true);setPage(n)}}>{label(10)}</button>
      <h3>{label(n)}</h3>
      {group.map(([key,title]) => <p key={key}>{title[i]} — <strong>{describe(values,key,i)}</strong></p>)}
    </section>)}
    <div className="sk-nav">
      {page > 0 && !editing && <button type="button" onClick={() => setPage(page-1)}>{label(5)}</button>}
      <button key="advance" className="solid" type="submit">{initial && page===3 ? ['Save changes','మార్పులు సేవ్ చేయండి','बदलाव सहेजें'][i] : label(page===3 ? 8 : editing || page===2 ? 7 : 6)}</button>
    </div>
  </form>
}
