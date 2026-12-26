import { useMemo } from 'react'
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceLine,
} from 'recharts'
import { Pencil, Wallet, CalendarDays, Target, ArrowRight, PieChart as PieIcon, TrendingUp } from 'lucide-react'
import './planner.css'

const rupees = n => '₹' + Math.round(n).toLocaleString('en-IN')
const shortRupees = n => {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(1)}Cr`
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`
  if (n >= 1000) return `₹${Math.round(n / 1000)}k`
  return `₹${n}`
}
const WHOLE_RUPEE = /^\d{1,9}$/

const CHART_COLORS = {
  expenses: '#9B3019',
  savings: '#52632F',
  disposable: '#FFC7A0',
}

function buildProjectionPoints(saved, target, monthly) {
  const remaining = Math.max(0, target - saved)
  if (remaining <= 0 || monthly <= 0) return { points: [], capped: false, totalMonths: 0 }
  const totalMonths = Math.ceil(remaining / monthly)
  const horizon = Math.min(totalMonths, 120)
  const capped = totalMonths > 120

  // Sample at most 12 intervals (max 13 points), always including 0 and horizon.
  const steps = Math.min(horizon, 12)
  const monthSet = new Set([0, horizon])
  for (let s = 1; s < steps; s++) {
    monthSet.add(Math.round((s * horizon) / steps))
  }
  const sortedMonths = [...monthSet].sort((a, b) => a - b)
  const points = sortedMonths.map(m => ({
    month: m,
    projected: saved + m * monthly,
  }))
  return { points, capped, totalMonths }
}

function BudgetTooltip({ active, payload, income }) {
  if (!active || !payload?.length) return null
  const item = payload[0].payload
  const pct = income > 0 ? ((item.value / income) * 100).toFixed(1) : '0.0'
  return (
    <div className="mp-tooltip">
      <strong>{item.name}</strong>
      <span>{rupees(item.value)} ({pct}%)</span>
    </div>
  )
}

function ProjectionTooltip({ active, payload, monthPrefix, nowLabel, projectedLabel }) {
  if (!active || !payload?.length) return null
  const pt = payload[0].payload
  return (
    <div className="mp-tooltip">
      <strong>{pt.month === 0 ? nowLabel : `${monthPrefix} ${pt.month}`}</strong>
      <span>{projectedLabel}: {rupees(pt.projected)}</span>
    </div>
  )
}

