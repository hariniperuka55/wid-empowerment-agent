import { Pencil, Wallet, CalendarDays, Target, ArrowRight } from 'lucide-react'
import './planner.css'

const rupees = n => '₹' + n.toLocaleString('en-IN')
const WHOLE_RUPEE = /^\d{1,9}$/

export default function Planner({ L, goal, money, budget, setBudget, edit }) {
  const [saved, target] = money
  const [income, expenses, monthly] = budget.map(Number)
  const exceeded = target > 0 && saved > target
  const surplus = Math.max(0, saved - target)
  const remaining = Math.max(0, target - saved)
  const fieldValid = budget.map(v => WHOLE_RUPEE.test(v))
  const valid = fieldValid.every(Boolean)
  const available = valid ? income - expenses : 0
  const months = valid && monthly > 0 ? Math.ceil(remaining / monthly) : 0
  const labels = [
    L('Monthly income', 'నెల ఆదాయం', 'मासिक आय'),
    L('Monthly expenses', 'నెల ఖర్చులు', 'मासिक खर्च'),
    L('Planned monthly savings', 'నెలకు పొదుపు చేయాలనుకున్న మొత్తం', 'हर महीने की बचत का लक्ष्य')
  ]
  const fieldNames = ['income', 'expenses', 'monthly']
  const wholeError = L(
    'Enter 0 or more in whole rupees.',
    '0 లేదా అంతకంటే ఎక్కువ పూర్ణ రూపాయల్లో నమోదు చేయండి.',
    '0 या उससे अधिक पूरे रुपये दर्ज करें।'
  )

  const message =
    !valid ? L('Enter whole rupees in all three fields.', 'మూడు మొత్తాలు పూర్ణ రూపాయల్లో నమోదు చేయండి.', 'तीनों राशि पूरे रुपयों में भरें।')
      : exceeded ? L(
        `Goal exceeded by ${rupees(surplus)}!`,
        `లక్ష్యాన్ని ${rupees(surplus)} అదనంగా చేరుకున్నారు!`,
        `लक्ष्य से ${rupees(surplus)} अधिक बचत हुई!`
      )
      : !remaining ? L('Goal reached!', 'లక్ష్యం చేరుకున్నారు!', 'लक्ष्य पूरा हुआ!')
      : available < 0 ? L('Expenses exceed income.', 'ఖర్చులు ఆదాయం కంటే ఎక్కువ.', 'खर्च आय से ज़्यादा है।')
      : income === 0 && expenses === 0 && monthly === 0 ? L(
        'Enter your monthly income and savings to see a timeline.',
        'వ్యవధి కోసం నెల ఆదాయం, పొదుపు నమోదు చేయండి.',
        'समय जानने के लिए मासिक आय और बचत भरें।'
      )
      : available === 0 ? L(
        'No surplus left after expenses. Adjust income or expenses to save.',
        'ఖర్చుల తర్వాత పొదుపుకు మొత్తం మిగలలేదు. ఆదాయం లేదా ఖర్చులు మార్చండి.',
        'खर्च के बाद कोई राशि नहीं बची। बचत के लिए आय या खर्च बदलें।'
      )
      : monthly > available ? L(
        'Planned savings exceed the available amount.',
        'అందుబాటులో ఉన్న మొత్తం కంటే పొదుపు ఎక్కువ.',
        'बचत का लक्ष्य उपलब्ध राशि से ज़्यादा है।'
      )
      : !monthly ? L(
        'Enter monthly savings to see a timeline.',
        'వ్యవధి కోసం నెల పొదుపు నమోదు చేయండి.',
        'समय जानने के लिए मासिक बचत भरें।'
      )
      : null

  const isWarning = !valid || (remaining > 0 && (available < 0 || available === 0 || monthly > available))
  const change = (index, value) => setBudget(budget.map((v, n) => (n === index ? value : v)))
  const unitLabel = months === 1 ? L('month', 'నెల', 'महीना') : L('months', 'నెలలు', 'महीने')
  const progressValue = Math.min(Math.max(0, saved), Math.max(1, target))

  return (
    <div className="mp">
      <section className="mp-goal">
        <div className="mp-label">
          <Target size={21} aria-hidden="true" />
          {L('Savings goal', 'పొదుపు లక్ష్యం', 'बचत का लक्ष्य')}
          <button type="button" onClick={edit}>
            <Pencil size={16} aria-hidden="true" />
            {L('Edit amounts', 'మొత్తాలు మార్చండి', 'राशि बदलें')}
          </button>
        </div>
        <h3>{goal}</h3>
        <progress
          max={Math.max(1, target)}
          value={progressValue}
          aria-label={goal}
          aria-valuetext={
            exceeded
              ? L(`${rupees(saved)} saved, ${rupees(surplus)} above target`, `${rupees(saved)} పొదుపు, లక్ష్యం కంటే ${rupees(surplus)} ఎక్కువ`, `${rupees(saved)} बचत, लक्ष्य से ${rupees(surplus)} अधिक`)
              : `${rupees(saved)} / ${rupees(target)}`
          }
        />
        <div className="mp-line">
          <span>{rupees(saved)} {L('saved', 'పొదుపు', 'की बचत')}</span>
          <span>{L('Target', 'లక్ష్యం', 'लक्ष्य')} · {rupees(target)}</span>
        </div>
        {exceeded && (
          <strong className="mp-exceeded" role="status">
            {L(
              `Goal exceeded by ${rupees(surplus)}`,
              `లక్ష్యం కంటే ${rupees(surplus)} ఎక్కువ`,
              `लक्ष्य से ${rupees(surplus)} अधिक`
            )}
          </strong>
        )}
      </section>
      <div className="mp-grid">
        <section>
          <div className="sd-title">
            <Wallet aria-hidden="true" />
            {L('Monthly budget', 'నెల బడ్జెట్', 'मासिक बजट')}
          </div>
          {labels.map((label, n) => {
            const invalid = !fieldValid[n]
            const errId = `mp-err-${fieldNames[n]}`
            return (
              <label key={fieldNames[n]}>
                {label}
                <span className={invalid ? 'is-invalid' : undefined}>
                  ₹
                  <input
                    name={fieldNames[n]}
                    value={budget[n]}
                    inputMode="numeric"
                    maxLength={10}
                    onChange={e => change(n, e.target.value.replace(/[,₹\s]/g, ''))}
                    aria-invalid={invalid}
                    aria-describedby={invalid ? errId : undefined}
                  />
                </span>
                {invalid && (
                  <small className="mp-field-error" id={errId} role="alert">
                    {wholeError}
                  </small>
                )}
              </label>
            )
          })}
          <small>
            {L(
              'Sample amounts. Changes last until refresh or logout.',
              'నమూనా మొత్తాలు. రిఫ్రెష్ లేదా లాగ్ అవుట్ చేస్తే మార్పులు పోతాయి.',
              'उदाहरण राशि। रिफ्रेश या लॉग आउट पर बदलाव मिट जाएँगे।'
            )}
          </small>
        </section>
        <section aria-live="polite">
          <div className="sd-title">
            <CalendarDays aria-hidden="true" />
            {L('Your timeline', 'మీ వ్యవధి', 'समय का अनुमान')}
          </div>
          <div className={`mp-result${isWarning ? ' is-error' : ''}`}>
            {message || (
              <>
                <strong>{months.toLocaleString('en-IN')}</strong> {unitLabel}
              </>
            )}
          </div>
          <div className="mp-line">
            <span>
              {exceeded
                ? L('Above target', 'లక్ష్యం కంటే అదనం', 'लक्ष्य से अधिक')
                : L('Left to save', 'ఇంకా పొదుపు చేయాల్సినది', 'बाकी लक्ष्य')}
            </span>
            <b>{rupees(exceeded ? surplus : remaining)}</b>
          </div>
          <div className="mp-line">
            <span>{L('After expenses', 'ఖర్చుల తర్వాత', 'खर्च के बाद')}</span>
            <b>{valid ? rupees(available) : '—'}</b>
          </div>
          <div className="mp-line">
            <span>{L('After planned savings', 'పొదుపు తర్వాత', 'बचत के बाद')}</span>
            <b>{valid ? rupees(available - monthly) : '—'}</b>
          </div>
          {!message && (
            <small>
              {L(
                'Assumes the same savings each month, without interest.',
                'ప్రతి నెల ఒకే మొత్తం, వడ్డీ లేకుండా.',
                'हर महीने समान बचत, बिना ब्याज के।'
              )}
            </small>
          )}
          {valid && remaining > 0 && available > 0 && monthly > available && (
            <button type="button" className="solid" onClick={() => change(2, String(available))}>
              {L('Use', 'మార్చండి', 'चुनें')} {rupees(available)} <ArrowRight size={16} />
            </button>
          )}
        </section>
      </div>
    </div>
  )
}
