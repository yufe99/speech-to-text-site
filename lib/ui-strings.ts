export type UiStrings = {
  dictToolLabel: string;
  dictMic: string;
  dictOutputPlaceholder: string;
  dictMicIdle: string;
  dictMicListening: string;
  dictMicStop: string;
  dictMicStarting: string;
  dictStatusIdle: string;
  dictStatusListening: string;
  dictStatusProcessing: string;
  dictStatusSuccess: string;
  dictStatusError: string;
  dictStatusDenied: string;
  dictStatusUnsupported: string;
  dictTranscriptPlaceholder: string;
  dictOutputLabel: string;
  dictCopy: string;
  dictCopied: string;
  dictCopyNothing: string;
  dictCopyAgain: string;
  dictClear: string;
  dictWords: string;
  dictMoreOptions: string;
  dictHint: string;
  dictRecordLightLabel: string;
  faqTitle: string;
  transcribeToolLabel: string;
  transcribeChooseFile: string;
  transcribeDropPrompt: string;
  transcribeDropFormats: string;
  transcribeDropHint: string;
  transcribeFileRow: string;
  transcribeRemoveFile: string;
  transcribeMoreOptions: string;
  transcribeRetainLabel: string;
  transcribeRetain7days: string;
  transcribeRetainDelete: string;
  transcribeRetainNote7days: string;
  transcribeRetainNoteDelete: string;
  transcribeStart: string;
  transcribeStartNotReady: string;
  transcribeWorking: string;
  transcribePaidState: string;
  transcribePaidPlans: string;
  transcribeSignIn: string;
  transcribeLoginRequired: string;
  transcribeQuotaExhausted: string;
  transcribeDailyCap: string;
  transcribeNotConnected: string;
  transcribeJobFailed: string;
  transcribeTimeout: string;
  transcribeNetwork: string;
  transcribeResultLabel: string;
  transcribeDownloadTxt: string;
  transcribeAgain: string;
  transcribeProgressLabel: string;
  transcribeAllowance: string;
  lastSectionBack: string;
  lastChecked: string;
  navDictation: string;
  navTranscribe: string;
  navPricing: string;
  navContact: string;
  navLabel: string;
  rights: string;
  menuOpen: string;
  menu: string;
  footerPrivacy: string;
  footerTerms: string;
  footerCookies: string;
  footerRefund: string;
  skipLink: string;
  pricingMonthly: string;
  pricingYearly: string;
  pricingToggle: string;
  pricingGetPlan: string;
  pricingFreeCta: string;
  pricingFaqTitle: string;
  pricingPaused: string;
  contactTitle: string;
  contactNameLabel: string;
  contactNamePlaceholder: string;
  contactEmailLabel: string;
  contactEmailPlaceholder: string;
  contactMessageLabel: string;
  contactMessagePlaceholder: string;
  contactSend: string;
  contactSubmit: string;
  contactSending: string;
  contactSaved: string;
  contactError: string;
  contactStatusRole: string;
  contactTry: string;
  paywallDismiss: string;
  paywallLink: string;
};

