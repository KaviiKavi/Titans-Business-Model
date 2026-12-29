// Official DPR & Verified Tiruppur District Census 2011 Data
// Zero external APIs or backend dependencies

export const CATCHMENT_VILLAGES = [
  {
    name: 'Poolavadi',
    distanceKm: 0.0,
    taluk: 'Udumalaipettai',
    pop2011: 3589,
    households: 1070,
    pop2026: 3858,
    eligible15to50: 2045,
    note: 'Gym Location (Hub)',
  },
  {
    name: 'Athukinathupatti',
    distanceKm: 4.9,
    taluk: 'Udumalaipettai',
    pop2011: 1565,
    households: 487,
    pop2026: 1682,
    eligible15to50: 892,
  },
  {
    name: 'Munduvelampatti',
    distanceKm: 5.3,
    taluk: 'Dharapuram',
    pop2011: 4199,
    households: 1342,
    pop2026: 4514,
    eligible15to50: 2392,
    note: 'Incl. Bommanaickenpatti hamlet',
  },
  {
    name: 'Periyakumarapalayam',
    distanceKm: 5.4,
    taluk: 'Dharapuram',
    pop2011: 2177,
    households: 641,
    pop2026: 2340,
    eligible15to50: 1240,
  },
  {
    name: 'Navanari',
    distanceKm: 6.0,
    taluk: 'Dharapuram',
    pop2011: 1432,
    households: 419,
    pop2026: 1539,
    eligible15to50: 816,
    note: 'Incl. Kallipalayam hamlet',
  },
  {
    name: 'Periapatti',
    distanceKm: 6.7,
    taluk: 'Udumalaipettai',
    pop2011: 3039,
    households: 967,
    pop2026: 3267,
    eligible15to50: 1731,
  },
  {
    name: 'Marudur',
    distanceKm: 9.5,
    taluk: 'Dharapuram',
    pop2011: 1039,
    households: 319,
    pop2026: 1117,
    eligible15to50: 592,
  },
  {
    name: 'Kuppampalayam',
    distanceKm: 9.6,
    taluk: 'Udumalaipettai',
    pop2011: 678,
    households: 207,
    pop2026: 729,
    eligible15to50: 386,
  },
]

// Exact aggregate totals from RGI formula (17,718 * 1.075 = 19,046.85 -> 19,047; * 0.53 = 10,094.83 -> 10,095)
export const CATCHMENT_TOTALS = {
  pop2011: 17718,
  households: 5452,
  pop2026: 19047,
  eligible15to50: 10095,
  modeledFloor: 10000,
}

export const LOAN_CONSTANTS = {
  projectCost: 2156000,
  ownerContribution: 100000,
  termLoanPrincipal: 2056000,
  subsidyRate: 0.25,
  subsidyAmount: 539000, // 25% of ₹21,56,000
  postSubsidyPrincipal: 1517000, // ₹20,56,000 - ₹5,39,000
  tenureYears: 7,
  tenureMonths: 84,
  baseInterestRate: 0.11,
  subventionRate: 0.03,
  subventedInterestRate: 0.08,
}

export const EB_TARIFF = {
  sanctionedLoadKw: 5,
  fixedChargePerKw: 110, // TNPDCL LT-V ₹110/kW/mo
  energyRatePerUnit: 10.45, // ₹10.45/unit
  electricityTaxRate: 0.05, // 5% tax on energy charges -> ₹550 + 350*10.45*1.05 = ₹4,390.38
}

export const FIXED_STAFF_COSTS = {
  fullTimeTrainer: 15000,
  partTimeTrainerCount: 2,
  partTimeTrainerEach: 6000,
  cleaner: 2000,
}

export const DEFAULT_PARAMS = {
  members: 100, // Default preset: 1.0% Target (100 Members)
  monthlyFee: 1200,
  ptClients: 5,
  ptFee: 5000,
  wheyTubs: 10,
  wheyNetProfitPerTub: 500,
  ebUnits: 178,
  landRent: 3000,
  maintenance: 2000,
  ownerSalary: 0,
  receptionistSalary: 0,
}

export const STEPS = [
  { id: 1, short: 'Market', title: '10 km Catchment' },
  { id: 2, short: 'Revenue', title: '3 Income Streams' },
  { id: 3, short: 'Costs', title: 'Lean Monthly OpEx' },
  { id: 4, short: 'NEEDS Loan', title: 'Subsidy & EMI Impact' },
  { id: 5, short: 'Safety', title: 'Profit & DSCR' },
  { id: 6, short: 'Summary', title: 'Interview Closer' },
]

