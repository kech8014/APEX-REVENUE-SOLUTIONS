// Assumptions behind the medical billing cost calculator (/cost-calculator).
// Every visitor can change the inputs; these are only the starting values.
// The outsourced range is the commonly published industry range, not an APEX
// quote. Replace it with APEX's approved pricing when that is ready.

export const calculatorDefaults = {
  monthlyCollections: 100000,
  billingStaff: 2,
  // BLS, Medical Records Specialists (SOC 29-2072), New York annual mean wage
  // $60,510: https://www.bls.gov/oes/current/oes292072.htm
  salary: 60000,
  // BLS Employer Costs for Employee Compensation, March 2026, private industry:
  // benefits $14.01 per $32.60 of wages, about 43% on top of salary.
  // https://www.bls.gov/news.release/ecec.nr0.htm
  benefitsPct: 43,
  // Practice management software, clearinghouse, statements, postage, training.
  // A starting assumption; each practice should enter its own figure.
  monthlyOverhead: 600,
};

// Typical outsourced fee as a percentage of collections. Published ranges
// cluster around 4% to 9%, depending on specialty, volume and scope.
// https://www.softwareadvice.com/resources/outsource-medical-billing
export const outsourcedRange = { low: 4, high: 9 };
