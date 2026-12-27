import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight, Check, ClipboardCheck, Coins, Landmark,
  MessageCircle, Plus, Search, ShieldCheck
} from 'lucide-react'
import PublicLayout from '../components/PublicLayout'
import { useTranslation } from '../hooks/useTranslation'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useAuth } from '../context/AuthContext'
import whyArtwork from '../sakhi/components/WhySakhi/women.webp'
import '../sakhi/components/WhySakhi/why.css'

export default function LandingPage() {
  const { t } = useTranslation()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [openFaq, setOpenFaq] = useState(null)
  useDocumentTitle('titles.home')

  const serviceCards = [
    { key: 'find', to: '/schemes', Icon: Landmark, tone: 'peach' },
    { key: 'save', to: '/money-planner', Icon: Coins, tone: 'cream' },
    { key: 'check', to: '/scam-checker', Icon: ShieldCheck, tone: 'sage' },
  ]

  const steps = [
    { Icon: MessageCircle, title: t('landing.step1Title'), desc: t('landing.step1Desc') },
    { Icon: Search, title: t('landing.step2Title'), desc: t('landing.step2Desc') },
    { Icon: ClipboardCheck, title: t('landing.step3Title'), desc: t('landing.step3Desc') },
  ]

  const whyPoints = t('landing.whyPoints')
  const whyRoles = t('landing.whyRoles')
  const faqs = t('landing.faqs')

  return (
    <PublicLayout>
      <section className="hero">
        <div className="hero-inner">
          <h1>
            {t('landing.heroFirst')}
            <em>{t('landing.heroNext')}</em>
          </h1>
          <p>{t('landing.heroDesc')}</p>
          <div className="actions">
            <Link to="/schemes" className="btn-hero-primary">
              {t('landing.exploreSchemes')} <ArrowRight size={19} aria-hidden="true" />
            </Link>
            <Link to="/ask-sakhi" className="btn-hero-secondary">
              <MessageCircle size={19} aria-hidden="true" /> {t('landing.askSakhi')}
            </Link>
          </div>
        </div>
      </section>

      <section className="help" aria-labelledby="help-heading">
        <div className="section-shell">
          <div className="section-heading">
            <h2 id="help-heading">{t('landing.helpTitle')}</h2>
            <p>{t('landing.helpSubtitle')}</p>
          </div>
          <div className="cards">
            {serviceCards.map(({ key, to, Icon, tone }) => (
              <Link key={key} to={to} className={`service-card service-card--${tone}`}>
                <span className="service-card-icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.75} />
                </span>
                <span className="service-card-title">
                  {t(key === 'find' ? 'landing.cardFind' : key === 'save' ? 'landing.cardSave' : 'landing.cardCheck')}
                </span>
                <span className="service-card-desc">
                  {t(key === 'find' ? 'landing.cardFindDesc' : key === 'save' ? 'landing.cardSaveDesc' : 'landing.cardCheckDesc')}
                </span>
                <span className="service-card-link" aria-hidden="true">
                  <ArrowRight size={18} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="how-it-works" aria-labelledby="how-heading">
        <div className="section-shell">
          <div className="section-heading section-heading--center">
            <h2 id="how-heading">{t('landing.howTitle')}</h2>
            <p className="how-subtitle">{t('landing.howSubtitle')}</p>
          </div>
          <ol className="steps-container">
            {steps.map((step, index) => (
              <li className="step-item" key={index}>
                <div className="step-marker">
                  <div className="step-icon">
                    <step.Icon size={28} strokeWidth={1.65} aria-hidden="true" />
                  </div>
                  <span className="step-num" aria-hidden="true">0{index + 1}</span>
                </div>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="why-sakhi" aria-labelledby="why-heading">
        <div className="why-inner">
          <figure className="why-media">
            <img src={whyArtwork} alt={t('landing.whyRolesTitle')} loading="lazy" width="1122" height="1402" />
          </figure>
          <div className="why-copy">
            <h2 id="why-heading">{t('landing.whyHeading')}</h2>
            <p className="why-intro">{t('landing.whyIntro')}</p>
            <ul className="why-list">
              {Array.isArray(whyPoints) && whyPoints.map(point => (
                <li key={point}>
                  <span className="why-check" aria-hidden="true">
                    <Check size={15} strokeWidth={3} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="why-roles">
              <span className="why-roles-label">{t('landing.whyRolesTitle')}</span>
              <ul aria-label={t('landing.whyRolesTitle')}>
                {Array.isArray(whyRoles) && whyRoles.map(role => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
            </div>
            <button type="button" className="solid why-cta" onClick={() => navigate('/ask-sakhi')}>
              {t('landing.askSakhi')} <ArrowRight aria-hidden="true" size={19} />
            </button>
          </div>
        </div>
      </section>

      <section className="faq-section" id="faq" aria-labelledby="faq-heading">
        <div className="section-shell">
          <div className="section-heading section-heading--center">
            <h2 id="faq-heading">{t('landing.faqHeading')}</h2>
          </div>
          <div className="faq-container">
            {Array.isArray(faqs) && faqs.map(([q, a], idx) => {
              const isOpen = openFaq === idx
              return (
                <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={idx}>
                  <h3>
                    <button
                      type="button"
                      className="faq-question"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${idx}`}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{q}</span>
                      <span className="faq-icon" aria-hidden="true">
                        <Plus size={20} strokeWidth={2.2} />
                      </span>
                    </button>
                  </h3>
                  <div id={`faq-answer-${idx}`} className={`faq-panel${isOpen ? ' is-open' : ''}`} role="region" aria-hidden={!isOpen}>
                    <div className="faq-answer"><p>{a}</p></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="final-cta" aria-labelledby="final-cta-heading">
        <div className="section-shell">
          <div className="final-cta-card">
            <div className="final-cta-copy">
              <span className="final-cta-eyebrow">{t('landing.ctaEyebrow')}</span>
              <h2 id="final-cta-heading">{t('landing.ctaTitle')}</h2>
              <p>{t('landing.ctaDesc')}</p>
            </div>
            <div className="final-cta-actions">
              <Link to={isAuthenticated ? '/dashboard' : '/login'} className="btn-hero-primary">
                {isAuthenticated ? t('nav.dashboard') : t('landing.ctaPrimary')} <ArrowRight size={19} aria-hidden="true" />
              </Link>
              <Link to="/ask-sakhi" className="btn-hero-secondary">
                <MessageCircle size={19} aria-hidden="true" /> {t('landing.askSakhi')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}