// Indian Rupee formatter (en-IN comma grouping, rounded whole rupees)
export function formatINR(value, { showSign = false } = {}) {
  const rounded = Math.round(Number.isFinite(value) ? value : 0)
  const absFormatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.abs(rounded))
  if (rounded < 0) return `-₹${absFormatted}`
  if (showSign && rounded > 0) return `+₹${absFormatted}`
  return `₹${absFormatted}`
}

// Compact Lakh format for executive KPI cards (e.g. ₹1.55L, ₹20.56L)
export function formatLakh(value, decimals = 2) {
  const lakhs = (Number.isFinite(value) ? value : 0) / 100000
  return `₹${lakhs.toFixed(decimals)}L`
}

// Standard Indian comma number without currency symbol
export function formatNumber(value) {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.round(Number.isFinite(value) ? value : 0))
}

// Exact Loan EMI formula: PMT = P * r * (1+r)^n / ((1+r)^n - 1)
export function calculatePMT(principal, annualRate, months) {
  if (months <= 0) return 0
  if (annualRate <= 0) return principal / months
  const r = annualRate / 12
  const factor = Math.pow(1 + r, months)
  return (principal * r * factor) / (factor - 1)
}

export function calculateEBBill(units, loadKw = EB_TARIFF.sanctionedLoadKw) {
  const fixedCharge = loadKw * EB_TARIFF.fixedChargePerKw
  const energyCharge = units * EB_TARIFF.energyRatePerUnit
  const tax = energyCharge * EB_TARIFF.electricityTaxRate
  return fixedCharge + energyCharge + tax
}

export function computeScenarioSnapshot(params, membersOverride = null) {
  const members = membersOverride !== null ? membersOverride : params.members
  const membershipRevenue = members * params.monthlyFee
  const ptRevenue = params.ptClients * params.ptFee
  const supplementProfit = params.wheyTubs * params.wheyNetProfitPerTub
  const totalRevenue = membershipRevenue + ptRevenue + supplementProfit

  const baseStaff =
    FIXED_STAFF_COSTS.fullTimeTrainer +
    FIXED_STAFF_COSTS.partTimeTrainerCount * FIXED_STAFF_COSTS.partTimeTrainerEach +
    FIXED_STAFF_COSTS.cleaner
  const paidPayroll = baseStaff + params.ownerSalary + params.receptionistSalary

  const ebBillExact = calculateEBBill(params.ebUnits)
  const ebBill = Math.round(ebBillExact)
  const ebMin = Math.round(ebBill * 0.75)
  const ebMax = Math.round(ebBill * 1.25)

  const facilityCost = ebBill + params.landRent + params.maintenance
  const totalOpEx = paidPayroll + facilityCost
  const operatingSurplus = totalRevenue - totalOpEx

  return {
    members,
    membershipRevenue,
    ptRevenue,
    supplementProfit,
    totalRevenue,
    annualRevenue: totalRevenue * 12,
    nonMembershipIncome: ptRevenue + supplementProfit,
    baseStaff,
    paidPayroll,
    ebBill,
    ebMin,
    ebMax,
    facilityCost,
    totalOpEx,
    operatingSurplus,
  }
}

