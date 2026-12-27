import { MessageCircle, Search, ClipboardCheck } from 'lucide-react'

export default function HowItWorks({ t }) {
  const steps = [
    {
      icon: MessageCircle,
      title: t.stepOne,
      description: t.stepOneDesc
    },
    {
      icon: Search,
      title: t.stepTwo,
      description: t.stepTwoDesc
    },
    {
      icon: ClipboardCheck,
      title: t.stepThree,
      description: t.stepThreeDesc
    }
  ]

  return (
    <section className="how-it-works" aria-labelledby="how-heading">
      <div className="section-shell">
        <div className="section-heading section-heading--center">
          <h2 id="how-heading">{t.howTitle}</h2>
          <p className="how-subtitle">{t.howSubtitle}</p>
        </div>

        <ol className="steps-container">
          {steps.map((step, index) => (
            <li className="step-item" key={index}>
              <div className="step-marker">
                <div className="step-icon">
                  <step.icon size={28} strokeWidth={1.65} aria-hidden="true" />
                </div>
                <span className="step-num" aria-hidden="true">0{index + 1}</span>
              </div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
