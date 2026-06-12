import type { SourceCard } from "@/types";

/**
 * Release Intelligence — placeholder source data.
 *
 * IMPORTANT (reality rules):
 *  - No sources are invented. The Department of Examinations entry points to the
 *    real official portal category; the link is a citation field to be filled by
 *    an authorised, server-side integration.
 *  - "news" entries carry expectations only and are never treated as confirmation.
 *  - "demo" entries exist purely so the UI can be exercised before any real
 *    integration is connected.
 */
export const mockSources: SourceCard[] = [
  {
    id: "doe-official",
    sourceType: "official",
    name: "Department of Examinations — Official Result Portal",
    nameTa: "பரீட்சைத் திணைக்களம் — அதிகாரப்பூர்வ முடிவு தளம்",
    status: "NOT_RELEASED",
    lastChecked: "",
    summary:
      "The official portal is the only source that can confirm a release. Auto Sync: future-ready — requires authorised integration.",
    summaryTa:
      "வெளியீட்டை உறுதிப்படுத்தக்கூடிய ஒரே மூலம் அதிகாரப்பூர்வ தளம் மட்டுமே. தானியங்கி ஒத்திசைவு: எதிர்கால-தயார் — அங்கீகரிக்கப்பட்ட இணைப்பு தேவை.",
    link: "[citation: official DoE result portal URL — connect via authorised server-side monitor]",
    verification: "Official",
  },
  {
    id: "ministry-update",
    sourceType: "official",
    name: "Government / Ministry of Education Update",
    nameTa: "அரசு / கல்வி அமைச்சு அறிவிப்பு",
    status: "NO_ANNOUNCEMENT",
    lastChecked: "",
    summary:
      "No official release announcement has been verified. This card only turns green on a confirmed government statement.",
    summaryTa:
      "அதிகாரப்பூர்வ வெளியீட்டு அறிவிப்பு எதுவும் உறுதிப்படுத்தப்படவில்லை. உறுதிப்படுத்தப்பட்ட அரசு அறிவிப்பின் போது மட்டுமே இந்த அட்டை பச்சையாகும்.",
    link: "[citation: ministry announcement URL]",
    verification: "Official",
  },
  {
    id: "news-monitor",
    sourceType: "news",
    name: "Trusted News Monitor",
    nameTa: "நம்பகமான செய்தி கண்காணிப்பு",
    status: "EXPECTATION_ONLY",
    lastChecked: "",
    summary:
      "Recent news reports indicated 2025 G.C.E. O/L results were expected around mid-June 2026. Expectation only — not a confirmed date.",
    summaryTa:
      "2025 சா/த முடிவுகள் ஜூன் 2026 நடுப்பகுதியில் எதிர்பார்க்கப்படுவதாக சமீபத்திய செய்திகள் தெரிவித்தன. எதிர்பார்ப்பு மட்டுமே — உறுதிப்படுத்தப்பட்ட தேதி அல்ல.",
    link: "[citation: news article URL]",
    verification: "News",
  },
];
