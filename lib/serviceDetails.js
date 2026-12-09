// Per-service page content and styling. Everything here is drawn from the
// service descriptions already on the site; nothing promises a result.
// layout: 1 timeline, 3 stacked, 4 grid, 5 tabs, 6 accordion, 7 big numbers, 8 split screen.
export const serviceDetails = {
  "medical-billing": {
    layout: 1, hero: "split", photo: "gray", icon: "circle", pattern: "none", accent: "#176b76", image: "paperwork",
    intro:
      "Billing is where every visit becomes revenue, and where small gaps become lost money. We take ownership of the workflow so charges, claims and follow-up happen the same way every time.",
    insight:
      "A claim is only as strong as the charge behind it. Reviewing charges before anything is submitted catches missing details before they cause rejections and delays.",
    steps: [
      { title: "Charge entry and review", text: "Visit documentation becomes accurate charges, reviewed for completeness before anything is billed." },
      { title: "Claim creation", text: "Claims are built to payer-specific rules and scrubbed before submission." },
      { title: "Electronic submission", text: "Claims go out electronically, and acknowledgments are tracked." },
      { title: "Tracked to a final outcome", text: "Every claim is followed until it reaches a final outcome, and patient statements are prepared." },
    ],
    faqs: [
      { q: "What happens after a claim is submitted?", a: "Every claim is tracked until it reaches a final outcome. Rejections are corrected and resubmitted, and denials move into denial management." },
      { q: "Do you prepare patient statements?", a: "Yes. Patient statement preparation is part of our medical billing service." },
      { q: "Can you work in the system we already use?", a: "Yes. We work within the systems you already use and map our workflow to your setup during onboarding." },
    ],
  },
  "claims-management": {
    layout: 3, hero: "full", photo: "circle", icon: "outline", pattern: "dots", accent: "#2a5fa8", image: "laptopCharts",
    intro:
      "A submitted claim is not a paid claim. We watch every status change so nothing sits unworked in a payer queue.",
    insight:
      "Waiting on a remittance that may never arrive is how claims age. Checking status proactively keeps them moving.",
    steps: [
      { title: "Monitor status", text: "Claims are monitored from submission through adjudication, not just until they are sent." },
      { title: "Correct rejections", text: "Clearinghouse rejections are corrected and resubmitted quickly." },
      { title: "File secondary claims", text: "Secondary and tertiary claims are filed once the primary payer has paid." },
      { title: "Resubmit corrections", text: "Corrected claims and resubmissions are handled and tracked like any other claim." },
    ],
    faqs: [
      { q: "What if a claim is rejected?", a: "Rejections are corrected and resubmitted quickly, so the claim does not stall." },
      { q: "Do you file secondary claims?", a: "Yes. Secondary and tertiary claim filing is included." },
      { q: "How do you know when a claim is stuck?", a: "We check claim status proactively at every status change, rather than waiting on a remittance." },
    ],
  },
  "eligibility-verification": {
    layout: 8, hero: "center", photo: "arch", icon: "filled", pattern: "grid", accent: "#1f7a5c", image: "clinic",
    intro:
      "Front-end accuracy prevents back-end denials. We confirm coverage and benefits before the patient arrives, so the claim starts clean.",
    insight:
      "We verify active coverage, plan details, patient responsibility and prior authorization requirements ahead of scheduled visits, and flag issues to your front desk in time to act.",
    steps: [
      { title: "Check active coverage", text: "Insurance eligibility and benefits are checked ahead of the scheduled visit." },
      { title: "Confirm patient responsibility", text: "Copay, coinsurance and deductible are confirmed so patients know what to expect." },
      { title: "Review authorization requirements", text: "Prior authorization requirements are reviewed and flagged to your front desk." },
      { title: "Correct the data", text: "Demographic and policy data are corrected before the claim is built." },
    ],
    faqs: [
      { q: "When do you verify coverage?", a: "Ahead of scheduled visits, so issues can be fixed before the patient arrives." },
      { q: "Do you obtain prior authorizations?", a: "We review prior authorization requirements ahead of visits and flag them to your front desk, so your team can act on them in time." },
      { q: "What happens if coverage is inactive?", a: "We flag the issue to your front desk in time to act." },
    ],
  },
  "denial-management": {
    layout: 5, hero: "light", photo: "arch", icon: "square", pattern: "dots", accent: "#7a4a9a", image: "analytics",
    intro:
      "Denials are worked individually and analyzed collectively. Each denied claim is corrected, resubmitted or appealed, and the reasons are tracked so the same issues stop returning.",
    insight:
      "Working a denial fixes one claim. Understanding why it happened helps prevent the ones that follow.",
    steps: [
      { title: "Categorize and prioritize", text: "Every denial is categorized and prioritized so the highest-value claims move first." },
      { title: "Correct, resubmit or appeal", text: "Each denied claim is corrected and resubmitted, or appealed where appropriate." },
      { title: "Written appeals", text: "Written appeals and reconsiderations are prepared and tracked." },
      { title: "Find the root cause", text: "Denial trends are analyzed by payer and reason code, with prevention recommendations for your team." },
    ],
    faqs: [
      { q: "Do you appeal denied claims?", a: "Where appropriate, yes. Written appeals and reconsiderations are included." },
      { q: "How do you stop the same denials coming back?", a: "We categorize denials by payer and reason code and give your team recommendations to prevent them." },
      { q: "Can you help with older unpaid accounts?", a: "Yes. Older balances can be handled through legacy A/R cleanup, described on our accounts receivable page." },
    ],
  },
  "ar-follow-up": {
    layout: 7, hero: "full", photo: "tint", icon: "outline", pattern: "grid", accent: "#a8651a", image: "office",
    intro:
      "Aging receivables are worked on a defined schedule. We contact payers directly and document every action, so you always know where each account stands.",
    insight:
      "Balances age past timely-filing limits when follow-up is inconsistent. A schedule and a deadline watch keep them from slipping.",
    steps: [
      { title: "Review and prioritize", text: "Aging reports are reviewed, and accounts are prioritized by balance, payer and filing deadline." },
      { title: "Follow up with payers", text: "We follow up with payers by phone and through their portals." },
      { title: "Watch the deadlines", text: "Timely-filing deadlines are monitored so claims are not lost to the clock." },
      { title: "Clean up legacy A/R", text: "Older, unworked accounts can be taken on as a standalone cleanup project." },
    ],
    faqs: [
      { q: "Can you work old, unworked accounts?", a: "Yes. Legacy A/R cleanup can be a standalone project or part of a full engagement." },
      { q: "How do you decide which accounts to work first?", a: "By balance, payer and timely-filing deadline." },
      { q: "How will I see what has been done?", a: "We document every action, so you always know where each account stands." },
    ],
  },
  "payment-reconciliation": {
    layout: 4, hero: "center", photo: "gray", icon: "circle", pattern: "lines", accent: "#3f5d7a", image: "teamTable",
    intro:
      "Payments are posted accurately and matched against what you should have been paid. Differences are investigated, not written off.",
    insight:
      "Underpayments, incorrect adjustments and unapplied funds are identified and pursued instead of quietly written off.",
    steps: [
      { title: "Post payments", text: "ERA and manual EOB payments are posted line by line." },
      { title: "Reconcile deposits", text: "Deposits are matched to postings so every dollar is accounted for." },
      { title: "Identify underpayments", text: "Payments are compared with expected reimbursement to find underpayments." },
      { title: "Review credits and refunds", text: "Credit balances and refunds are reviewed before they become a problem." },
    ],
    faqs: [
      { q: "How do you spot underpayments?", a: "Payments are matched against expected reimbursement, line by line." },
      { q: "Do you post paper EOBs?", a: "Yes. We handle both ERA and manual EOB payment posting." },
      { q: "What about credit balances?", a: "Credit balance and refund review is part of the service." },
    ],
  },
  "revenue-cycle-reporting": {
    layout: 6, hero: "light", photo: "gray", icon: "square", pattern: "grid", accent: "#a23b57", image: "teamMeeting",
    intro:
      "You receive consistent reporting on charges, collections, A/R aging, denials and payer performance, with commentary on what changed and what we are doing about it.",
    insight:
      "No guesswork about the financial health of your practice: scheduled reports and review calls show where revenue stands and where it is delayed.",
    steps: [
      { title: "Monthly performance reporting", text: "Charges, collections, A/R aging, denials and payer performance, on a regular schedule." },
      { title: "A/R aging and payer mix", text: "See which payers hold your balances and how long they have been open." },
      { title: "Denial trend reporting", text: "Recurring denial reasons are tracked so they can be fixed at the source." },
      { title: "Scheduled review calls", text: "Your account lead walks through what changed and the next steps." },
    ],
    faqs: [
      { q: "What reports will I receive?", a: "Scheduled reports covering charges, collections, A/R aging, denials and payer performance." },
      { q: "Who explains the numbers?", a: "Your account lead, on scheduled review calls, with commentary on what changed and what we are doing about it." },
      { q: "Can reporting be added to our existing billing?", a: "Yes. Some practices keep billing in-house and bring us in for reporting." },
    ],
  },
};