export function computeLoanMatrix(params) {
  const baseEmi = calculatePMT(
    LOAN_CONSTANTS.termLoanPrincipal,
    LOAN_CONSTANTS.baseInterestRate,
    LOAN_CONSTANTS.tenureMonths
  )

  const activeSnap = computeScenarioSnapshot(params)
  const floorSnap = computeScenarioSnapshot(params, 60)
  const targetSnap = computeScenarioSnapshot(params, 100)

  const definitions = [
    {
      id: 'none',
      applySubsidy: false,
      applySubvention: false,
      shortLabel: 'Before Both',
      label: 'Before Subsidy & Before 3% Subvention',
      subLabel: '11% on ₹20.56L — Year-1 Bank Stress Case',
      principal: LOAN_CONSTANTS.termLoanPrincipal,
      rate: LOAN_CONSTANTS.baseInterestRate,
    },
    {
      id: 'subvention_only',
      applySubsidy: false,
      applySubvention: true,
      shortLabel: '3% Subv. Only',
      label: 'Before Subsidy, After 3% Subvention',
      subLabel: '8% on ₹20.56L',
      principal: LOAN_CONSTANTS.termLoanPrincipal,
      rate: LOAN_CONSTANTS.subventedInterestRate,
    },
    {
      id: 'subsidy_only',
      applySubsidy: true,
      applySubvention: false,
      shortLabel: '25% Subs. Only',
      label: 'After 25% Subsidy, Before 3% Subvention',
      subLabel: '11% on ₹15.17L',
      principal: LOAN_CONSTANTS.postSubsidyPrincipal,
      rate: LOAN_CONSTANTS.baseInterestRate,
    },
    {
      id: 'both',
      applySubsidy: true,
      applySubvention: true,
      shortLabel: 'After Both',
      label: 'After BOTH NEEDS Benefits',
      subLabel: '8% on ₹15.17L — Full Scheme Benefit',
      principal: LOAN_CONSTANTS.postSubsidyPrincipal,
      rate: LOAN_CONSTANTS.subventedInterestRate,
    },
  ]

  return definitions.map((def) => {
    const emi = calculatePMT(def.principal, def.rate, LOAN_CONSTANTS.tenureMonths)
    const monthlySavings = baseEmi - emi
    const total7YrSavings = monthlySavings * LOAN_CONSTANTS.tenureMonths
    const totalInterest = emi * LOAN_CONSTANTS.tenureMonths - def.principal

    const totalCostActive = activeSnap.totalOpEx + emi
    const netActive = activeSnap.totalRevenue - totalCostActive
    const dscrActive = emi > 0 ? activeSnap.operatingSurplus / emi : 0

    const totalCostFloor = floorSnap.totalOpEx + emi
    const netFloor = floorSnap.totalRevenue - totalCostFloor
    const dscrFloor = emi > 0 ? floorSnap.operatingSurplus / emi : 0

    const totalCostTarget = targetSnap.totalOpEx + emi
    const netTarget = targetSnap.totalRevenue - totalCostTarget
    const dscrTarget = emi > 0 ? targetSnap.operatingSurplus / emi : 0

    const fee = Math.max(1, params.monthlyFee)
    const breakEvenWithPT = Math.max(
      0,
      Math.ceil((totalCostActive - activeSnap.nonMembershipIncome) / fee)
    )
    const breakEvenZeroPT = Math.max(0, Math.ceil(totalCostActive / fee))

    return {
      ...def,
      emi,
      monthlySavings,
      total7YrSavings,
      totalInterest,
      totalCostActive,
      netActive,
      annualNetActive: netActive * 12,
      dscrActive,
      totalCostFloor,
      netFloor,
      dscrFloor,
      totalCostTarget,
      netTarget,
      dscrTarget,
      breakEvenWithPT,
      breakEvenZeroPT,
    }
  })
}

export function isDefaultParams(params) {
  return (
    params.monthlyFee === DEFAULT_PARAMS.monthlyFee &&
    params.ptClients === DEFAULT_PARAMS.ptClients &&
    params.ptFee === DEFAULT_PARAMS.ptFee &&
    params.wheyTubs === DEFAULT_PARAMS.wheyTubs &&
    params.wheyNetProfitPerTub === DEFAULT_PARAMS.wheyNetProfitPerTub &&
    params.ebUnits === DEFAULT_PARAMS.ebUnits &&
    params.landRent === DEFAULT_PARAMS.landRent &&
    params.maintenance === DEFAULT_PARAMS.maintenance &&
    params.ownerSalary === DEFAULT_PARAMS.ownerSalary &&
    params.receptionistSalary === DEFAULT_PARAMS.receptionistSalary &&
    (params.members === 60 || params.members === 100)
  )
}

// Exact Auditor CMA / Project Report figures (FY 2026-27 to FY 2032-33, in ₹ Lakhs)
// Source: K. Kaviyarasu CMA PDF (Pages 6, 7, 8, 10, 13)
export const CMA_CONSTANTS = {
  projectCost: 2166000, // ₹18.16L Plant & Machinery + ₹3.50L Building Interiors
  plantAndMachinery: 1816000,
  buildingInteriors: 350000,
  ownerContribution: 108000,
  termLoanPrincipal: 2058000,
  rate: 0.11,
  tenureMonths: 84,
  moratoriumMonths: 12,
  firstFullYearMonthlyOpEx: {
    wagesAndSalaries: 60000, // ₹7.20L / 12
    repairsAndSpares: Math.round(118000 / 12), // ₹1.18L / 12 = ₹9,833
    powerOrRent: 3000, // ₹0.36L / 12 (labeled Rent on p.7, Power on p.13)
    otherSupplementary: Math.round(116000 / 12), // ₹1.16L / 12 = ₹9,667
    adminAndSelling: Math.round(54000 / 12), // ₹0.54L / 12 = ₹4,500
    totalCashOpEx: 87000, // ₹10.44L / 12
  },
  firstFullYearSalaryMonthly: Math.round(641000 / 12), // ₹6.41L / 12 = ₹53,417
}

