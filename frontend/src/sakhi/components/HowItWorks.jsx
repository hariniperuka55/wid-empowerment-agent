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
        <section className="how-it-works">
            <h2>{t.howTitle}</h2>
            <p className="how-subtitle">{t.howSubtitle}</p>

            <div className="steps-container">
                {steps.map((step, index) => (
                    <div className="step-item" key={index}>

                        <div className="step-icon">
                            <step.icon size={36} strokeWidth={1.6} />
                            <span>{index + 1}</span>
                        </div>

                        <h3>{step.title}</h3>
                        <p>{step.description}</p>

                    </div>
                ))}
            </div>
        </section>
    )
}