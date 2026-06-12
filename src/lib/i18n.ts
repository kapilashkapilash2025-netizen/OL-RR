import type { Lang } from "@/types";

/**
 * OLSync Nova — bilingual UI labels (English / Tamil).
 * Keep keys flat and stable; both languages must define every key.
 */
const dict = {
  en: {
    appName: "OLSync Nova",
    tagline: "Smart G.C.E. O/L Result Reporting Software",
    heroNote:
      "Official-source-first monitoring, private result collection and a clean unofficial PDF report — built for Sri Lankan candidates.",
    statusBadgeNotReleased: "Result Status: Not Released Yet",
    statusBadgeReleased: "Result Status: Available",
    statusBadgeUnknown: "Result Status: Unknown",
    lastChecked: "Last checked",
    sourceLine: "Source: Official result portal / news monitor",
    checkStatus: "Check Result Status",
    autoMonitor: "Auto Monitor",
    stopMonitoring: "Stop Monitoring",
    monitorTitle: "Live Release Monitor",
    monitorSub:
      "Safe polling against the official Department of Examinations portal status. Auto Sync: Future-ready / requires official source or authorised integration.",
    officialPortal: "Official portal status",
    newsStatus: "Latest news status",
    confidence: "Confidence level",
    notReleasedMsg: "O/L results have not been officially released yet.",
    releasedMsg:
      "Results appear to be available. Enter your index number to collect your own result.",
    newsExpectation: "Expected period from news reports: mid-June 2026",
    checking: "Checking official sources…",
    monitoringOn: "Auto monitoring every 15 minutes (safe polling).",
    formTitle: "Result Collection",
    candidateName: "Candidate Name",
    indexNumber: "Index Number",
    school: "School Name",
    district: "District",
    year: "Year",
    examination: "Examination",
    consentLabel:
      "I confirm this is my own result or I have permission to generate this report.",
    collectResult: "Collect Result",
    manualDemo: "Manual Entry Demo",
    collectDisabled:
      "Real collection is disabled until results are officially released. Use Manual Entry Demo to try the report flow.",
    subjectsTitle: "Subjects & Grades",
    grade: "Grade",
    analyzerTitle: "Smart Result Analyzer",
    verdictStrong: "Strong Pass",
    verdictPass: "Pass",
    verdictRisk: "Risk",
    bestSubjects: "Best subjects",
    improveSubjects: "Subjects to improve",
    pdfTitle: "PDF Report",
    previewPdf: "Preview PDF",
    generatePdf: "Generate PDF",
    downloadPdf: "Download PDF",
    pdfNote:
      "This is a candidate-generated report. Verify official results through the Department of Examinations Sri Lanka.",
    sourcesTitle: "Release Intelligence",
    sourcesSub:
      "Official information is visually separated from news expectations. No sources are invented; demo entries are labelled.",
    notifTitle: "Notifications",
    notifyRelease: "Notify me when results are released",
    emailPlaceholder: "Email notification (placeholder)",
    browserNotif: "Browser notification",
    waSmsFuture: "WhatsApp / SMS — future integration",
    notifGranted: "Browser notifications enabled.",
    notifDenied: "Permission denied — in-app alerts will be shown instead.",
    privacyTitle: "Privacy & Legal Notice",
    privacyBody:
      "Sri Lanka examination results are government-owned official data. This app never claims results are released unless an official Department of Examinations source confirms it, never fakes real results, and never stores or publishes another student's result without consent. Demo data stays on this device only (local-only storage). No candidate data is uploaded unless a backend with a published privacy policy exists.",
    verifyOfficial: "Verify officially",
    statusLabel: "Result status",
    notYetReleased: "Not released yet",
    recheck: "Check again",
    collect: "Collect result",
    makePdf: "Generate PDF",
    themeToggle: "Theme",
    langToggle: "தமிழ்",
    empty: "No data yet — enter grades to see the analysis.",
    errorGeneric: "Something went wrong while checking. Try again.",
    rateLimited: "Checked very recently — showing cached status.",
    feedback9A: "Excellent — a 9A result. Outstanding work across every subject.",
    feedback6A: "Very strong result — 6 or more A passes.",
    feedbackCoreRisk:
      "Core subject risk: Mathematics / English / Science with W or S grades need attention.",
    feedbackGeneric:
      "Overall eligibility notes are generic guidance only — always confirm pathways with official Department of Examinations / school sources.",
  },
  ta: {
    appName: "OLSync Nova",
    tagline: "சா/த (O/L) முடிவு அறிக்கை மென்பொருள்",
    heroNote:
      "அதிகாரப்பூர்வ மூலத்தை முதன்மைப்படுத்தும் கண்காணிப்பு, தனிப்பட்ட முடிவு சேகரிப்பு மற்றும் சுத்தமான PDF அறிக்கை — இலங்கை மாணவர்களுக்காக.",
    statusBadgeNotReleased: "முடிவு நிலை: இன்னும் வெளியிடப்படவில்லை",
    statusBadgeReleased: "முடிவு நிலை: கிடைக்கிறது",
    statusBadgeUnknown: "முடிவு நிலை: தெரியவில்லை",
    lastChecked: "கடைசியாக சரிபார்க்கப்பட்டது",
    sourceLine: "மூலம்: அதிகாரப்பூர்வ முடிவு தளம் / செய்தி கண்காணிப்பு",
    checkStatus: "முடிவு நிலையை சரிபார்க்கவும்",
    autoMonitor: "தானியங்கி கண்காணிப்பு",
    stopMonitoring: "கண்காணிப்பை நிறுத்து",
    monitorTitle: "நேரடி வெளியீட்டு கண்காணிப்பு",
    monitorSub:
      "அதிகாரப்பூர்வ பரீட்சைத் திணைக்கள தளத்தின் நிலையை பாதுகாப்பான இடைவெளியில் சரிபார்க்கிறது. தானியங்கி ஒத்திசைவு: எதிர்கால-தயார் / அதிகாரப்பூர்வ மூலம் அல்லது அங்கீகரிக்கப்பட்ட இணைப்பு தேவை.",
    officialPortal: "அதிகாரப்பூர்வ தள நிலை",
    newsStatus: "சமீபத்திய செய்தி நிலை",
    confidence: "நம்பக நிலை",
    notReleasedMsg: "சா/த முடிவுகள் இன்னும் அதிகாரப்பூர்வமாக வெளியிடப்படவில்லை.",
    releasedMsg:
      "முடிவுகள் கிடைப்பதாகத் தெரிகிறது. உங்கள் சுட்டெண்ணை உள்ளிட்டு உங்கள் சொந்த முடிவை சேகரிக்கவும்.",
    newsExpectation: "செய்தி அறிக்கைகளின்படி எதிர்பார்க்கப்படும் காலம்: ஜூன் 2026 நடுப்பகுதி",
    checking: "அதிகாரப்பூர்வ மூலங்களை சரிபார்க்கிறது…",
    monitoringOn: "ஒவ்வொரு 15 நிமிடமும் தானியங்கி கண்காணிப்பு (பாதுகாப்பான இடைவெளி).",
    formTitle: "முடிவு சேகரிப்பு",
    candidateName: "மாணவர் பெயர்",
    indexNumber: "சுட்டெண் (Index No.)",
    school: "பாடசாலை பெயர்",
    district: "மாவட்டம்",
    year: "ஆண்டு",
    examination: "பரீட்சை",
    consentLabel:
      "இது எனது சொந்த முடிவு அல்லது இந்த அறிக்கையை உருவாக்க எனக்கு அனுமதி உள்ளது என உறுதிப்படுத்துகிறேன்.",
    collectResult: "முடிவு சேகரிக்க",
    manualDemo: "கைமுறை உள்ளீட்டு டெமோ",
    collectDisabled:
      "முடிவுகள் அதிகாரப்பூர்வமாக வெளியிடப்படும் வரை உண்மையான சேகரிப்பு முடக்கப்பட்டுள்ளது. அறிக்கை ஓட்டத்தை முயற்சிக்க கைமுறை டெமோவைப் பயன்படுத்தவும்.",
    subjectsTitle: "பாடங்கள் & தரங்கள்",
    grade: "தரம்",
    analyzerTitle: "ஸ்மார்ட் முடிவு பகுப்பாய்வி",
    verdictStrong: "வலுவான சித்தி",
    verdictPass: "சித்தி",
    verdictRisk: "கவனம் தேவை",
    bestSubjects: "சிறந்த பாடங்கள்",
    improveSubjects: "மேம்படுத்த வேண்டிய பாடங்கள்",
    pdfTitle: "PDF அறிக்கை",
    previewPdf: "PDF முன்னோட்டம்",
    generatePdf: "PDF உருவாக்க",
    downloadPdf: "PDF பதிவிறக்க",
    pdfNote:
      "இது மாணவரால் உருவாக்கப்பட்ட அறிக்கை. அதிகாரப்பூர்வ முடிவுகளை இலங்கை பரீட்சைத் திணைக்களத்தின் மூலம் சரிபார்க்கவும்.",
    sourcesTitle: "வெளியீட்டு நுண்ணறிவு",
    sourcesSub:
      "அதிகாரப்பூர்வ தகவல் செய்தி எதிர்பார்ப்புகளிலிருந்து தெளிவாக பிரிக்கப்பட்டுள்ளது. எந்த மூலமும் கற்பனை செய்யப்படவில்லை; டெமோ பதிவுகள் குறியிடப்பட்டுள்ளன.",
    notifTitle: "அறிவிப்புகள்",
    notifyRelease: "முடிவுகள் வெளியிடப்படும்போது எனக்கு அறிவிக்கவும்",
    emailPlaceholder: "மின்னஞ்சல் அறிவிப்பு (இடம் மட்டும்)",
    browserNotif: "உலாவி அறிவிப்பு",
    waSmsFuture: "WhatsApp / SMS — எதிர்கால இணைப்பு",
    notifGranted: "உலாவி அறிவிப்புகள் இயக்கப்பட்டன.",
    notifDenied: "அனுமதி மறுக்கப்பட்டது — செயலி-உள் எச்சரிக்கைகள் காட்டப்படும்.",
    privacyTitle: "தனியுரிமை & சட்ட அறிவிப்பு",
    privacyBody:
      "இலங்கை பரீட்சை முடிவுகள் அரசாங்கத்திற்கு சொந்தமான அதிகாரப்பூர்வ தரவு. அதிகாரப்பூர்வ பரீட்சைத் திணைக்கள மூலம் உறுதிப்படுத்தாத வரை முடிவுகள் வெளியிடப்பட்டதாக இந்த செயலி கூறாது; உண்மையான முடிவுகளை போலியாக்காது; சம்மதம் இல்லாமல் வேறு மாணவரின் முடிவை சேமிக்காது/வெளியிடாது. டெமோ தரவு இந்த சாதனத்தில் மட்டுமே இருக்கும். தனியுரிமைக் கொள்கையுடன் கூடிய backend இல்லாமல் மாணவர் தரவு பதிவேற்றப்படாது.",
    verifyOfficial: "அதிகாரப்பூர்வமாக சரிபார்க்கவும்",
    statusLabel: "முடிவு நிலை",
    notYetReleased: "இன்னும் வெளியிடப்படவில்லை",
    recheck: "மீண்டும் சரிபார்க்கவும்",
    collect: "முடிவு சேகரிக்க",
    makePdf: "PDF உருவாக்க",
    themeToggle: "தீம்",
    langToggle: "English",
    empty: "தரவு இல்லை — பகுப்பாய்வைப் பார்க்க தரங்களை உள்ளிடவும்.",
    errorGeneric: "சரிபார்க்கும்போது பிழை ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.",
    rateLimited: "சற்று முன் சரிபார்க்கப்பட்டது — சேமித்த நிலை காட்டப்படுகிறது.",
    feedback9A: "மிகச்சிறப்பு — 9A முடிவு. எல்லா பாடங்களிலும் சிறந்த சாதனை.",
    feedback6A: "மிக வலுவான முடிவு — 6 அல்லது அதற்கு மேற்பட்ட A சித்திகள்.",
    feedbackCoreRisk:
      "முக்கிய பாட எச்சரிக்கை: கணிதம் / ஆங்கிலம் / விஞ்ஞானம் ஆகியவற்றில் W அல்லது S தரங்கள் கவனம் தேவை.",
    feedbackGeneric:
      "மொத்த தகுதி குறிப்புகள் பொதுவான வழிகாட்டுதல் மட்டுமே — அதிகாரப்பூர்வ பரீட்சைத் திணைக்களம் / பாடசாலை மூலம் உறுதிப்படுத்தவும்.",
  },
} as const;

export type DictKey = keyof (typeof dict)["en"];

export function t(lang: Lang, key: DictKey): string {
  return dict[lang][key];
}

export default dict;
