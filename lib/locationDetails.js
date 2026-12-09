// Per-location content. These are general, widely known facts about each
// state's programs and payers, not claims about APEX's contracts. Verify each
// one before publishing. layout: 1 = timeline, 4 = grid.
export const locationDetails = {
  "new-york-city": {
    layout: 6, hero: "split", photo: "gray", icon: "circle", pattern: "none", accent: "#176b76",
    lead: "Medical billing support for practices in Manhattan, Brooklyn, Queens, the Bronx and Staten Island.",
    intro: "New York City practices bill a dense mix of commercial plans, Medicare, Medicaid managed care and no-fault auto claims. We are based in New York City and support independent practices across the five boroughs.",
    insight: "In New York City, one waiting room can hold patients on a dozen different plans, and every claim has to go to the right one.",
    diffs: [
      { title: "Large commercial and Blue plans", text: "Empire BlueCross BlueShield, EmblemHealth and other large carriers are common in the city, each with its own claim rules and authorizations." },
      { title: "Medicaid managed care", text: "New York Medicaid is delivered largely through managed care plans such as Healthfirst, Fidelis Care and MetroPlus, so a patient’s plan decides where the claim is sent." },
      { title: "No-fault auto claims", text: "New York is a no-fault state, so medical bills after a car accident are generally submitted to the auto insurer under no-fault rules, with their own forms and deadlines." },
      { title: "Workers’ compensation", text: "Work-related injuries are billed under New York Workers’ Compensation Board rules, with their own fee schedules and forms." },
    ],
    faqs: [
      { q: "Does New York have special rules for auto accident billing?", a: "Yes. New York is a no-fault state, so medical bills after an auto accident are generally submitted to the auto insurer under no-fault rules, with their own forms and filing deadlines." },
      { q: "Who oversees Medicaid in New York?", a: "The New York State Department of Health oversees Medicaid, and much of it is delivered through managed care plans, so a patient’s plan determines where claims are sent." },
    ],
  },
  "new-york-state": {
    layout: 1, hero: "full", photo: "circle", icon: "outline", pattern: "dots", accent: "#0f5660",
    lead: "Medical billing support for practices across New York State, from Long Island to the upstate regions.",
    intro: "Payers differ across New York State: the plans that dominate the city are not the ones that dominate Long Island, the Hudson Valley or upstate. We support independent practices statewide.",
    insight: "Downstate and upstate New York have different payer landscapes, so a practice’s billing depends on where it sees patients.",
    diffs: [
      { title: "Regional commercial plans", text: "Excellus BlueCross BlueShield serves much of upstate and western New York, while Empire and EmblemHealth are prominent downstate." },
      { title: "Medicare contractor", text: "Medicare Part B claims in New York are processed by National Government Services, the regional Medicare contractor, which publishes its own local coverage rules." },
      { title: "Medicaid and managed care", text: "Medicaid is overseen by the state Department of Health and delivered largely through managed care plans such as Fidelis Care and Healthfirst." },
      { title: "No-fault and workers’ comp", text: "Auto accident claims follow no-fault rules, and work injuries follow the state Workers’ Compensation Board’s rules." },
    ],
    faqs: [
      { q: "Who processes Medicare claims in New York?", a: "Medicare Part B claims in New York are handled by National Government Services, the regional Medicare Administrative Contractor." },
      { q: "Do payers differ across New York?", a: "Yes. Blue plans and regional carriers vary between downstate and upstate, so a practice’s payer mix depends on where it sees patients." },
    ],
  },
  "new-jersey": {
    layout: 3, hero: "center", photo: "arch", icon: "filled", pattern: "grid", accent: "#2b8693",
    lead: "Medical billing support for practices across New Jersey.",
    intro: "New Jersey practices bill a payer mix shaped by Horizon Blue Cross Blue Shield of New Jersey, the NJ FamilyCare managed care plans and the state’s personal injury protection auto rules.",
    insight: "New Jersey auto accident claims run through personal injury protection, which changes who is billed first.",
    diffs: [
      { title: "A major Blue plan", text: "Horizon Blue Cross Blue Shield of New Jersey is a major commercial payer in the state, with its own claim and authorization rules." },
      { title: "NJ FamilyCare", text: "New Jersey’s Medicaid and children’s health program, NJ FamilyCare, is delivered largely through managed care plans." },
      { title: "Personal injury protection", text: "After an auto accident, medical bills are generally submitted to the patient’s PIP coverage within its limits and forms." },
      { title: "Medicare contractor", text: "Medicare Part B claims in New Jersey are processed by Novitas Solutions, the regional Medicare contractor." },
    ],
    faqs: [
      { q: "What is PIP in New Jersey?", a: "Personal injury protection is the medical coverage in a New Jersey auto policy. After an accident, medical bills are generally submitted to the PIP carrier within its limits." },
      { q: "What is NJ FamilyCare?", a: "NJ FamilyCare is New Jersey’s Medicaid and children’s health insurance program, delivered largely through managed care plans." },
    ],
  },
  connecticut: {
    layout: 8, hero: "light", photo: "arch", icon: "square", pattern: "dots", accent: "#176b76",
    lead: "Medical billing support for practices across Connecticut.",
    intro: "Connecticut practices bill a mix of Anthem Blue Cross and Blue Shield, ConnectiCare, Cigna and other carriers, alongside Medicare and the state’s HUSKY Health program.",
    insight: "A Connecticut practice can see Anthem, ConnectiCare, Cigna and HUSKY Health patients on the same day.",
    diffs: [
      { title: "Regional commercial plans", text: "Anthem Blue Cross and Blue Shield of Connecticut and ConnectiCare are prominent in the state, and Cigna is headquartered there." },
      { title: "HUSKY Health", text: "Connecticut’s Medicaid program, HUSKY Health, is administered by the state Department of Social Services." },
      { title: "Medicare contractor", text: "Medicare Part B claims in Connecticut are processed by National Government Services, the regional Medicare contractor." },
      { title: "Workers’ compensation", text: "Work-related injuries are handled under the rules of the Connecticut Workers’ Compensation Commission." },
    ],
    faqs: [
      { q: "What is HUSKY Health?", a: "HUSKY Health is Connecticut’s Medicaid program, administered by the state Department of Social Services." },
      { q: "Who processes Medicare claims in Connecticut?", a: "Medicare Part B claims in Connecticut are handled by National Government Services, the regional Medicare Administrative Contractor." },
    ],
  },
};
