// Per-specialty page content and styling. The "diffs" are general facts about
// how each specialty is coded and paid, not promises about what APEX will do;
// have a billing professional review them before publishing.
// layout: 1 timeline, 3 stacked, 4 grid, 5 tabs, 6 accordion, 7 big numbers, 8 split screen.
export const specialtyDetails = {
  anesthesiology: {
    layout: 5, hero: "center", photo: "arch", icon: "circle", pattern: "grid", accent: "#176b76",
    lead: "Anesthesia billing depends on time, supervision and modifiers, and small documentation gaps change payment.",
    intro: "Anesthesia claims are built from base units, time and modifiers, and every payer applies its own rules. Practices that cover hospitals, surgery centers and offices often bill the same service several different ways.",
    insight: "In anesthesia, minutes and modifiers are the claim. Getting both right at the start is the difference between a clean payment and a long follow-up.",
    diffs: [
      { title: "Time-based billing", text: "Anesthesia is billed using base units plus time, so accurate start and stop times in the record matter." },
      { title: "Supervision and care-team modifiers", text: "When physicians and CRNAs work together, modifiers describe who did what, and payers apply them differently." },
      { title: "Multiple sites of service", text: "Hospital, ASC and office cases can follow different contracts and payers, even within one group." },
      { title: "Pain and procedure overlap", text: "Blocks and acute pain services can be billed separately from the anesthetic, and payers look closely at when." },
    ],
    faqs: [
      { q: "How is anesthesia billed?", a: "Anesthesia is generally billed using base units, time units and any modifiers, rather than a flat fee for the procedure." },
      { q: "Why do modifiers matter in anesthesia?", a: "Modifiers show whether the anesthesiologist personally performed or supervised care and how many cases overlapped, and payers can pay differently depending on them." },
    ],
  },
  "pain-management": {
    layout: 7, hero: "full", photo: "tint", icon: "outline", pattern: "lines", accent: "#2a5fa8",
    lead: "Injections, drug testing and prior authorizations each have their own rules, and payers watch them closely.",
    intro: "Pain practices combine procedures, medication management and sometimes injury-related cases, so one practice can deal with several kinds of payers and rules at once.",
    insight: "In pain management, documentation is what makes a procedure payable: medical necessity first, then the correct code.",
    diffs: [
      { title: "Medical necessity documentation", text: "Injections and nerve procedures are typically covered only when the record supports why they were needed." },
      { title: "Frequency limits", text: "Many payers limit how often certain procedures can be repeated, so tracking prior treatment matters." },
      { title: "Drug testing rules", text: "Urine drug testing is coded by test type, and payers apply their own medical-necessity policies." },
      { title: "Injury-related cases", text: "Workers’ compensation and personal-injury cases follow different billing and payment rules from health insurance." },
    ],
    faqs: [
      { q: "Why are injection procedures denied?", a: "Common reasons include missing medical-necessity documentation, repeat procedures inside a payer’s frequency limit, and missing prior authorization." },
      { q: "How is billing different for workers’ compensation cases?", a: "They are billed to the carrier rather than the patient’s health plan, usually on state-specific fee schedules and forms, and often with attachments such as reports." },
    ],
  },
  "orthopedic-surgery": {
    layout: 4, hero: "split", photo: "gray", icon: "filled", pattern: "none", accent: "#1f7a5c",
    lead: "Surgical global periods, modifiers and injury-related payers make orthopedic billing detail-heavy.",
    intro: "Orthopedic practices bill office visits, in-office imaging and injections, and surgery, sometimes for the same patient in the same week. Rules about what is included in surgery and what can be billed separately drive payment.",
    insight: "Much of orthopedic revenue is decided by what the global surgical package includes and what is billed on top of it.",
    diffs: [
      { title: "Global surgical periods", text: "Surgeries carry a post-operative period in which related visits are included in the surgical payment, and exceptions need the right modifier." },
      { title: "Modifiers on multiple procedures", text: "Multiple, bilateral and staged procedures are paid differently, and the modifiers tell the payer which applies." },
      { title: "Authorization and implants", text: "Surgeries and advanced imaging often need prior authorization, and implants and supplies have their own coding rules." },
      { title: "Workers’ comp and auto cases", text: "Injury-related claims go to different payers on different rules, often with attachments." },
    ],
    faqs: [
      { q: "What is a global period?", a: "A global period is a set window after surgery during which routine follow-up care is included in the surgery payment. Unrelated or unplanned services during that window need modifiers to be paid." },
      { q: "Why are orthopedic claims denied?", a: "Frequent causes include missing prior authorization, incorrect modifiers, and bundling of services that payers consider part of the surgery." },
    ],
  },
  cardiology: {
    layout: 6, hero: "full", photo: "gray", icon: "square", pattern: "lines", accent: "#7a4a9a",
    lead: "Diagnostic testing, imaging authorizations and device monitoring give cardiology billing its own rhythm.",
    intro: "Cardiology practices combine office visits with in-office testing, imaging and, often, device and monitoring services. Each is coded and paid under different rules.",
    insight: "In cardiology, the test is often a separate claim from the visit, and each needs its own correct coding and authorization.",
    diffs: [
      { title: "Professional and technical components", text: "In-office tests can be billed as a global service or split into professional and technical parts, depending on who owns the equipment and does the reading." },
      { title: "Imaging authorizations", text: "Advanced cardiac imaging often needs prior authorization, sometimes through a separate benefit manager." },
      { title: "Device and monitoring services", text: "Remote device checks and monitoring services bill on a recurring basis with time and documentation requirements." },
      { title: "Procedure coding in the cath lab", text: "Interventional procedures are coded by vessel and service, and add-on codes and modifiers affect payment." },
    ],
    faqs: [
      { q: "What is a professional versus a technical component?", a: "The professional component is the physician’s reading and report; the technical component covers equipment, supplies and staff. A global claim bills both together." },
      { q: "Do cardiology tests need prior authorization?", a: "Many commercial plans require prior authorization for advanced imaging and some procedures, and the requirements vary by plan." },
    ],
  },
  neurosurgery: {
    layout: 1, hero: "light", photo: "circle", icon: "outline", pattern: "none", accent: "#a8651a",
    lead: "Complex cases, surgical teams and authorizations make neurosurgery claims some of the most detailed.",
    intro: "Neurosurgery cases are complex, often involve a surgical team, and are paid under global periods and modifiers, with frequent authorization requirements and workers’ compensation cases.",
    insight: "Complex surgery means complex claims: levels, instrumentation and team roles all change what is billed and paid.",
    diffs: [
      { title: "Surgical team roles", text: "Assistant surgeons and co-surgeons are billed with specific modifiers, and payers set their own rules for paying them." },
      { title: "Spine coding detail", text: "Spine surgery codes depend on the levels treated and the instrumentation used, so operative notes must support each code." },
      { title: "Neuromonitoring", text: "Intraoperative neuromonitoring may be billed by a separate group, and payer policies for it vary." },
      { title: "Authorization and injury cases", text: "Many procedures require prior authorization, and spine cases often involve workers’ compensation." },
    ],
    faqs: [
      { q: "Why do assistant-surgeon claims get denied?", a: "Payers often pay assistants only for certain procedures and with specific modifiers, so a claim can be denied if the procedure or modifier does not qualify." },
      { q: "What affects spine surgery payment?", a: "The levels treated, the approach, any instrumentation or grafts, and whether the documentation supports each code." },
    ],
  },
  "radiology-imaging": {
    layout: 3, hero: "split", photo: "arch", icon: "circle", pattern: "dots", accent: "#3f5d7a",
    lead: "Split professional and technical claims and imaging authorizations define radiology billing.",
    intro: "Radiology groups read studies for hospitals, imaging centers and referring practices. The same study can be billed as a global service, a professional component or a technical component, depending on who does what.",
    insight: "In radiology, who owns the equipment and who reads the study decides which claim is billed.",
    diffs: [
      { title: "Global, professional and technical billing", text: "The reading physician and the facility may each bill their own part of the same study." },
      { title: "Authorization before the scan", text: "Many plans require prior authorization for advanced imaging, usually obtained before the study." },
      { title: "Add-on and contrast codes", text: "Contrast, add-on and multiple-view codes affect payment and need to match the report." },
      { title: "Reading-group contracts", text: "Groups contracted to read for hospitals often bill under the hospital’s payer arrangements, which can differ by site." },
    ],
    faqs: [
      { q: "Why is the professional component billed separately?", a: "When a hospital or imaging center owns the equipment, the reading physician bills the professional component and the facility bills the technical component." },
      { q: "Who obtains prior authorization for imaging?", a: "Usually the ordering provider or the imaging site, depending on the plan and the arrangement; it should be in place before the scan." },
    ],
  },
  gastroenterology: {
    layout: 8, hero: "full", photo: "arch", icon: "square", pattern: "none", accent: "#a23b57",
    lead: "Screening, diagnostic and therapeutic endoscopy are coded differently, and so is what the patient pays.",
    intro: "Gastroenterology practices see patients in the office, perform endoscopy in centers and hospitals, and work with pathology and anesthesia. A single procedure can involve several claims.",
    insight: "A colonoscopy that starts as screening can change category during the procedure, and that changes coding and patient cost share.",
    diffs: [
      { title: "Screening versus diagnostic", text: "Screening colonoscopy is covered differently from diagnostic or therapeutic procedures, and the coding must reflect what actually happened." },
      { title: "Patient cost share", text: "When a screening becomes therapeutic, patient responsibility can change, so modifiers and documentation matter." },
      { title: "Pathology and anesthesia", text: "Procedures often involve pathology and anesthesia claims that have to line up with the endoscopy claim." },
      { title: "Facility and professional claims", text: "Endoscopy centers bill a facility claim while physicians bill their professional service." },
    ],
    faqs: [
      { q: "Why does a screening colonoscopy sometimes bill like a diagnostic one?", a: "If a polyp is removed or a problem is addressed during a screening, the procedure is coded as therapeutic or diagnostic, and the patient’s cost share can change." },
      { q: "What is a facility fee versus a professional fee?", a: "The facility fee covers the center, equipment and staff; the professional fee is the physician’s service. They are billed separately." },
    ],
  },
  "oncology-hematology": {
    layout: 5, hero: "center", photo: "tint", icon: "filled", pattern: "dots", accent: "#4a56a6",
    lead: "Drug billing, authorizations and treatment regimens make oncology claims complex and high-value.",
    intro: "Oncology practices administer high-cost drugs, manage long treatment regimens and often work with radiation and clinical trials. Accurate drug coding and authorization drive payment.",
    insight: "In oncology, the drug is often the largest line on the claim, so units, dosing and authorization have to be right.",
    diffs: [
      { title: "Drug codes and units", text: "Each drug is billed with a specific code and number of units, and mismatches with the administered dose cause denials." },
      { title: "Discarded drug", text: "Payers can require modifiers that report discarded drug amounts, and the rules differ by payer." },
      { title: "Regimen authorizations", text: "Treatment regimens and radiation often need prior authorization, sometimes through a specialty benefit manager." },
      { title: "Clinical trial billing", text: "Routine care in a trial and trial-funded items must be separated so the right party is billed." },
    ],
    faqs: [
      { q: "Why do oncology claims get denied?", a: "Common reasons include drug unit mismatches, missing authorization for a regimen, and documentation that does not support the drug or dose." },
      { q: "How is clinical trial billing different?", a: "Items paid by the trial sponsor must be kept apart from routine care billed to insurance, and the split needs to be documented." },
    ],
  },
  dermatology: {
    layout: 7, hero: "split", photo: "gray", icon: "circle", pattern: "grid", accent: "#66742a",
    lead: "Same-day procedures, lesion coding and the line between medical and cosmetic shape dermatology claims.",
    intro: "Dermatology practices bill office visits, biopsies and procedures, and sometimes Mohs surgery and pathology. A single visit often includes both an evaluation and a procedure.",
    insight: "A dermatology visit can contain two billable services, and the modifier between them decides whether both are paid.",
    diffs: [
      { title: "Visit plus procedure on the same day", text: "When an evaluation and a procedure happen together, a modifier shows the visit was separate, and documentation must support it." },
      { title: "Lesion size and site", text: "Excision and destruction codes depend on lesion size, type and location, so the record must capture them." },
      { title: "Mohs and pathology", text: "Mohs surgery is coded by stage and site and works with pathology that may be billed separately." },
      { title: "Medical versus cosmetic", text: "Medically necessary services are billed to insurance, while cosmetic services are generally not covered." },
    ],
    faqs: [
      { q: "Why is modifier 25 important in dermatology?", a: "It tells the payer that an evaluation and management service was significant and separate from a procedure performed the same day. Without it, the visit is often denied as bundled." },
      { q: "What makes a skin procedure medically necessary?", a: "Payers generally look for documented symptoms or risk, such as a suspicious lesion, and a record that supports the procedure performed." },
    ],
  },
  urology: {
    layout: 4, hero: "full", photo: "gray", icon: "outline", pattern: "dots", accent: "#a14b2f",
    lead: "In-office procedures, drug administration and lab services give urology its own billing mix.",
    intro: "Urology practices perform procedures in the office, administer injectable drugs, run in-office labs and pathology, and operate in surgery centers. Each has its own coding and payer rules.",
    insight: "In urology, a lot of revenue is earned outside the exam room visit: procedures, drugs and lab work each bill on their own.",
    diffs: [
      { title: "Office procedures", text: "Procedures such as cystoscopy are coded separately from the visit and need documentation supporting each service." },
      { title: "Injectable drugs", text: "Drugs given in the office are billed by code and units, and many require prior authorization." },
      { title: "In-office lab and pathology", text: "Practices that run their own lab or read pathology bill those services separately." },
      { title: "Surgery centers and lithotripsy", text: "Procedures done in centers involve both facility and professional claims." },
    ],
    faqs: [
      { q: "Are in-office urology procedures billed separately from the visit?", a: "Often yes. A procedure performed during a visit is typically coded on its own, and the visit is billed separately only if it was a distinct service." },
      { q: "Why do injectable drug claims get denied?", a: "Frequent reasons are missing prior authorization, unit mismatches, and documentation that does not support the diagnosis." },
    ],
  },
  ophthalmology: {
    layout: 6, hero: "center", photo: "arch", icon: "filled", pattern: "grid", accent: "#1f7f95",
    lead: "Medical and routine eye care bill to different plans, and procedures add drug and laterality rules.",
    intro: "Ophthalmology practices see patients for medical eye conditions and for routine care, perform procedures and surgery, and administer injections. Which plan pays depends on the reason for the visit.",
    insight: "In eye care, the same patient can have two plans for two reasons, and the claim has to go to the right one.",
    diffs: [
      { title: "Medical versus routine vision", text: "Routine eye exams and glasses usually bill to a vision plan, while medical eye problems bill to health insurance." },
      { title: "Injections and drugs", text: "Intravitreal injections are billed with the drug code and units, and plans may require prior authorization." },
      { title: "Laterality", text: "Claims need to show which eye was treated, and bilateral services are paid under specific rules." },
      { title: "Cataract surgery and global periods", text: "Surgery carries a post-operative period, and patient-paid upgrades such as premium lenses are handled apart from the insured portion." },
    ],
    faqs: [
      { q: "Why can an eye visit bill to two different insurances?", a: "A routine exam may be covered by a vision plan, while a medical problem found at the visit is billed to the health plan. The reason for the visit decides which." },
      { q: "How is cataract surgery billed?", a: "The surgery is billed with its global period for related follow-up, and any patient-paid upgrades are kept separate from the insurance claim." },
    ],
  },
  "plastic-surgery": {
    layout: 1, hero: "light", photo: "arch", icon: "square", pattern: "lines", accent: "#8e3b79",
    lead: "Reconstructive work is billed to insurance and needs medical-necessity proof before and after surgery.",
    intro: "Plastic surgery practices handle reconstruction, wound care and hand or craniofacial cases that are billed to insurance, alongside cosmetic work that is not. Telling the two apart, with documentation, decides coverage.",
    insight: "For insured plastic surgery, coverage depends on the record: why the surgery was needed, and what was done.",
    diffs: [
      { title: "Medical necessity", text: "Reconstruction is covered when the record shows a medical reason, and payers often ask for photos and reports." },
      { title: "Prior authorization", text: "Many reconstructive procedures need approval before surgery." },
      { title: "Breast reconstruction", text: "Federal law requires many plans that cover mastectomy to also cover reconstruction, but plan details and authorization still apply." },
      { title: "Wound care and skin substitutes", text: "Wound care products have specific coding and payer policies that change over time." },
    ],
    faqs: [
      { q: "How do payers tell reconstructive from cosmetic?", a: "They look for a documented medical reason, such as injury, disease or a functional problem, and a plan of care that supports the procedure." },
      { q: "Does insurance cover breast reconstruction?", a: "Many plans that cover mastectomy are required by federal law to cover reconstruction. Coverage details and authorization requirements vary by plan." },
    ],
  },
  "emergency-medicine": {
    layout: 3, hero: "full", photo: "arch", icon: "outline", pattern: "grid", accent: "#2f6b3a",
    lead: "High volume, varied payers and federal protections make emergency billing different from other specialties.",
    intro: "Emergency groups bill a large number of visits across every payer type, including patients with no insurance. Levels of service, critical care and out-of-network rules shape the claims.",
    insight: "In the emergency department, patients arrive under every kind of coverage, and the claim has to be right whichever plan is on file.",
    diffs: [
      { title: "Level of service coding", text: "ED visits are coded by level, and critical care is billed separately when it applies, with time documented." },
      { title: "Out-of-network protections", text: "Federal rules limit what patients can be billed for out-of-network emergency care, which affects how payers and groups settle claims." },
      { title: "Varied payer mix", text: "Medicaid, commercial, Medicare and self-pay patients all appear, so eligibility and registration data drive payment." },
      { title: "Volume and speed", text: "High claim volume with modest values means small errors add up quickly." },
    ],
    faqs: [
      { q: "Why does out-of-network billing matter in emergency care?", a: "Emergency physicians often cannot choose which plans they contract with, and federal protections limit patient billing, so payment is settled between the payer and the provider." },
      { q: "When is critical care billed?", a: "When the documented care meets the definition of critical care and the time spent is recorded; it is billed separately from the standard ED visit levels." },
    ],
  },
  "physical-therapy": {
    layout: 8, hero: "center", photo: "tint", icon: "circle", pattern: "lines", accent: "#55657a",
    lead: "Timed codes, plan-of-care rules and visit limits define therapy billing.",
    intro: "Therapy practices bill by timed units, certify a plan of care, and manage visit limits and authorizations across many payers. Documentation drives payment at every step.",
    insight: "In therapy, minutes become units, and the units have to match the notes.",
    diffs: [
      { title: "Timed units", text: "Many therapy codes are billed in 15-minute units, and Medicare uses a minute-based rule to convert time into units." },
      { title: "Plan of care", text: "A certified plan of care and timely recertification support continued payment." },
      { title: "Visit limits and authorization", text: "Plans may cap visits or require authorization, so tracking use matters." },
      { title: "Medicare therapy rules", text: "Medicare uses therapy modifiers and a threshold that triggers additional documentation of medical necessity." },
    ],
    faqs: [
      { q: "What is the 8-minute rule?", a: "It is Medicare’s method for converting total timed minutes into billable units. A service must typically reach at least 8 minutes to count toward a unit." },
      { q: "Why do therapy claims get denied?", a: "Common reasons include visit limits, missing or expired plans of care, and notes that do not support the minutes or medical necessity." },
    ],
  },
  "primary-care": {
    layout: 5, hero: "light", photo: "gray", icon: "square", pattern: "none", accent: "#9a5a2e",
    lead: "High volume, preventive and problem visits, and care-management codes make primary care a game of accuracy at scale.",
    intro: "Primary care and internal medicine practices see a high volume of visits with modest value each, across payers that include Medicare Advantage and Medicaid. Accurate coding and complete documentation keep that volume paid.",
    insight: "In primary care, small errors repeat across thousands of visits, so accuracy on every claim is the business.",
    diffs: [
      { title: "Level of visit coding", text: "Visits are coded by complexity or time, and the record must support the level billed." },
      { title: "Preventive and problem visits together", text: "When a preventive visit includes a separate problem, the claim often needs a modifier and documentation for both." },
      { title: "Chronic and transitional care", text: "Care-management services have time, consent and documentation requirements." },
      { title: "Medicare Advantage and risk adjustment", text: "Documenting and coding chronic conditions accurately affects payment for Medicare Advantage patients." },
    ],
    faqs: [
      { q: "Can a preventive visit and a sick visit be billed together?", a: "Sometimes. When a significant, separate problem is addressed during a preventive visit, both services can be billed with a modifier and documentation for each." },
      { q: "What are care-management services?", a: "They are monthly services for patients with chronic conditions, billed with time, consent and care-plan documentation requirements." },
    ],
  },
};
