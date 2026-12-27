import { DEMO_SCHEMES, getSchemeText } from './schemes'
import { computeSavingsMetrics, formatINR } from '../utils/finance'

export function getRecommendedSchemeIds(profile) {
  if (!profile) return ['savings-starter', 'women-in-business']
  const byJob = {
    'software-it': 'digital-skills-fellowship',
    healthcare: 'family-health-cover',
    student: 'higher-education-grant',
    farmer: 'farm-equipment-support',
    entrepreneur: 'women-in-business',
    'business-owner': 'women-in-business',
    'self-employed': 'women-in-business',
    freelancer: 'digital-skills-fellowship',
    retired: 'family-health-cover',
    'looking-for-work': 'digital-skills-fellowship',
  }[profile.occupation]

  const goalText = profile.goal === 'custom' ? (profile.customGoal || '') : (profile.goal || '')
  const byGoalRules = [
    [/business|shop|startup|వ్యాపార|व्यापार|कारोबार/i, 'women-in-business'],
    [/farm|agri|వ్యవసాయ|खेती/i, 'farm-equipment-support'],
    [/skill|software|code|నైపుణ్య|कौशल/i, 'digital-skills-fellowship'],
    [/education|college|study|చదువు|पढ़ाई/i, 'higher-education-grant'],
    [/health|medical|ఆరోగ్య|स्वास्थ्य/i, 'family-health-cover'],
    [/sav|emergency|retire|పొదుపు|बचत/i, 'savings-starter'],
  ]
  const byGoal = byGoalRules.find(([rx]) => rx.test(goalText))?.[1]
  return [...new Set([byJob, byGoal, 'savings-starter', 'digital-skills-fellowship'].filter(Boolean))].slice(0, 2)
}

export function evaluateMockEligibility(scheme, { answer, profile } = {}) {
  if (answer === undefined || answer === null || answer === 'ask') {
    return 'more_info_required'
  }
  if (answer === 1) {
    return 'not_eligible'
  }
  if (answer === 0) {
    if (scheme.level === 'state' && profile?.state && scheme.states.length > 0 && !scheme.states.includes(profile.state)) {
      return 'potentially_eligible'
    }
    return 'eligible'
  }
  return 'more_info_required'
}

export function classifyChatIntent(text) {
  if (/scam|fraud|otp|loan|\bpin\b|password|cvv|మోస|రుణ|ఓటీపీ|లోన్|లొన్|धोख|लोन|ऋण|ओटीपी/i.test(text)) return 'scam'
  if (/checklist|task|document|జాబితా|పత్రాలు|పనులు|सूची|दस्तावेज़|काम/i.test(text)) return 'checklist'
  if (/scheme|business|scholar|education|farm|skill|training|పథక|వ్యాపార|చదువు|వ్యవసాయ|योजना|व्यापार|कारोबार|शिक्षा|खेती/i.test(text)) return 'schemes'
  if (/sav|budget|money|month|goal|plan|పొదుపు|డబ్బు|నెల|బడ్జెట్|बचत|पैसे|बजट|महीन/i.test(text)) return 'savings'
  return 'other'
}

/**
 * Generates a structured mock assistant response strictly from permitted session state.
 * Never claims a live AI backend or real government dataset is connected.
 */
