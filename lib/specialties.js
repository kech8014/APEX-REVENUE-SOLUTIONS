// Specialty pages. "types" are the kinds of practices within each specialty
// that we are prepared to support. Patient-pay-only lines are left out because
// APEX bills insurance. No fees, payer statistics or carrier claims live here.
export const specialtyPages = [
  {
    slug: "anesthesiology", icon: "Syringe", name: "Anesthesiology", image: "teamMeeting",
    types: ["General / surgical anesthesia & care team", "Ambulatory / ASC & office-based", "Monitored anesthesia care & sedation", "Obstetric anesthesia", "Cardiothoracic & vascular", "Pediatric & neuroanesthesia", "Regional anesthesia & acute pain", "Dental & oral-surgery anesthesia", "Critical care, sleep & palliative"],
  },
  {
    slug: "pain-management", icon: "Activity", name: "Pain Management", image: "consult",
    types: ["Interventional spine", "Neuromodulation", "Medication management & urine drug testing", "Workers’ comp & personal injury"],
  },
  {
    slug: "orthopedic-surgery", icon: "Bone", name: "Orthopedic Surgery", image: "physicianLaptop",
    types: ["General ortho & sports medicine clinic", "Joint replacement & bundled payments", "DME / bracing", "Orthopedic urgent care", "Spine, hand, foot & ankle surgery", "Workers’ comp & personal injury", "Ortho ASC"],
  },
  {
    slug: "cardiology", icon: "HeartPulse", name: "Cardiology", image: "physicianTablet",
    types: ["General / clinical cardiology", "Non-invasive imaging", "Interventional / cath lab", "Electrophysiology & device clinic", "Ambulatory cardiac monitoring (IDTF)", "Cardiac rehabilitation"],
  },
  {
    slug: "neurosurgery", icon: "Brain", name: "Neurosurgery", image: "analytics",
    types: ["Spine surgery", "Cranial & tumor", "Stereotactic radiosurgery", "Functional (DBS, epilepsy, pain)", "Intraoperative neuromonitoring", "Neurotrauma / inpatient consults"],
  },
  {
    slug: "radiology-imaging", icon: "ScanLine", name: "Radiology / Imaging", image: "laptopCharts",
    types: ["Diagnostic radiology (reading groups)", "Imaging centers / IDTF", "Interventional radiology", "Breast imaging / mammography", "Nuclear medicine & PET", "Teleradiology"],
  },
  {
    slug: "gastroenterology", icon: "Pill", name: "Gastroenterology", image: "clinic",
    types: ["Endoscopy (screening & diagnostic)", "Endoscopy centers (ASC)", "Anesthesia for endoscopy", "GI pathology / in-house lab", "IBD / infusion center", "Capsule endoscopy & motility"],
  },
  {
    slug: "oncology-hematology", icon: "Microscope", name: "Oncology / Hematology", image: "professional",
    types: ["Medical oncology (community)", "Infusion & drug inventory (buy-and-bill)", "Radiation oncology", "Hematology / benign heme", "Clinical trials billing", "Hospital-based oncology"],
  },
  {
    slug: "dermatology", icon: "ScanFace", name: "Dermatology", image: "consult",
    types: ["Medical dermatology", "Mohs surgery", "Dermatopathology"],
  },
  {
    slug: "urology", icon: "Droplets", name: "Urology", image: "physicianTablet",
    types: ["General urology clinic", "Advanced prostate cancer / drug administration", "Urodynamics", "In-office lab & pathology", "Urology ASC / lithotripsy", "Radiation for prostate cancer"],
  },
  {
    slug: "ophthalmology", icon: "Eye", name: "Ophthalmology", image: "physicianLaptop",
    types: ["Comprehensive / medical ophthalmology", "Retina (anti-VEGF injections)", "Cataract & refractive surgery", "Glaucoma", "Optometry & optical", "Oculoplastics"],
  },
  {
    slug: "plastic-surgery", icon: "Sparkles", name: "Plastic Surgery", image: "teamTable",
    types: ["Breast & general reconstruction", "Wound care & burns", "Hand & craniofacial"],
  },
  {
    slug: "emergency-medicine", icon: "Siren", name: "Emergency Medicine", image: "corridor",
    types: ["Hospital ED physician groups", "Urgent care", "Freestanding ED / micro-hospital", "EMS / ambulance"],
  },
  {
    slug: "physical-therapy", icon: "Dumbbell", name: "Physical Therapy", image: "office",
    types: ["Outpatient orthopedic / sports PT", "Hospital-based & inpatient rehab", "Skilled nursing therapy", "Home health therapy", "Pediatric therapy, OT & speech", "Remote therapeutic monitoring", "Workers’ comp & chiropractic"],
  },
  {
    slug: "primary-care", icon: "Stethoscope", name: "Primary Care / Internal Medicine", image: "paperwork",
    types: ["Family & internal medicine", "Pediatrics", "Chronic care & remote monitoring", "Medicare Advantage & risk adjustment", "FQHC / community health centers"],
  },
];
