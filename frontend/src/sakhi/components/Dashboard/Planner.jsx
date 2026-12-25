import {Pencil, Wallet, CalendarDays, Target, ArrowRight} from 'lucide-react'
import './planner.css'

const rupees=n=>'₹'+n.toLocaleString('en-IN')
export default function Planner({L,goal,money,budget,setBudget,edit}){
  const [saved,target]=money
  const [income,expenses,monthly]=budget.map(Number)
  const remaining=Math.max(0,target-saved)
  const valid=budget.every(v=>/^\d{1,9}$/.test(v))
  const available=income-expenses
  const months=monthly>0?Math.ceil(remaining/monthly):0
  const labels=[
    L('Monthly income','నెల ఆదాయం','मासिक आय'),
    L('Monthly expenses','నెల ఖర్చులు','मासिक खर्च'),
    L('Planned monthly savings','నెలకు పొదుపు చేయాలనుకున్న మొత్తం','हर महीने की बचत का लक्ष्य')]
  const message=!valid?L('Enter whole rupees in all three fields.','మూడు మొత్తాలు పూర్ణ రూపాయల్లో నమోదు చేయండి.','तीनों राशि पूरे रुपयों में भरें।'):
    !remaining?L('Goal reached!','లక్ష్యం చేరుకున్నారు!','लक्ष्य पूरा हुआ!'):
    available<0?L('Expenses exceed income.','ఖర్చులు ఆదాయం కంటే ఎక్కువ.','खर्च आय से ज़्यादा है।'):
    monthly>available?L('Planned savings exceed the available amount.','అందుబాటులో ఉన్న మొత్తం కంటే పొదుపు ఎక్కువ.','बचत का लक्ष्य उपलब्ध राशि से ज़्यादा है।'):
    !monthly?L('Enter monthly savings to see a timeline.','వ్యవధి కోసం నెల పొదుపు నమోదు చేయండి.','समय जानने के लिए मासिक बचत भरें।'):null
  const change=(index,value)=>setBudget(budget.map((v,n)=>n===index?value:v))
  return <div className="mp">
    <section className="mp-goal">
      <div className="mp-label"><Target size={21}/>{L('Savings goal','పొదుపు లక్ష్యం','बचत का लक्ष्य')}
        <button onClick={edit}><Pencil size={16}/>{L('Edit amounts','మొత్తాలు మార్చండి','राशि बदलें')}</button>
      </div>
      <h3>{goal}</h3>
      <progress max={target} value={Math.min(saved,target)} aria-label={goal}/>
      <div className="mp-line"><span>{rupees(saved)} {L('saved','పొదుపు','की बचत')}</span><span>{L('Target','లక్ష్యం','लक्ष्य')} · {rupees(target)}</span></div>
    </section>
    <div className="mp-grid">
      <section>
        <div className="sd-title"><Wallet/>{L('Monthly budget','నెల బడ్జెట్','मासिक बजट')}</div>
        {labels.map((label,n)=><label key={n}>{label}
          <span>₹<input name={['income','expenses','monthly'][n]} value={budget[n]} inputMode="numeric" maxLength={9}
            onChange={e=>change(n,e.target.value.replace(/[, ]/g,''))} aria-invalid={!/^\d{1,9}$/.test(budget[n])}/></span>
        </label>)}
        <small>{L('Sample amounts. Changes last until refresh or logout.','నమూనా మొత్తాలు. రిఫ్రెష్ లేదా లాగ్ అవుట్ చేస్తే మార్పులు పోతాయి.','उदाहरण राशि। रिफ्रेश या लॉग आउट पर बदलाव मिट जाएँगे।')}</small>
      </section>
      <section aria-live="polite">
        <div className="sd-title"><CalendarDays/>{L('Your timeline','మీ వ్యవధి','समय का अनुमान')}</div>
        <div className="mp-result">{message||<><strong>{months.toLocaleString('en-IN')}</strong> {L(months===1?'month':'months','నెలలు','महीने')}</>}</div>
        <div className="mp-line"><span>{L('Left to save','ఇంకా పొదుపు చేయాల్సినది','बाकी लक्ष्य')}</span><b>{rupees(remaining)}</b></div>
        <div className="mp-line"><span>{L('After expenses','ఖర్చుల తర్వాత','खर्च के बाद')}</span><b>{valid?rupees(available):'—'}</b></div>
        <div className="mp-line"><span>{L('After planned savings','పొదుపు తర్వాత','बचत के बाद')}</span><b>{valid?rupees(available-monthly):'—'}</b></div>
        {!message&&<small>{L('Assumes the same savings each month, without interest.','ప్రతి నెల ఒకే మొత్తం, వడ్డీ లేకుండా.','हर महीने समान बचत, बिना ब्याज के।')}</small>}
        {valid&&remaining>0&&available>0&&monthly>available&&<button className="solid" onClick={()=>change(2,String(available))}>{L('Use','మార్చండి','चुनें')} {rupees(available)} <ArrowRight size={16}/></button>}
      </section>
    </div>
  </div>
}