export function buildMockChatResponse({ text, lang, profile, money, budget, checklistSummary, t }) {
  const intent = classifyChatIntent(text)
  const L = (en, te, hi) => ({ en, te, hi }[lang] || en)

  if (intent === 'scam') {
    return {
      intent,
      text: L(
        'I cannot verify a lender in this demo. Review these five safety signs before sharing any details or fees.',
        'ఈ డెమోలో రుణదాతను ధృవీకరించలేను. ఏ వివరాలు లేదా ఫీజులు పంపే ముందు ఈ ఐదు హెచ్చరికలను చూడండి.',
        'मैं इस डेमो में ऋणदाता की पुष्टि नहीं कर सकती। जानकारी या फ़ीस देने से पहले ये पाँच संकेत जाँचें।'
      ),
      structured: {
        type: 'scam_warning',
        title: t('scam.status.warning'),
        tips: [
          L('Never share OTP, PIN or passwords.', 'OTP, PIN లేదా పాస్‌వర్డ్ ఎవరికీ చెప్పకండి.', 'OTP, PIN या पासवर्ड किसी को न दें।'),
          L('Never send an upfront fee to a personal account.', 'ముందుగా వ్యక్తిగత ఖాతాకు ఫీజు పంపకండి.', 'पहले किसी निजी खाते में फ़ीस न भेजें।'),
          L('In India, report fraud at 1930 or cybercrime.gov.in.', 'మోసం జరిగితే 1930 లేదా cybercrime.gov.inలో ఫిర్యాదు చేయండి.', 'धोखाधड़ी होने पर 1930 या cybercrime.gov.in पर रिपोर्ट करें।'),
        ],
      },
      action: { label: t('chat.openPage', { page: t('nav.scamChecker') }), to: '/scam-checker' },
    }
  }

  if (intent === 'schemes') {
    const recIds = getRecommendedSchemeIds(profile)
    const schemeCards = recIds
      .map(id => DEMO_SCHEMES.find(s => s.id === id))
      .filter(Boolean)
      .map(s => {
        const st = getSchemeText(s, lang)
        return { id: s.id, name: st.name, overview: st.overview, level: s.level }
      })
    return {
      intent,
      text: profile
        ? L(
          'Here are two fictional demo schemes matched to your current profile:',
          'మీ ప్రస్తుత ప్రొఫైల్‌కు సరిపోయే రెండు నమూనా పథకాలు ఇవిగో:',
          'आपकी प्रोफ़ाइल से मेल खाती दो काल्पनिक डेमो योजनाएँ:'
        )
        : L(
          'Here are two sample demo schemes to start with. Log in to personalise recommendations:',
          'ప్రారంభించడానికి రెండు నమూనా పథకాలు ఇవిగో. మీకు తగిన సూచనల కోసం లాగిన్ అవ్వండి:',
          'शुरुआत के लिए दो नमूना योजनाएँ। व्यक्तिगत सुझावों के लिए लॉग इन करें:'
        ),
      structured: { type: 'schemes', items: schemeCards },
      citations: [L('Demo dataset only — not official government records.', 'నమూనా డేటా మాత్రమే — అధికారిక రికార్డులు కావు.', 'केवल डेमो डेटा — आधिकारिक रिकॉर्ड नहीं।')],
      action: { label: t('chat.openPage', { page: t('nav.schemes') }), to: '/schemes' },
    }
  }

  if (intent === 'savings') {
    const [saved, target] = money
    const [income, expenses, monthly] = budget.map(Number)
    const metrics = computeSavingsMetrics(saved, target, monthly)
    const validBudget = budget.every(v => /^\d{1,9}$/.test(v))
    const available = income - expenses

    let summaryText
    if (metrics.exceeded) {
      summaryText = L(
        `Your savings (${formatINR(saved)}) already exceed your target (${formatINR(target)}) by ${formatINR(metrics.surplus)}.`,
        `మీ పొదుపు (${formatINR(saved)}) ఇప్పటికే లక్ష్యం (${formatINR(target)}) కంటే ${formatINR(metrics.surplus)} ఎక్కువ.`,
        `आपकी बचत (${formatINR(saved)}) लक्ष्य (${formatINR(target)}) से ${formatINR(metrics.surplus)} अधिक है।`
      )
    } else if (metrics.reached) {
      summaryText = t('dashboard.goalReached')
    } else if (!validBudget || available < 0 || monthly <= 0 || monthly > available) {
      summaryText = L(
        'Open Money planner to review your monthly income, expenses and savings amount before estimating a timeline.',
        'సమయ అంచనా కోసం మనీ ప్లానర్‌లో నెల ఆదాయం, ఖర్చులు మరియు పొదుపును సరిచూసుకోండి.',
        'समय जानने से पहले बजट प्लानर में अपनी मासिक आय, खर्च और बचत जाँचें।'
      )
    } else {
      const unit = t(metrics.monthsToGoal === 1 ? 'common.month_one' : 'common.month_other')
      summaryText = L(
        `With ${formatINR(metrics.remaining)} left and ${formatINR(monthly)}/month, your goal takes ${metrics.monthsToGoal} ${unit} (without interest).`,
        `ఇంకా ${formatINR(metrics.remaining)} మిగిలి ఉంది. నెలకు ${formatINR(monthly)} చొప్పున వడ్డీ లేకుండా ${metrics.monthsToGoal} ${unit} పడుతుంది.`,
        `अभी ${formatINR(metrics.remaining)} बाकी हैं। ${formatINR(monthly)}/माह के हिसाब से बिना ब्याज ${metrics.monthsToGoal} ${unit} लगेंगे।`
      )
    }

    return {
      intent,
      text: summaryText,
      structured: {
        type: 'plan',
        saved,
        target,
        monthly: validBudget ? monthly : 0,
        percent: metrics.percent,
      },
      action: { label: t('chat.openPage', { page: t('nav.planner') }), to: '/money-planner' },
    }
  }

  if (intent === 'checklist') {
    const nextTask = checklistSummary?.nextPendingTitle
    return {
      intent,
      text: nextTask
        ? L(
          `You have completed ${checklistSummary.done} of ${checklistSummary.total} tasks. Next up: ${nextTask}.`,
          `మొత్తం ${checklistSummary.total} పనులలో ${checklistSummary.done} పూర్తయ్యాయి. తదుపరి పని: ${nextTask}.`,
          `कुल ${checklistSummary.total} कार्यों में से ${checklistSummary.done} पूरे हुए। अगला काम: ${nextTask}।`
        )
        : L(
          'All current tasks on your checklist are complete!',
          'మీ జాబితాలోని అన్ని పనులు పూర్తయ్యాయి!',
          'आपकी सूची के सभी कार्य पूरे हो चुके हैं!'
        ),
      structured: {
        type: 'checklist',
        done: checklistSummary?.done || 0,
        total: checklistSummary?.total || 0,
        items: checklistSummary?.previewItems || [],
      },
      action: { label: t('chat.openPage', { page: t('nav.checklist') }), to: '/checklist' },
    }
  }

  return {
    intent: 'other',
    text: L(
      'In this guided demo, I can help with sample schemes, your savings timeline, your checklist or loan safety checks. Try one of the topics below!',
      'ఈ డెమోలో నమూనా పథకాలు, పొదుపు ప్రణాళిక, జాబితా లేదా రుణ భద్రతా తనిఖీపై సహాయం చేయగలను. కింద ఒక అంశం ఎంచుకోండి!',
      'इस डेमो में मैं नमूना योजनाओं, बचत योजना, सूची या लोन सुरक्षा जाँच में मदद कर सकती हूँ। नीचे कोई विषय चुनें!'
    ),
  }
}
