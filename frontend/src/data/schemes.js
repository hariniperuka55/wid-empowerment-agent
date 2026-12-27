// FICTIONAL DEMO SCHEME DATASET
// Do NOT treat these as real government schemes, verified benefits, deadlines, or official URLs.
// Replace via GET /schemes when the FastAPI backend dataset is connected.

export const SCHEME_CATEGORIES = ['all', 'education', 'business', 'agriculture', 'savings', 'health']

export const DEMO_SCHEMES = [
  {
    id: 'digital-skills-fellowship',
    isDemo: true,
    category: 'education',
    level: 'central',
    states: [],
    icon: 'Laptop',
    officialSource: null,
    verificationDate: null,
    deadline: null,
    text: {
      en: {
        name: 'Digital Skills Fellowship (Demo)',
        overview: 'A fictional sample program illustrating a mentorship-backed software and digital literacy fellowship.',
        benefits: 'Structured weekly learning sessions, mentor feedback and practical portfolio projects.',
        eligibility: [
          'Interested in building digital or software skills.',
          'Able to attend regular weekly learning sessions.',
        ],
        exclusions: ['Sample note: not open to real applicants.'],
        question: 'Can you attend weekly training sessions?',
        documents: [
          { id: 'doc-course', label: 'Sample course interest outline' },
          { id: 'doc-schedule', label: 'Weekly availability note' },
        ],
        steps: [
          { id: 'step-review', label: 'Review sample eligibility rules' },
          { id: 'step-prepare', label: 'Prepare required sample documents' },
          { id: 'step-portal', label: 'Submit through the official portal (when live)' },
        ],
      },
      te: {
        name: 'డిజిటల్ నైపుణ్యాల ఫెలోషిప్ (డెమో)',
        overview: 'మెంటర్ సహాయంతో సాఫ్ట్‌వేర్, డిజిటల్ నైపుణ్యాలను నేర్చుకునే నమూనా కార్యక్రమం.',
        benefits: 'వారానికి ఒకసారి శిక్షణ, మెంటర్ మార్గదర్శనం మరియు ప్రాక్టికల్ ప్రాజెక్టులు.',
        eligibility: [
          'డిజిటల్ లేదా సాఫ్ట్‌వేర్ నైపుణ్యాలు నేర్చుకోవాలనే ఆసక్తి ఉండాలి.',
          'వారానికి ఒకసారి శిక్షణకు హాజరు కాగలగాలి.',
        ],
        exclusions: ['నమూనా గమనిక: ఇది నిజమైన దరఖాస్తు కోసం కాదు.'],
        question: 'వారానికి ఒకసారి శిక్షణకు హాజరు కాగలరా?',
        documents: [
          { id: 'doc-course', label: 'కోర్సు ఆసక్తి వివరాలు (నమూనా)' },
          { id: 'doc-schedule', label: 'వారపు సమయ లభ్యత గమనిక' },
        ],
        steps: [
          { id: 'step-review', label: 'నమూనా అర్హత నియమాలు చూడండి' },
          { id: 'step-prepare', label: 'అవసరమైన నమూనా పత్రాలు సిద్ధం చేయండి' },
          { id: 'step-portal', label: 'అధికారిక పోర్టల్‌లో దరఖాస్తు చేయండి (లైవ్ అయినప్పుడు)' },
        ],
      },
      hi: {
        name: 'डिजिटल कौशल फेलोशिप (डेमो)',
        overview: 'मार्गदर्शक की सहायता से सॉफ्टवेयर और डिजिटल कौशल सीखने का एक काल्पनिक उदाहरण।',
        benefits: 'साप्ताहिक प्रशिक्षण, मेंटर का मार्गदर्शन और व्यावहारिक प्रोजेक्ट।',
        eligibility: [
          'डिजिटल या सॉफ्टवेयर कौशल सीखने की रुचि होनी चाहिए।',
          'साप्ताहिक प्रशिक्षण सत्र में शामिल हो सकें।',
        ],
        exclusions: ['नमूना टिप्पणी: यह वास्तविक आवेदन के लिए नहीं है।'],
        question: 'क्या आप साप्ताहिक प्रशिक्षण ले सकती हैं?',
        documents: [
          { id: 'doc-course', label: 'कोर्स की जानकारी (नमूना)' },
          { id: 'doc-schedule', label: 'साप्ताहिक समय उपलब्धता नोट' },
        ],
        steps: [
          { id: 'step-review', label: 'नमूना पात्रता नियम देखें' },
          { id: 'step-prepare', label: 'ज़रूरी नमूना दस्तावेज़ तैयार करें' },
          { id: 'step-portal', label: 'लाइव होने पर आधिकारिक पोर्टल पर आवेदन करें' },
        ],
      },
    },
  },
  {
    id: 'women-in-business',
    isDemo: true,
    category: 'business',
    level: 'central',
    states: [],
    icon: 'Store',
    officialSource: null,
    verificationDate: null,
    deadline: null,
    text: {
      en: {
        name: 'Women in Business Support (Demo)',
        overview: 'A fictional sample program showing how small-business and startup support schemes can be presented.',
        benefits: 'Guidance on planning setup costs, business registration steps and working capital options.',
        eligibility: [
          'Currently running or planning to start a small business or venture.',
          'Prepared with a basic outline of business goals and costs.',
        ],
        exclusions: ['Sample note: fictional scheme, no loans or grants issued.'],
        question: 'Do you run or plan to start a business?',
        documents: [
          { id: 'doc-plan', label: 'Simple business plan outline' },
          { id: 'doc-estimate', label: 'Estimated startup cost sheet' },
        ],
        steps: [
          { id: 'step-outline', label: 'Draft your business goals and budget' },
          { id: 'step-check', label: 'Verify real scheme terms on official portals' },
          { id: 'step-apply', label: 'Apply via an authorised bank or official portal' },
        ],
      },
      te: {
        name: 'వ్యాపారంలో మహిళల సహాయం (డెమో)',
        overview: 'చిన్న వ్యాపారం మరియు స్టార్టప్ సహాయ పథకాలను చూపించే నమూనా ఉదాహరణ.',
        benefits: 'వ్యాపార ఖర్చుల ప్రణాళిక, నమోదు దశలు మరియు మూలధన ఎంపికలపై మార్గదర్శనం.',
        eligibility: [
          'ప్రస్తుతం వ్యాపారం చేస్తున్నవారు లేదా కొత్తగా ప్రారంభించాలనుకునేవారు.',
          'వ్యాపార లక్ష్యాలు మరియు ఖర్చుల ప్రాథమిక ప్రణాళిక ఉండాలి.',
        ],
        exclusions: ['నమూనా గమనిక: ఇది కల్పిత పథకం, నిజమైన రుణాలు ఇవ్వబడవు.'],
        question: 'మీరు వ్యాపారం చేస్తున్నారా లేదా ప్రారంభించాలనుకుంటున్నారా?',
        documents: [
          { id: 'doc-plan', label: 'సాధారణ వ్యాపార ప్రణాళిక' },
          { id: 'doc-estimate', label: 'ప్రారంభ ఖర్చుల అంచనా' },
        ],
        steps: [
          { id: 'step-outline', label: 'వ్యాపార లక్ష్యాలు మరియు బడ్జెట్ సిద్ధం చేయండి' },
          { id: 'step-check', label: 'అధికారిక పోర్టల్‌లో అసలు నియమాలను చూడండి' },
          { id: 'step-apply', label: 'అధికారిక బ్యాంకు లేదా పోర్టల్‌లో దరఖాస్తు చేయండి' },
        ],
      },
      hi: {
        name: 'व्यवसाय में महिलाएँ सहायता (डेमो)',
        overview: 'छोटे व्यवसाय और स्टार्टअप सहायता योजना को दिखाने वाला काल्पनिक उदाहरण।',
        benefits: 'शुरुआती खर्च की योजना, पंजीकरण चरण और पूँजी विकल्पों पर मार्गदर्शन।',
        eligibility: [
          'व्यवसाय चलाती हों या नया शुरू करने की योजना बना रही हों।',
          'व्यापार के लक्ष्यों और खर्च की बुनियादी रूपरेखा तैयार हो।',
        ],
        exclusions: ['नमूना टिप्पणी: यह काल्पनिक योजना है, कोई वास्तविक ऋण नहीं दिया जाता।'],
        question: 'क्या आप कारोबार चलाती हैं या शुरू करना चाहती हैं?',
        documents: [
          { id: 'doc-plan', label: 'सरल व्यापार योजना रूपरेखा' },
          { id: 'doc-estimate', label: 'अनुमानित शुरुआती खर्च सूची' },
        ],
        steps: [
          { id: 'step-outline', label: 'व्यापार लक्ष्य और बजट तैयार करें' },
          { id: 'step-check', label: 'असली योजना के नियम आधिकारिक पोर्टल पर जाँचें' },
          { id: 'step-apply', label: 'अधिकृत बैंक या आधिकारिक पोर्टल से आवेदन करें' },
        ],
      },
    },
  },
  {
    id: 'higher-education-grant',
    isDemo: true,
    category: 'education',
    level: 'state',
    states: ['telangana', 'andhra-pradesh', 'karnataka', 'maharashtra'],
    icon: 'GraduationCap',
    officialSource: null,
    verificationDate: null,
    deadline: null,
    text: {
      en: {
        name: 'Higher Education Grant (Demo)',
        overview: 'A fictional state-level education support example for college fees and study equipment.',
        benefits: 'Sample tuition assistance and study material allowance details.',
        eligibility: [
          'Enrolled or applying for a recognised college or diploma course.',
          'Sample state example covering selected states.',
        ],
        exclusions: ['Sample note: not affiliated with any state education department.'],
        question: 'Are you currently enrolled in college or higher education?',
        documents: [
          { id: 'doc-admission', label: 'Admission or enrollment letter (sample)' },
          { id: 'doc-fees', label: 'Course fee structure copy' },
        ],
        steps: [
          { id: 'step-confirm', label: 'Confirm institution eligibility' },
          { id: 'step-docs', label: 'Gather academic records checklist' },
          { id: 'step-submit', label: 'Apply on your state scholarship portal' },
        ],
      },
      te: {
        name: 'ఉన్నత విద్య సహాయం (డెమో)',
        overview: 'కాలేజీ ఫీజులు మరియు చదువు ఖర్చుల కోసం నమూనా రాష్ట్ర స్థాయి పథకం.',
        benefits: 'నమూనా ట్యూషన్ ఫీజు సహాయం మరియు పుస్తకాల ఖర్చు వివరాలు.',
        eligibility: [
          'గుర్తింపు పొందిన కాలేజీ లేదా డిప్లొమా కోర్సులో చేరి ఉండాలి.',
          'ఎంపిక చేసిన రాష్ట్రాలకు నమూనా ఉదాహరణ.',
        ],
        exclusions: ['నమూనా గమనిక: ఇది ఏ ప్రభుత్వ విభాగానికి సంబంధించినది కాదు.'],
        question: 'మీరు ప్రస్తుతం కాలేజీ లేదా ఉన్నత విద్యలో చదువుతున్నారా?',
        documents: [
          { id: 'doc-admission', label: 'ప్రవేశ పత్రం (నమూనా)' },
          { id: 'doc-fees', label: 'కోర్సు ఫీజుల వివరాలు' },
        ],
        steps: [
          { id: 'step-confirm', label: 'సంస్థ అర్హతను నిర్ధారించుకోండి' },
          { id: 'step-docs', label: 'చదువు పత్రాల జాబితా సిద్ధం చేయండి' },
          { id: 'step-submit', label: 'మీ రాష్ట్ర స్కాలర్‌షిప్ పోర్టల్‌లో దరఖాస్తు చేయండి' },
        ],
      },
      hi: {
        name: 'उच्च शिक्षा अनुदान (डेमो)',
        overview: 'कॉलेज की फीस और पढ़ाई के खर्च के लिए काल्पनिक राज्य स्तरीय उदाहरण।',
        benefits: 'नमूना ट्यूशन सहायता और अध्ययन सामग्री खर्च की जानकारी।',
        eligibility: [
          'मान्यता प्राप्त कॉलेज या डिप्लोमा कोर्स में नामांकित हों।',
          'चुनिंदा राज्यों के लिए नमूना उदाहरण।',
        ],
        exclusions: ['नमूना टिप्पणी: यह किसी सरकारी विभाग से जुड़ी नहीं है।'],
        question: 'क्या आप वर्तमान में कॉलेज या उच्च शिक्षा में पढ़ती हैं?',
        documents: [
          { id: 'doc-admission', label: 'प्रवेश पत्र (नमूना)' },
          { id: 'doc-fees', label: 'कोर्स फीस विवरण' },
        ],
        steps: [
          { id: 'step-confirm', label: 'संस्थान की पात्रता जाँचें' },
          { id: 'step-docs', label: 'शैक्षणिक दस्तावेज़ सूची तैयार करें' },
          { id: 'step-submit', label: 'राज्य के आधिकारिक छात्रवृत्ति पोर्टल पर आवेदन करें' },
        ],
      },
    },
  },
  {
    id: 'farm-equipment-support',
    isDemo: true,
    category: 'agriculture',
    level: 'state',
    states: ['telangana', 'andhra-pradesh', 'punjab', 'uttar-pradesh', 'madhya-pradesh'],
    icon: 'Sprout',
    officialSource: null,
    verificationDate: null,
    deadline: null,
    text: {
      en: {
        name: 'Farm Equipment Support (Demo)',
        overview: 'A fictional sample scheme illustrating support for seasonal tools and farm equipment.',
        benefits: 'Example cost-sharing guidance for essential farming tools and machinery.',
        eligibility: [
          'Involved in farming or agricultural household activity.',
          'Sample state availability for demonstration.',
        ],
        exclusions: ['Sample note: fictional data only — check official agriculture portals.'],
        question: 'Do you work in farming or agriculture?',
        documents: [
          { id: 'doc-quote', label: 'Tool or equipment cost estimate' },
          { id: 'doc-season', label: 'Seasonal usage note' },
        ],
        steps: [
          { id: 'step-list', label: 'List required tools and local prices' },
          { id: 'step-verify', label: 'Verify real subsidy rules at your agriculture office' },
          { id: 'step-register', label: 'Register via the official state portal' },
        ],
      },
      te: {
        name: 'వ్యవసాయ పరికరాల సహాయం (డెమో)',
        overview: 'వ్యవసాయ పనిముట్లు మరియు పరికరాల సహాయాన్ని చూపించే నమూనా పథకం.',
        benefits: 'అవసరమైన వ్యవసాయ పనిముట్ల ఖర్చులో సహాయంపై నమూనా సమాచారం.',
        eligibility: [
          'వ్యవసాయం లేదా వ్యవసాయ కుటుంబ పనుల్లో ఉండాలి.',
          'డెమో కోసం ఎంపిక చేసిన రాష్ట్రాల్లో ఉదాహరణ.',
        ],
        exclusions: ['నమూనా గమనిక: కల్పిత డేటా మాత్రమే — అధికారిక పోర్టల్‌లో చూడండి.'],
        question: 'మీరు వ్యవసాయం లేదా వ్యవసాయ పనులు చేస్తారా?',
        documents: [
          { id: 'doc-quote', label: 'పరికరాల ధరల అంచనా' },
          { id: 'doc-season', label: 'సీజనల్ అవసరం గమనిక' },
        ],
        steps: [
          { id: 'step-list', label: 'అవసరమైన పరికరాలు మరియు ధరలు రాసుకోండి' },
          { id: 'step-verify', label: 'వ్యవసాయ కార్యాలయంలో అసలు నియమాలను నిర్ధారించుకోండి' },
          { id: 'step-register', label: 'అధికారిక రాష్ట్ర పోర్టల్‌లో నమోదు చేయండి' },
        ],
      },
      hi: {
        name: 'कृषि उपकरण सहायता (डेमो)',
        overview: 'खेती के औज़ारों और उपकरणों के लिए सहायता दिखाने वाला काल्पनिक उदाहरण।',
        benefits: 'आवश्यक खेती के औज़ारों की लागत साझा करने की नमूना जानकारी।',
        eligibility: [
          'खेती या कृषि कार्यों से जुड़ी हों।',
          'डेमो के लिए चुनिंदा राज्यों का उदाहरण।',
        ],
        exclusions: ['नमूना टिप्पणी: केवल काल्पनिक डेटा — आधिकारिक कृषि पोर्टल जाँचें।'],
        question: 'क्या आप खेती या कृषि कार्य करती हैं?',
        documents: [
          { id: 'doc-quote', label: 'उपकरण का अनुमानित खर्च' },
          { id: 'doc-season', label: 'मौसमी उपयोग का नोट' },
        ],
        steps: [
          { id: 'step-list', label: 'ज़रूरी औज़ारों और कीमतों की सूची बनाएँ' },
          { id: 'step-verify', label: 'कृषि कार्यालय में असली सब्सिडी नियम जाँचें' },
          { id: 'step-register', label: 'आधिकारिक राज्य पोर्टल पर पंजीकरण करें' },
        ],
      },
    },
  },
  {
    id: 'savings-starter',
    isDemo: true,
    category: 'savings',
    level: 'central',
    states: [],
    icon: 'PiggyBank',
    officialSource: null,
    verificationDate: null,
    deadline: null,
    text: {
      en: {
        name: 'Savings Starter Workshop (Demo)',
        overview: 'A fictional financial literacy sample showing how budgeting workshops could appear.',
        benefits: 'Simple budgeting templates, habit tracking and emergency-fund planning guidance.',
        eligibility: ['Open to anyone building a steady saving habit.'],
        exclusions: ['Sample note: informational demo only, not a deposit product.'],
        question: 'Would you like to build a regular monthly savings habit?',
        documents: [{ id: 'doc-budget', label: 'Monthly income and expense sheet' }],
        steps: [
          { id: 'step-track', label: 'List monthly income and essentials' },
          { id: 'step-target', label: 'Set a realistic savings target in Money planner' },
        ],
      },
      te: {
        name: 'పొదుపు ప్రారంభ శిక్షణ (డెమో)',
        overview: 'బడ్జెట్ మరియు పొదుపు అలవాటును నేర్పించే నమూనా ఆర్థిక అక్షరాస్యత కార్యక్రమం.',
        benefits: 'సులభమైన బడ్జెట్ టెంప్లేట్‌లు మరియు అత్యవసర నిధి ప్రణాళికపై మార్గదర్శనం.',
        eligibility: ['పొదుపు అలవాటు పెంచుకోవాలనుకునే ఎవరైనా చూడవచ్చు.'],
        exclusions: ['నమూనా గమనిక: ఇది డిపాజిట్ పథకం కాదు, డెమో మాత్రమే.'],
        question: 'మీరు ప్రతి నెల పొదుపు చేసే అలవాటును పెంచుకోవాలనుకుంటున్నారా?',
        documents: [{ id: 'doc-budget', label: 'నెలవారీ ఆదాయం, ఖర్చుల పట్టిక' }],
        steps: [
          { id: 'step-track', label: 'నెల ఆదాయం మరియు అవసర ఖర్చులు రాసుకోండి' },
          { id: 'step-target', label: 'మనీ ప్లానర్‌లో పొదుపు లక్ష్యం పెట్టుకోండి' },
        ],
      },
      hi: {
        name: 'बचत शुरुआत कार्यशाला (डेमो)',
        overview: 'बजट और बचत की आदत सिखाने वाला काल्पनिक वित्तीय साक्षरता उदाहरण।',
        benefits: 'आसान बजट टेम्पलेट और आपातकालीन निधि योजना पर मार्गदर्शन।',
        eligibility: ['नियमित बचत की आदत बनाने की इच्छुक कोई भी महिला।'],
        exclusions: ['नमूना टिप्पणी: यह कोई जमा योजना नहीं है, केवल डेमो है।'],
        question: 'क्या आप हर महीने नियमित बचत की आदत बनाना चाहती हैं?',
        documents: [{ id: 'doc-budget', label: 'मासिक आय और खर्च सूची' }],
        steps: [
          { id: 'step-track', label: 'मासिक आय और ज़रूरी खर्च लिखें' },
          { id: 'step-target', label: 'बजट प्लानर में बचत लक्ष्य तय करें' },
        ],
      },
    },
  },
  {
    id: 'family-health-cover',
    isDemo: true,
    category: 'health',
    level: 'central',
    states: [],
    icon: 'ShieldPlus',
    officialSource: null,
    verificationDate: null,
    deadline: null,
    text: {
      en: {
        name: 'Family Health Cover Guide (Demo)',
        overview: 'A fictional guide demonstrating how family healthcare protection schemes are structured.',
        benefits: 'Example summary of hospitalisation coverage checklists and claim preparation steps.',
        eligibility: ['Looking for healthcare coverage information for yourself or family.'],
        exclusions: ['Sample note: not an actual insurance policy.'],
        question: 'Are you looking for health coverage options for your family?',
        documents: [
          { id: 'doc-household', label: 'Household member count note (no ID numbers)' },
          { id: 'doc-hospitals', label: 'Nearby preferred hospital list' },
        ],
        steps: [
          { id: 'step-compare', label: 'Compare official government health scheme terms' },
          { id: 'step-verify-centre', label: 'Confirm enrolled hospitals on the official website' },
        ],
      },
      te: {
        name: 'కుటుంబ ఆరోగ్య రక్షణ గైడ్ (డెమో)',
        overview: 'కుటుంబ ఆరోగ్య రక్షణ పథకాల వివరాలను చూపించే నమూనా ఉదాహరణ.',
        benefits: 'ఆసుపత్రి ఖర్చుల కవరేజ్ మరియు క్లెయిమ్ సిద్ధతపై నమూనా సారాంశం.',
        eligibility: ['మీకు లేదా మీ కుటుంబానికి ఆరోగ్య రక్షణ సమాచారం కావాలి.'],
        exclusions: ['నమూనా గమనిక: ఇది నిజమైన బీమా పాలసీ కాదు.'],
        question: 'మీ కుటుంబానికి ఆరోగ్య బీమా ఎంపికల గురించి తెలుసుకోవాలనుకుంటున్నారా?',
        documents: [
          { id: 'doc-household', label: 'కుటుంబ సభ్యుల సంఖ్య గమనిక (ID నంబర్లు వద్దు)' },
          { id: 'doc-hospitals', label: 'సమీప ఆసుపత్రుల జాబితా' },
        ],
        steps: [
          { id: 'step-compare', label: 'అధికారిక ప్రభుత్వ ఆరోగ్య పథకాల నియమాలను పోల్చండి' },
          { id: 'step-verify-centre', label: 'అధికారిక వెబ్‌సైట్‌లో ఆసుపత్రుల జాబితా చూడండి' },
        ],
      },
      hi: {
        name: 'परिवार स्वास्थ्य सुरक्षा गाइड (डेमो)',
        overview: 'परिवार की स्वास्थ्य सुरक्षा योजनाओं का ढाँचा दिखाने वाला काल्पनिक उदाहरण।',
        benefits: 'अस्पताल खर्च सुरक्षा और क्लेम तैयारी चरणों की नमूना जानकारी।',
        eligibility: ['अपने या परिवार के लिए स्वास्थ्य सुरक्षा की जानकारी खोज रही हों।'],
        exclusions: ['नमूना टिप्पणी: यह कोई वास्तविक बीमा पॉलिसी नहीं है।'],
        question: 'क्या आप परिवार के लिए स्वास्थ्य बीमा विकल्प देखना चाहती हैं?',
        documents: [
          { id: 'doc-household', label: 'परिवार के सदस्यों की संख्या (कोई ID नंबर नहीं)' },
          { id: 'doc-hospitals', label: 'नज़दीकी अस्पतालों की सूची' },
        ],
        steps: [
          { id: 'step-compare', label: 'आधिकारिक सरकारी स्वास्थ्य योजनाओं की तुलना करें' },
          { id: 'step-verify-centre', label: 'आधिकारिक वेबसाइट पर सूचीबद्ध अस्पताल जाँचें' },
        ],
      },
    },
  },
]

export function getSchemeText(scheme, lang = 'en') {
  return scheme.text[lang] || scheme.text.en
}