export default function Planner({ L, goal, money, budget, setBudget, edit }) {
  const [saved, target] = money
  const [income, expenses, monthly] = budget.map(Number)
  const exceeded = target > 0 && saved > target
  const surplus = Math.max(0, saved - target)
  const remaining = Math.max(0, target - saved)
  const fieldValid = budget.map(v => WHOLE_RUPEE.test(v))
  const valid = fieldValid.every(Boolean)
  const available = valid ? income - expenses : 0
  const disposable = valid ? available - monthly : 0
  const months = valid && monthly > 0 ? Math.ceil(remaining / monthly) : 0

  const labels = [
    L('Monthly income', 'నెల ఆదాయం', 'मासिक आय'),
    L('Monthly expenses', 'నెల ఖర్చులు', 'मासिक खर्च'),
    L('Planned monthly savings', 'నెలకు పొదుపు చేయాలనుకున్న మొత్తం', 'हर महीने की बचत का लक्ष्य'),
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

  // Donut chart data (never negative; only rendered when valid & allocated <= income & income > 0)
  const expensesLabel = L('Expenses', 'ఖర్చులు', 'खर्च')
  const savingsLabel = L('Planned savings', 'పొదుపు ప్రణాళిక', 'बचत योजना')
  const disposableLabel = L('Remaining disposable', 'మిగిలిన ఆదాయం', 'शेष उपलब्ध राशि')

  const canRenderBudgetChart = valid && income > 0 && expenses <= income && disposable >= 0
  const budgetRows = [
    { key: 'expenses', name: expensesLabel, value: valid ? expenses : 0, color: CHART_COLORS.expenses },
    { key: 'savings', name: savingsLabel, value: valid ? monthly : 0, color: CHART_COLORS.savings },
    { key: 'disposable', name: disposableLabel, value: valid ? Math.max(0, disposable) : 0, color: CHART_COLORS.disposable },
  ]
  const pieData = budgetRows.filter(row => row.value > 0)

  // Savings projection chart data (strictly future projections from current saved)
  const canRenderProjection = valid && remaining > 0 && monthly > 0 && available >= monthly
  const { points: projectionPoints, capped: projectionCapped } = useMemo(
    () => (canRenderProjection ? buildProjectionPoints(saved, target, monthly) : { points: [], capped: false }),
    [canRenderProjection, saved, target, monthly]
  )

  const nowLabel = L('Now', 'ఇప్పుడు', 'अभी')
  const monthPrefix = L('M', 'నె', 'म')
  const projectedLabel = L('Projected savings', 'అంచనా పొదుపు', 'अनुमानित बचत')
  const targetLabel = L('Target', 'లక్ష్యం', 'लक्ष्य')

  return (
    <div className="mp">
      <section className="mp-goal">
        <div className="mp-label">
          <Target size={20} aria-hidden="true" />
          <span>{L('Savings goal', 'పొదుపు లక్ష్యం', 'बचत का लक्ष्य')}</span>
          <button type="button" onClick={edit}>
            <Pencil size={15} aria-hidden="true" />
            <span>{L('Edit amounts', 'మొత్తాలు మార్చండి', 'राशि बदलें')}</span>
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
          <span>{targetLabel} · {rupees(target)}</span>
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
        <section className="mp-panel mp-panel--input">
          <div className="sd-title">
            <span className="mp-title-inline"><Wallet size={20} aria-hidden="true" />{L('Monthly budget', 'నెల బడ్జెట్', 'मासिक बजट')}</span>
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
              'Demo amounts. Changes last until refresh or logout.',
              'నమూనా మొత్తాలు. రిఫ్రెష్ లేదా లాగ్ అవుట్ చేస్తే మార్పులు పోతాయి.',
              'उदाहरण राशि। रिफ्रेश या लॉग आउट पर बदलाव मिट जाएँगे।'
            )}
          </small>
        </section>

        <section className="mp-panel mp-panel--summary" aria-live="polite">
          <div className="sd-title">
            <span className="mp-title-inline"><CalendarDays size={20} aria-hidden="true" />{L('Your timeline', 'మీ వ్యవధి', 'समय का अनुमान')}</span>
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
            <b>{valid ? rupees(disposable) : '—'}</b>
          </div>
          {!message && (
            <small>
              {L(
                'Projection assumes the same savings each month, without interest.',
                'ప్రతి నెల ఒకే మొత్తం పొదుపు, వడ్డీ లేకుండా అంచనా.',
                'यह अनुमान बिना ब्याज के हर महीने समान बचत पर आधारित है।'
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

      {/* Recharts Visualisations */}
      <div className="mp-charts">
        <section
          className="mp-chart-card"
          aria-label={L('Monthly budget allocation chart', 'నెలవారీ బడ్జెట్ విభజన చార్ట్', 'मासिक बजट विभाजन चार्ट')}
        >
          <div className="mp-chart-head">
            <span className="mp-title-inline">
              <PieIcon size={19} aria-hidden="true" />
              <h3>{L('Monthly budget allocation', 'నెలవారీ బడ్జెట్ విభజన', 'मासिक बजट विभाजन')}</h3>
            </span>
            <span className="mp-chart-badge">{L('From your inputs', 'మీ వివరాల నుండి', 'आपके इनपुट से')}</span>
          </div>

          {canRenderBudgetChart && pieData.length > 0 ? (
            <div className="mp-donut-layout">
              <div className="mp-donut-box">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius="58%"
                      outerRadius="86%"
                      paddingAngle={pieData.length > 1 ? 2 : 0}
                      stroke="none"
                      isAnimationActive={true}
                    >
                      {pieData.map(entry => (
                        <Cell key={entry.key} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<BudgetTooltip income={income} />} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mp-donut-center" aria-hidden="true">
                  <span>{L('Income', 'ఆదాయం', 'आय')}</span>
                  <strong>{shortRupees(income)}</strong>
                </div>
              </div>

              <ul className="mp-legend" aria-label={L('Budget breakdown summary', 'బడ్జెట్ సారాంశం', 'बजट सारांश')}>
                {budgetRows.map(row => {
                  const pct = income > 0 ? ((row.value / income) * 100).toFixed(1) : '0.0'
                  return (
                    <li key={row.key}>
                      <span className="mp-swatch" style={{ backgroundColor: row.color }} aria-hidden="true" />
                      <span className="mp-legend-name">{row.name}</span>
                      <strong>{rupees(row.value)}</strong>
                      <small>{pct}%</small>
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : (
            <div className="mp-chart-empty" role="status">
              <p>
                {!valid
                  ? L('Enter valid whole-rupee amounts to display your budget allocation.', 'బడ్జెట్ చార్ట్ చూడటానికి సరైన మొత్తాలు నమోదు చేయండి.', 'बजट चार्ट देखने के लिए सही राशि दर्ज करें।')
                  : expenses > income
                    ? L(`Expenses exceed income by ${rupees(expenses - income)}. Reduce expenses or increase income to view allocation.`, `ఖర్చులు ఆదాయం కంటే ${rupees(expenses - income)} ఎక్కువగా ఉన్నాయి. చార్ట్ కోసం మొత్తాలను సవరించండి.`, `खर्च आय से ${rupees(expenses - income)} अधिक है। चार्ट देखने के लिए राशि बदलें।`)
                    : disposable < 0
                      ? L(`Expenses and planned savings exceed income by ${rupees(Math.abs(disposable))}. Adjust values to avoid overspending.`, `ఖర్చులు, పొదుపు ఆదాయం కంటే ${rupees(Math.abs(disposable))} ఎక్కువగా ఉన్నాయి.`, `खर्च और बचत आय से ${rupees(Math.abs(disposable))} अधिक है।`)
                      : L('Enter a positive monthly income to visualise your budget split.', 'బడ్జెట్ విభజన చూడటానికి నెలవారీ ఆదాయం నమోదు చేయండి.', 'बजट विभाजन देखने के लिए मासिक आय दर्ज करें।')}
              </p>
            </div>
          )}
        </section>

        <section
          className="mp-chart-card"
          aria-label={L('Savings projection chart', 'పొదుపు అంచనా చార్ట్', 'बचत अनुमान चार्ट')}
        >
          <div className="mp-chart-head">
            <span className="mp-title-inline">
              <TrendingUp size={19} aria-hidden="true" />
              <h3>{L('Savings projection', 'పొదుపు అంచనా', 'बचत का अनुमान')}</h3>
            </span>
            <span className="mp-chart-badge mp-chart-badge--sage">{L('Projection · No interest', 'అంచనా · వడ్డీ లేదు', 'अनुमान · बिना ब्याज')}</span>
          </div>

          {canRenderProjection && projectionPoints.length > 0 ? (
            <>
              <div className="mp-line-box">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={projectionPoints} margin={{ top: 16, right: 18, left: 4, bottom: 6 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EAD8CA" vertical={false} />
                    <XAxis
                      dataKey="month"
                      tickFormatter={m => (m === 0 ? nowLabel : `${monthPrefix}${m}`)}
                      tick={{ fill: '#71564A', fontSize: 12 }}
                      axisLine={{ stroke: '#EAD8CA' }}
                      tickLine={false}
                    />
                    <YAxis
                      tickFormatter={shortRupees}
                      tick={{ fill: '#71564A', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      width={56}
                      domain={[0, Math.max(target, projectionPoints[projectionPoints.length - 1]?.projected || target)]}
                    />
                    <Tooltip
                      content={
                        <ProjectionTooltip
                          monthPrefix={monthPrefix}
                          nowLabel={nowLabel}
                          projectedLabel={projectedLabel}
                        />
                      }
                    />
                    <ReferenceLine
                      y={target}
                      stroke="#52632F"
                      strokeDasharray="6 4"
                      strokeWidth={2}
                      label={{
                        value: `${targetLabel}: ${shortRupees(target)}`,
                        position: 'insideTopRight',
                        fill: '#3D4B21',
                        fontSize: 11.5,
                        fontWeight: 600,
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="projected"
                      stroke="#9B3019"
                      strokeWidth={3}
                      dot={{ r: 3.5, fill: '#9B3019', strokeWidth: 0 }}
                      activeDot={{ r: 5.5, fill: '#782008' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="mp-chart-note">
                {projectionCapped
                  ? L(
                    `Showing the first 120 months of your ${months.toLocaleString('en-IN')}-month projection. Increase monthly savings to reach ${rupees(target)} sooner.`,
                    `మొత్తం ${months.toLocaleString('en-IN')} నెలలలో మొదటి 120 నెలల అంచనా చూపబడుతోంది.`,
                    `कुल ${months.toLocaleString('en-IN')} महीनों में पहले 120 महीनों का अनुमान दिखाया गया है।`
                  )
                  : L(
                    `Projected from ${rupees(saved)} today at ${rupees(monthly)}/month until reaching ${rupees(target)} in ${months.toLocaleString('en-IN')} ${unitLabel}.`,
                    `ఇప్పటి ${rupees(saved)} నుండి నెలకు ${rupees(monthly)} చొప్పున ${months.toLocaleString('en-IN')} ${unitLabel}లో ${rupees(target)} లక్ష్యానికి చేరుకునే అంచనా.`,
                    `आज की ${rupees(saved)} बचत से ${rupees(monthly)}/माह जोड़कर ${months.toLocaleString('en-IN')} ${unitLabel} में ${rupees(target)} का अनुमान।`
                  )}
              </p>
            </>
          ) : (
            <div className="mp-chart-empty" role="status">
              <p>
                {exceeded
                  ? L(`Your current savings (${rupees(saved)}) already exceed the target (${rupees(target)}) by ${rupees(surplus)}.`, `మీ పొదుపు (${rupees(saved)}) ఇప్పటికే లక్ష్యం (${rupees(target)}) కంటే ${rupees(surplus)} ఎక్కువగా ఉంది.`, `आपकी वर्तमान बचत (${rupees(saved)}) लक्ष्य (${rupees(target)}) से ${rupees(surplus)} अधिक है।`)
                  : !remaining
                    ? L('Congratulations — your savings target is already reached!', 'అభినందనలు — మీ పొదుపు లక్ష్యం పూర్తయింది!', 'बधाई हो — आपका बचत लक्ष्य पूरा हो चुका है!')
                    : L('Enter a valid monthly savings amount within your available surplus to plot your projection.', 'అంచనా చార్ట్ కోసం అందుబాటులో ఉన్న మొత్తం లోపల నెలవారీ పొదుపు నమోదు చేయండి.', 'अनुमान चार्ट देखने के लिए उपलब्ध राशि के भीतर मासिक बचत दर्ज करें।')}
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