export const CMA_PROJECTION_YEARS = [
  {
    year: 2027,
    label: 'FY 2026–27*',
    note: 'Partial yr (4 mo EMI)',
    cmaRevenueL: 9.12,
    otherSalaryL: 6.10,
    cashOpExL: 4.22,
    depreciationL: 0.00,
    taxL: 0.00,
    principalL: 0.66,
    interestL: 0.75,
    debtServiceL: 1.41,
    auditorDscr: 7.80,
    partialFactor: 5 / 12, // ~5 mo revenue vs full year in CMA (9.12 / 20.27 ≈ 0.45)
  },
  {
    year: 2028,
    label: 'FY 2027–28',
    note: '1st Full Year',
    cmaRevenueL: 20.27,
    otherSalaryL: 6.41,
    cashOpExL: 10.44,
    depreciationL: 1.43,
    taxL: 0.00,
    principalL: 2.14,
    interestL: 2.08,
    debtServiceL: 4.23,
    auditorDscr: 3.84,
    growthFrom2028: 1.0,
  },
  {
    year: 2029,
    label: 'FY 2028–29',
    cmaRevenueL: 21.68,
    otherSalaryL: 6.73,
    cashOpExL: 11.17,
    depreciationL: 1.33,
    taxL: 0.30,
    principalL: 2.39,
    interestL: 1.84,
    debtServiceL: 4.23,
    auditorDscr: 4.01,
    growthFrom2028: 1.07,
  },
  {
    year: 2030,
    label: 'FY 2029–30',
    cmaRevenueL: 23.20,
    otherSalaryL: 7.07,
    cashOpExL: 11.96,
    depreciationL: 1.24,
    taxL: 0.40,
    principalL: 2.67,
    interestL: 1.56,
    debtServiceL: 4.23,
    auditorDscr: 4.24,
    growthFrom2028: Math.pow(1.07, 2),
  },
  {
    year: 2031,
    label: 'FY 2030–31',
    cmaRevenueL: 24.83,
    otherSalaryL: 7.42,
    cashOpExL: 12.80,
    depreciationL: 1.16,
    taxL: 0.70,
    principalL: 2.98,
    interestL: 1.25,
    debtServiceL: 4.23,
    auditorDscr: 4.43,
    growthFrom2028: Math.pow(1.07, 3),
  },
  {
    year: 2032,
    label: 'FY 2031–32',
    cmaRevenueL: 26.56,
    otherSalaryL: 7.79,
    cashOpExL: 13.70,
    depreciationL: 1.08,
    taxL: 1.00,
    principalL: 3.32,
    interestL: 0.91,
    debtServiceL: 4.23,
    auditorDscr: 4.65,
    growthFrom2028: Math.pow(1.07, 4),
  },
  {
    year: 2033,
    label: 'FY 2032–33',
    cmaRevenueL: 28.42,
    otherSalaryL: 8.18,
    cashOpExL: 14.67,
    depreciationL: 1.00,
    taxL: 1.30,
    principalL: 3.71,
    interestL: 0.52,
    debtServiceL: 4.23,
    auditorDscr: 4.88,
    growthFrom2028: Math.pow(1.07, 5),
  },
]

export function computeCmaComparison(annualAppRevenue, { includeSalary = false } = {}) {
  const baseAnnualL = annualAppRevenue / 100000
  const emi2058 = calculatePMT(
    CMA_CONSTANTS.termLoanPrincipal,
    CMA_CONSTANTS.rate,
    CMA_CONSTANTS.tenureMonths
  )

  const rows = CMA_PROJECTION_YEARS.map((yr) => {
    // Use CMA's exact partial-year ratio (9.12/20.27 ≈ 45%) in FY 2027, then 7% annual growth from FY 2028
    const appRevL =
      yr.year === 2027 ? baseAnnualL * (9.12 / 20.27) : baseAnnualL * yr.growthFrom2028
    const salaryL = includeSalary ? yr.otherSalaryL : 0
    const totalIncomeL = appRevL + salaryL
    const pbitdaL = totalIncomeL - yr.cashOpExL
    const pbtL = pbitdaL - yr.depreciationL - yr.interestL
    // Keep CMA's tax provision if profitable above similar scale, else 0 when pre-tax <= 0
    const taxL = pbtL > 0 ? yr.taxL : 0
    const patL = pbtL - taxL
    const cashAccrualL = patL + yr.depreciationL + yr.interestL // = pbitdaL - taxL
    const dscr = yr.debtServiceL > 0 ? cashAccrualL / yr.debtServiceL : 0

    return {
      ...yr,
      appRevL,
      salaryL,
      totalIncomeL,
      pbitdaL,
      pbtL,
      taxL,
      patL,
      cashAccrualL,
      dscr,
      netAfterEmiL: pbitdaL - yr.debtServiceL - taxL,
    }
  })

  return { emi2058, rows, firstFullYear: rows[1] }
}
