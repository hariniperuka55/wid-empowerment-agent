import { useState } from 'react'
import { Bookmark, Search, SlidersHorizontal, ChevronRight, ArrowRight, X } from 'lucide-react'
import { catalog, recommendations } from './catalog'
import { describe } from './fields'
import './schemes.css'

export default function Schemes({ start, i, profile, saved, setSaved, Modal, lang, closeText }) {
  const [filter, setFilter] = useState(start)
  const [query, setQuery] = useState('')
  const [onlySaved, setOnlySaved] = useState(false)
  const [options, setOptions] = useState(false)
  const [sort, setSort] = useState(false)
  const [detailId, setDetailId] = useState(null)
  const [answer, setAnswer] = useState(null)
  const L = (...labels) => labels[i] ?? labels[0]
  const categories = [
    L('All', 'అన్నీ', 'सभी'),
    L('Education', 'విద్య', 'शिक्षा'),
    L('Business', 'వ్యాపారం', 'व्यापार'),
    L('Agriculture', 'వ్యవసాయం', 'खेती'),
    L('Savings', 'పొదుపు', 'बचत'),
    L('Health', 'ఆరోగ్యం', 'स्वास्थ्य')
  ]
  const items = catalog(L)
  const picks = recommendations(profile)
  const recommendedItems = picks.map(id => items.find(item => item.id === id)).filter(Boolean)
  const active = detailId !== null ? items.find(item => item.id === detailId) || null : null
  const search = L('Search by scheme name or keyword', 'పథకం పేరు లేదా పదంతో వెతకండి', 'योजना का नाम या शब्द खोजें')
  const normalizedQuery = query.trim().toLowerCase()
  const found = items
    .filter(x =>
      (!filter || filter === x.category) &&
      (!onlySaved || saved.includes(x.id)) &&
      [x.name, x.benefit, categories[x.category]].join(' ').toLowerCase().includes(normalizedQuery)
    )
    .sort((a, b) =>
      sort
        ? a.name.localeCompare(b.name, lang)
        : Number(picks.includes(b.id)) - Number(picks.includes(a.id))
    )

  function openDetail(id) {
    setAnswer(null)
    setDetailId(id)
  }

  function closeDetail() {
    setDetailId(null)
    setAnswer(null)
  }

  function mark(x) {
    const on = saved.includes(x.id)
    return (
      <button
        type="button"
        className="sakhi-schemes-mark"
        aria-pressed={on}
        aria-label={L('Save', 'భద్రపరచు', 'सहेजें') + ' ' + x.name}
        onClick={() => setSaved(on ? saved.filter(n => n !== x.id) : [...saved, x.id])}
      >
        <Bookmark size={20} fill={on ? 'currentColor' : 'none'} />
      </button>
    )
  }

  const reset = () => {
    setFilter(0)
    setQuery('')
    setOnlySaved(false)
    setSort(false)
  }
  const clear = L('Clear filters', 'ఫిల్టర్లు తీసివేయండి', 'फ़िल्टर हटाएँ')

  return (
    <div className="sakhi-schemes">
      {!onlySaved && !start && (
        <>
          <div className="sd-title">{L('Recommended for you', 'మీ కోసం సూచనలు', 'आपके लिए सुझाव')}</div>
          <p>
            {L('Your profile', 'మీ వివరాలు', 'आपकी प्रोफ़ाइल')} · {describe(profile, 'job', i)} · {describe(profile, 'goal', i)}
          </p>
          <div className="duo">
            {recommendedItems.map(x => (
              <section key={x.id}>
                <div className="tag">
                  <x.Icon size={23} />
                  {categories[x.category]}
                  {mark(x)}
                </div>
                <h3>{x.name}</h3>
                <p>{x.benefit}</p>
                <button type="button" className="view" onClick={() => openDetail(x.id)}>
                  {L('View details', 'వివరాలు', 'विवरण देखें')}
                  <ArrowRight size={17} />
                </button>
              </section>
            ))}
          </div>
        </>
      )}
      <div className="sd-title">
        {onlySaved ? L('Saved schemes', 'భద్రపరచిన పథకాలు', 'सहेजी गई योजनाएँ') : L('All schemes', 'అన్ని పథకాలు', 'सभी योजनाएँ')}
        <button
          type="button"
          aria-pressed={onlySaved}
          onClick={() => {
            reset()
            setOnlySaved(!onlySaved)
          }}
        >
          <Bookmark size={17} fill={onlySaved ? 'currentColor' : 'none'} />
          {onlySaved ? categories[0] : L('Saved', 'భద్రపరచినవి', 'सहेजी गई')} {!onlySaved && saved.length > 0 && saved.length}
        </button>
      </div>
      <div className="search">
        <Search size={20} aria-hidden="true" />
        <input
          type="search"
          aria-label={search}
          placeholder={search}
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button
          type="button"
          aria-expanded={options}
          aria-controls="sakhi-scheme-options"
          onClick={() => setOptions(!options)}
        >
          <SlidersHorizontal size={18} aria-hidden="true" />
          {L('Filters', 'ఫిల్టర్లు', 'फ़िल्टर')}
        </button>
      </div>
      {options && (
        <div className="sakhi-schemes-options" id="sakhi-scheme-options">
          <label>
            <input type="checkbox" checked={sort} onChange={() => setSort(!sort)} />
            {L('Sort by name', 'పేరు ప్రకారం', 'नाम के अनुसार')}
          </label>
          <label>
            <input type="checkbox" checked={onlySaved} onChange={() => setOnlySaved(!onlySaved)} />
            {L('Saved only', 'భద్రపరచినవి మాత్రమే', 'केवल सहेजी गई')}
          </label>
          <button type="button" onClick={reset}>{clear}</button>
        </div>
      )}
      <div className="chips" role="group" aria-label={L('Scheme categories', 'పథకాల వర్గాలు', 'योजना श्रेणियाँ')}>
        {categories.map((label, n) => (
          <button type="button" key={n} aria-pressed={filter === n} onClick={() => setFilter(n)}>
            {label}
          </button>
        ))}
      </div>
      <div className="list">
        {found.map(x => (
          <div key={x.id}>
            <button type="button" className="sakhi-schemes-item" onClick={() => openDetail(x.id)}>
              <span><x.Icon size={25} aria-hidden="true" /></span>
              <div>
                <b>{x.name}</b>
                <p>{categories[x.category]}</p>
              </div>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            {mark(x)}
          </div>
        ))}
      </div>
      {!found.length && (
        <div className="sakhi-schemes-empty" role="status">
          <p>{L('No schemes found.', 'పథకాలు కనిపించలేదు.', 'कोई योजना नहीं मिली।')}</p>
          <button type="button" onClick={reset}>{clear}</button>
        </div>
      )}
      {active && (
        <Modal
          className="sd-popup sakhi-schemes-detail"
          lang={lang}
          labelledBy="sakhi-scheme-detail-title"
          exit={closeDetail}
        >
          <button type="button" className="dismiss" aria-label={closeText} onClick={closeDetail}>
            <X />
          </button>
          <h2 id="sakhi-scheme-detail-title">{active.name}</h2>
          <p className="sakhi-schemes-note">
            {L(
              'Fictional example. No real applications or eligibility decisions.',
              'నమూనా మాత్రమే. నిజమైన దరఖాస్తు లేదా అర్హత నిర్ణయం కాదు.',
              'काल्पनिक उदाहरण। वास्तविक आवेदन या पात्रता का निर्णय नहीं।'
            )}
          </p>
          <b>{L('Benefit', 'ప్రయోజనం', 'लाभ')}</b>
          <p>{active.benefit}</p>
          <b>{L('Sample documents', 'నమూనా పత్రాలు', 'उदाहरण दस्तावेज़')}</b>
          <p>{active.document}</p>
          <b>{L('Application steps', 'దరఖాస్తు విధానం', 'आवेदन के चरण')}</b>
          <p>
            {L(
              'Check the rules, prepare documents and apply through the official portal.',
              'నియమాలు చూసి, పత్రాలు సిద్ధం చేసి అధికారిక పోర్టల్‌లో దరఖాస్తు చేయండి.',
              'नियम जाँचें, दस्तावेज़ तैयार करें और आधिकारिक पोर्टल पर आवेदन करें।'
            )}
          </p>
          {answer === null ? (
            <button type="button" className="solid" onClick={() => setAnswer('ask')}>
              {L('Check eligibility · Demo', 'అర్హత చూడండి · నమూనా', 'पात्रता जाँचें · डेमो')}
            </button>
          ) : (
            <>
              <b>{active.question}</b>
              <div className="sakhi-schemes-options">
                {[L('Yes', 'అవును', 'हाँ'), L('No', 'కాదు', 'नहीं')].map((a, n) => (
                  <button
                    type="button"
                    className="solid"
                    key={n}
                    aria-pressed={answer === n}
                    onClick={() => setAnswer(n)}
                  >
                    {a}
                  </button>
                ))}
              </div>
              <div role="status">
                {answer === 0
                  ? L('Matches this sample condition.', 'నమూనా షరతు సరిపోలింది.', 'उदाहरण की शर्त पूरी हुई।')
                  : answer === 1
                    ? L('This sample condition is unmet.', 'నమూనా షరతు సరిపోలలేదు.', 'उदाहरण की शर्त पूरी नहीं हुई।')
                    : ''}
              </div>
            </>
          )}
        </Modal>
      )}
    </div>
  )
}
