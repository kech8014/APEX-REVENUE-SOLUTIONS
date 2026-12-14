// Extra content for the most-searched specialty pages: common denial reasons,
// what the free claims audit looks at, and more FAQs. Like specialtyDetails,
// these are general billing facts, not promises; have a billing professional
// review them before publishing.
export const specialtyExtras = {
  ophthalmology: {
    denials: [
      "Routine vision services billed to the medical plan, or medical visits billed to the vision plan",
      "Missing or wrong eye modifiers (RT, LT, or bilateral)",
      "Injection drugs billed with the wrong units, or without a required prior authorization",
      "Diagnostic tests such as OCT and visual fields repeated beyond a payer's frequency limit",
      "Follow-up visits billed during a surgical global period",
    ],
    audit: [
      "Whether each visit went to the right plan, vision or medical",
      "Drug codes, units and authorizations on injection claims",
      "Eye modifiers on procedures and testing",
      "Denials on diagnostic testing and how often they repeat",
      "Open A/R by payer and age",
    ],
    faqs: [
      { q: "Are OCT and visual field tests limited by frequency?", a: "Many payers limit how often diagnostic tests such as OCT and visual fields are covered, and require a diagnosis that supports each test. Tracking prior testing helps avoid denials." },
      { q: "What is needed to bill an intravitreal injection?", a: "The drug given, the dose and units, the eye treated, the diagnosis and any prior authorization the plan requires." },
    ],
  },
  "radiology-imaging": {
    denials: [
      "No prior authorization for advanced imaging such as MRI, CT or PET",
      "The exam performed differs from the one authorized, for example with contrast instead of without",
      "Professional and technical components billed incorrectly",
      "Missing ordering provider information",
      "A diagnosis that does not support the exam ordered",
    ],
    audit: [
      "Authorizations matched against the exams actually performed",
      "Professional (26) and technical (TC) component billing",
      "Ordering provider details on claims",
      "Denials grouped by exam and payer",
      "Open A/R by payer and age",
    ],
    faqs: [
      { q: "What is the difference between the professional and technical component?", a: "The professional component (modifier 26) is the radiologist's interpretation. The technical component (TC) covers the equipment, staff and supplies. They are billed separately when different entities provide them, or together as a global claim when one does." },
      { q: "Why do imaging claims deny when an authorization was obtained?", a: "Often because the exam performed is not the one authorized, such as a different body area or contrast, or because the authorization expired before the exam date." },
    ],
  },
  dermatology: {
    denials: [
      "Office visits billed with a procedure without modifier 25 or without notes that support it",
      "Excisions coded with the wrong size or before pathology is final",
      "Cosmetic services billed to insurance, or covered services without medical-necessity notes",
      "Multiple procedures on the same day without the right modifiers",
      "Mohs surgery stages and blocks billed incorrectly",
    ],
    audit: [
      "Use of modifier 25 on visits with procedures",
      "Excision codes matched against pathology and size",
      "Mohs surgery claims",
      "How cosmetic and covered services are separated",
      "Open A/R by payer and age",
    ],
    faqs: [
      { q: "When can an office visit be billed on the same day as a procedure?", a: "When the visit includes a significant, separately identifiable evaluation beyond the usual pre-procedure work, documented in the note. The visit is then billed with modifier 25." },
      { q: "How does pathology affect excision billing?", a: "Excisions of benign and malignant lesions use different codes, and the code also depends on the size including margins, so the final pathology and measurements decide the claim." },
    ],
  },
  "orthopedic-surgery": {
    denials: [
      "Visits during a surgical global period billed without the right modifier",
      "Surgery, MRI or equipment provided without a required prior authorization",
      "Work or auto injury cases billed to the health plan instead of the responsible carrier",
      "Bilateral and multiple procedures billed without the right modifiers",
      "Braces and supplies billed without supporting documentation",
    ],
    audit: [
      "Global period visits and modifiers",
      "Authorizations for surgery, imaging and equipment",
      "Routing of workers' compensation and no-fault cases",
      "Multiple and bilateral procedure claims",
      "Open A/R by payer and age",
    ],
    faqs: [
      { q: "Can visits during a surgical global period be billed?", a: "Visits related to the surgery are generally included in the surgical payment. Unrelated problems, returns to the operating room and staged procedures can be billed with specific modifiers when documented." },
      { q: "Who pays for an injury case, the health plan or another carrier?", a: "Work injuries are usually billed to workers' compensation, and auto injuries in states such as New York to the no-fault carrier first, before any health plan." },
    ],
  },
  "pain-management": {
    denials: [
      "Injections without notes showing medical necessity and prior conservative treatment",
      "Procedures repeated within a payer's frequency limit",
      "No prior authorization for injections or radiofrequency ablation",
      "Drug tests coded for the wrong test type or without medical necessity",
      "Wrong spinal levels or sides on injection claims",
    ],
    audit: [
      "Authorizations for injections and ablations",
      "Procedure frequency against payer limits",
      "Drug testing claims and denials",
      "Routing of workers' compensation and no-fault cases",
      "Open A/R by payer and age",
    ],
    faqs: [
      { q: "Do pain injections need prior authorization?", a: "Many plans require prior authorization for epidural steroid injections, facet procedures and radiofrequency ablation, and the requirements vary by payer." },
      { q: "How do frequency limits affect billing?", a: "Payers often limit how many injections or ablations are covered in a period, so prior treatment dates need to be checked before scheduling and billing." },
    ],
  },
};