const EN: UiStrings = {
  dictToolLabel: "Dictation tool",
  dictMic: "Microphone",
  dictOutputPlaceholder: "Your transcript appears here as you speak.",
  dictMicIdle: "Start dictation",
  dictMicListening: "Listening…",
  dictMicStop: "Stop",
  dictMicStarting: "Starting…",
  dictStatusIdle: "Press the mic and speak — your words appear here as you talk.",
  dictStatusListening: "Listening… speak now.",
  dictStatusProcessing: "Finishing this sentence…",
  dictStatusSuccess: "Done — your transcript is ready to copy.",
  dictStatusError: "The mic stopped — press Start dictation to resume.",
  dictStatusDenied: "Mic permission denied — allow the browser to use your microphone.",
  dictStatusUnsupported: "This browser can't do live dictation — Chrome, Edge or Safari is needed.",
  dictTranscriptPlaceholder: "Your words appear here as you talk.",
  dictOutputLabel: "Dictated text",
  dictCopy: "Copy transcript",
  dictCopied: "Copied",
  dictCopyNothing: "Nothing to copy yet",
  dictCopyAgain: "Copy transcript",
  dictClear: "Clear",
  dictWords: "words",
  dictMoreOptions: "More options",
  dictHint: "Chrome, Edge or Safari — your browser asks for the microphone once.",
  dictRecordLightLabel: "Record light",
  faqTitle: "Questions",
  transcribeToolLabel: "File transcription tool",
  transcribeChooseFile: "Choose the audio or video file to transcribe",
  transcribeDropPrompt: "Drop an audio or video file here",
  transcribeDropFormats: "MP3, WAV, M4A, MP4 — up to 500 MB",
  transcribeDropHint: "or choose a file — audio or video, up to 500 MB",
  transcribeFileRow: "Selected file",
  transcribeRemoveFile: "Choose another file",
  transcribeMoreOptions: "More options",
  transcribeRetainLabel: "Keep the file after transcription",
  transcribeRetain7days: "Keep for 7 days",
  transcribeRetainDelete: "Delete right after",
  transcribeRetainNote7days: "We keep the upload for 7 days so you can re-download the transcript.",
  transcribeRetainNoteDelete: "We delete the upload when the job is done.",
  transcribeStart: "Transcribe file",
  transcribeStartNotReady: "Choose an audio or video file first",
  transcribeWorking: "Transcribing…",
  transcribePaidState: "This needs cloud minutes — see the plans",
  transcribePaidPlans: "see the plans",
  transcribeSignIn: "Sign in with Google",
  transcribeLoginRequired: "This needs cloud minutes — sign in with Google, then pick a plan.",
  transcribeQuotaExhausted: "You've used your transcription minutes — the Pro plan adds 400 minutes a month.",
  transcribeDailyCap: "The site is handling a lot of files right now — try again shortly.",
  transcribeNotConnected: "The transcription service isn't connected yet — check back soon.",
  transcribeJobFailed: "The transcription failed — try another file.",
  transcribeTimeout: "The transcription took too long — try a shorter file.",
  transcribeNetwork: "Network error — check your connection and try again.",
  transcribeResultLabel: "Transcript",
  transcribeDownloadTxt: "Download .txt",
  transcribeAgain: "Choose another file",
  transcribeProgressLabel: "Transcribing…",
  transcribeAllowance: "{remaining} of {limit} transcription minutes left this month",
  lastSectionBack: "Back to the tool",
  lastChecked: "Last checked",
  navDictation: "Dictation",
  navTranscribe: "Transcribe",
  navPricing: "Pricing",
  navContact: "Contact",
  navLabel: "Menu",
  rights: "All rights reserved.",
  menuOpen: "Menu open",
  menu: "Menu",
  footerPrivacy: "Privacy",
  footerTerms: "Terms",
  footerCookies: "Cookies",
  footerRefund: "Refunds",
  skipLink: "Skip to content",
  pricingMonthly: "Monthly",
  pricingYearly: "Yearly",
  pricingToggle: "Billing period",
  pricingGetPlan: "Get this plan",
  pricingFreeCta: "Start free dictation",
  pricingFaqTitle: "Billing questions",
  pricingPaused: "Checkout is not open yet.",
  contactTitle: "Contact",
  contactNameLabel: "Your name",
  contactNamePlaceholder: "Alex Rivera",
  contactEmailLabel: "Email for the reply",
  contactEmailPlaceholder: "you@example.com",
  contactMessageLabel: "Message",
  contactMessagePlaceholder: "What do you need?",
  contactSend: "Send message",
  contactSubmit: "Send message",
  contactSending: "Sending…",
  contactSaved: "Thanks — your message is stored and we'll reply by email.",
  contactError: "The message didn't reach us — check your connection and try again.",
  contactStatusRole: "Your message is stored when you send it.",
  contactTry: "Try the tool first",
  paywallDismiss: "Not now",
  paywallLink: "See plans",
};

export function uiStringsFor(lang: string): UiStrings {
  return lang.startsWith("en") ? EN : EN;
}
