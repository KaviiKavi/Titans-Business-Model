import { useState, useMemo } from 'react'
import { Scale, AlertTriangle, Printer, CheckCircle2 } from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts'
import {
  CMA_CONSTANTS,
  computeCmaComparison,
  formatINR,
  formatLakh,
} from '../data/businessModel'

function CompareTip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className="bg-[#0f213d] text-white px-3 py-2 rounded-lg text-xs shadow-lg tabular-nums">
      <div className="font-bold mb-1">{label}</div>
      {payload.map((p) => (
        <div key={p.name} className="flex justify-between gap-3">
          <span className="text-slate-300">{p.name}:</span>
          <strong>{formatINR(p.value)}/mo</strong>
        </div>
      ))}
    </div>
  )
}

export default function CmaCompareView({
  params,
  snapshot,
  loanMatrix,
  onSelectPreset,
}) {
  const [includeSalary, setIncludeSalary] = useState(false)

  // Always compare pre-subsidy (11%, 84 mo) apples-to-apples with the CMA
  const appPreSubsidy = loanMatrix.find((r) => r.id === 'none')
  const appAfterBoth = loanMatrix.find((r) => r.id === 'both')

  const cmaGymOnly = useMemo(
    () => computeCmaComparison(snapshot.annualRevenue, { includeSalary: false }),
    [snapshot.annualRevenue]
  )
  const cmaActive = useMemo(
    () => computeCmaComparison(snapshot.annualRevenue, { includeSalary }),
    [snapshot.annualRevenue, includeSalary]
  )

  const fy28 = cmaActive.firstFullYear
  const fy28MonthlyIncome = Math.round((fy28.totalIncomeL * 100000) / 12)
  const fy28MonthlyOpEx = CMA_CONSTANTS.firstFullYearMonthlyOpEx.totalCashOpEx
  const fy28MonthlyEmi = Math.round(cmaActive.emi2058)
  const fy28MonthlyNet = fy28MonthlyIncome - fy28MonthlyOpEx - fy28MonthlyEmi

  const chartData = [
    {
      name: 'Our App',
      Revenue: Math.round(snapshot.totalRevenue),
      OpEx: Math.round(snapshot.totalOpEx),
      EMI: Math.round(appPreSubsidy.emi),
      'Net Profit': Math.round(appPreSubsidy.netActive),
    },
    {
      name: 'CMA (Gym)',
      Revenue: Math.round(snapshot.totalRevenue),
      OpEx: fy28MonthlyOpEx,
      EMI: fy28MonthlyEmi,
      'Net Profit': Math.round(snapshot.totalRevenue - fy28MonthlyOpEx - fy28MonthlyEmi),
    },
    {
      name: 'CMA (+Sal)',
      Revenue: Math.round(snapshot.totalRevenue + CMA_CONSTANTS.firstFullYearSalaryMonthly),
      OpEx: fy28MonthlyOpEx,
      EMI: fy28MonthlyEmi,
      'Net Profit': Math.round(
        snapshot.totalRevenue +
          CMA_CONSTANTS.firstFullYearSalaryMonthly -
          fy28MonthlyOpEx -
          fy28MonthlyEmi
      ),
    },
  ]

  const isMatch115 = params.members === 115 && params.wheyTubs === 10

  return (
    <section className="step-enter space-y-4">
      {/* Top Header Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 print-card">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700">
              <Scale className="w-3.5 h-3.5" />
              Side-by-Side Comparison &middot; Same Revenue Strategy
            </p>
            <h2 className="font-display text-xl sm:text-3xl font-extrabold text-[#0f213d] mt-1 tracking-tight">
              Our Lean Model vs Exact Auditor CMA
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 tabular-nums">
              Active revenue: <strong>{params.members} mem</strong> &times; {formatINR(params.monthlyFee)} +{' '}
              <strong>{params.ptClients} PT</strong> &times; {formatINR(params.ptFee)} +{' '}
              <strong>{params.wheyTubs} whey</strong> &times; {formatINR(params.wheyNetProfitPerTub)} ={' '}
              <strong className="text-[#0f213d]">{formatINR(snapshot.totalRevenue)}/mo</strong> (
              {formatLakh(snapshot.annualRevenue)}/yr)
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0f213d] hover:bg-[#163056] text-white text-xs font-bold cursor-pointer shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Comparison</span>
          </button>
        </div>

        {/* Quick Controls Row */}
        <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Quick member match buttons */}
          <div className="no-print flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-bold uppercase text-slate-400 mr-1">Test:</span>
            <button
              type="button"
              onClick={() => onSelectPreset(60)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                params.members === 60
                  ? 'bg-amber-50 border-amber-500 text-amber-900'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              60 Mem
            </button>
            <button
              type="button"
              onClick={() => onSelectPreset(100)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                params.members === 100
                  ? 'bg-emerald-50 border-emerald-600 text-emerald-900'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              100 Mem
            </button>
            <button
              type="button"
              onClick={() => onSelectPreset(115)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                isMatch115 || params.members === 115
                  ? 'bg-[#0f213d] border-[#0f213d] text-white'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              115 Mem (~CMA ₹20.2L)
            </button>
          </div>

          {/* Salary Toggle */}
          <button
            type="button"
            role="switch"
            aria-checked={includeSalary}
            onClick={() => setIncludeSalary((s) => !s)}
            className={`inline-flex items-center justify-between sm:justify-start gap-2.5 px-3 py-2 rounded-xl border-2 text-xs font-bold transition cursor-pointer ${
              includeSalary
                ? 'bg-amber-50 border-amber-500 text-amber-950'
                : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            <span>Include CMA Salary (₹6.41L/yr)</span>
            <span
              className={`relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors ${
                includeSalary ? 'bg-amber-500' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 mt-0.5 ml-0.5 rounded-full bg-white shadow-sm transform transition ${
                  includeSalary ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Side-by-Side Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 tabular-nums">
        {/* LEFT: Our Lean Model */}
        <div className="bg-white border-2 border-emerald-600/40 rounded-2xl p-5 print-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                  Option A &middot; Lean Owner-Led
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#0f213d]">
                  Our App Model (Gym Only)
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-extrabold">
                {appPreSubsidy.dscrActive.toFixed(2)}x DSCR
              </span>
            </div>

            <div className="mt-3 divide-y divide-slate-100 text-sm">
              <div className="py-2 flex justify-between">
                <span className="text-slate-600">Loan (11%, 84 mo, Pre-Subsidy)</span>
                <strong className="text-[#0f213d]">₹20.56L</strong>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-600">Monthly Revenue</span>
                <strong className="text-[#0f213d]">{formatINR(snapshot.totalRevenue)}</strong>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-600">Paid Staff Payroll</span>
                <strong>{formatINR(snapshot.paidPayroll)}</strong>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-600">EB + Rent + Maintenance</span>
                <strong>{formatINR(snapshot.facilityCost)}</strong>
              </div>
              <div className="py-2 flex justify-between bg-slate-50 px-2 rounded">
                <span className="font-bold text-slate-700">Total Cash OpEx / Mo</span>
                <strong className="text-[#0f213d]">{formatINR(snapshot.totalOpEx)}</strong>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-600">Loan EMI (Pre-Subsidy)</span>
                <strong className="text-rose-700">{formatINR(appPreSubsidy.emi)}</strong>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t-2 border-emerald-200 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-bold uppercase text-emerald-700">Net Profit / Mo</div>
              <div className="font-display text-2xl font-extrabold text-emerald-800">
                {formatINR(appPreSubsidy.netActive)}
              </div>
            </div>
            <div className="text-right">
              <div className="text-[11px] font-semibold text-slate-500">After Both NEEDS</div>
              <div className="text-sm font-extrabold text-emerald-700">
                {formatINR(appAfterBoth.netActive)}/mo ({appAfterBoth.dscrActive.toFixed(2)}x)
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Exact Auditor CMA (FY 2027-28 Full Year) */}
        <div className="bg-white border-2 border-amber-500/50 rounded-2xl p-5 print-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                  Option B &middot; CMA Cost Structure (FY 2027–28)
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#0f213d]">
                  Exact CMA {includeSalary ? '(+ Salary)' : '(Gym Only)'}
                </h3>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                  fy28.dscr >= 1.5
                    ? 'bg-emerald-100 text-emerald-900'
                    : fy28.dscr >= 1.0
                      ? 'bg-amber-100 text-amber-900'
                      : 'bg-rose-100 text-rose-900'
                }`}
              >
                {fy28.dscr.toFixed(2)}x DSCR
              </span>
            </div>

            <div className="mt-3 divide-y divide-slate-100 text-sm">
              <div className="py-2 flex justify-between">
                <span className="text-slate-600">Loan (11%, 84 mo, No Subsidy)</span>
                <strong className="text-[#0f213d]">₹20.58L</strong>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-600">
                  Monthly Income {includeSalary ? '(incl. Salary)' : '(Gym Only)'}
                </span>
                <strong className="text-[#0f213d]">{formatINR(fy28MonthlyIncome)}</strong>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-600">Wages &amp; Salaries (₹7.20L/yr)</span>
                <strong>{formatINR(CMA_CONSTANTS.firstFullYearMonthlyOpEx.wagesAndSalaries)}</strong>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-600">Repairs + Power/Rent + Other + Admin</span>
                <strong>{formatINR(fy28MonthlyOpEx - 60000)}</strong>
              </div>
              <div className="py-2 flex justify-between bg-amber-50/70 px-2 rounded">
                <span className="font-bold text-slate-700">Total Cash OpEx / Mo (₹10.44L/yr)</span>
                <strong className="text-[#0f213d]">{formatINR(fy28MonthlyOpEx)}</strong>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-600">Loan EMI (₹4.23L/yr)</span>
                <strong className="text-rose-700">{formatINR(fy28MonthlyEmi)}</strong>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t-2 border-amber-200 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-bold uppercase text-amber-700">Net Cash / Mo</div>
              <div
                className={`font-display text-2xl font-extrabold ${
                  fy28MonthlyNet >= 0 ? 'text-[#0f213d]' : 'text-rose-700'
                }`}
              >
                {formatINR(fy28MonthlyNet)}
              </div>
            </div>
            <div className="text-right">
              <div className="text-[11px] font-semibold text-slate-500">Auditor PDF Reported</div>
              <div className="text-sm font-extrabold text-amber-800">
                3.84x DSCR *(₹20.27L + ₹6.41L)*
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grouped Bar Comparison Chart */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 print-card">
        <h3 className="font-display text-sm sm:text-base font-bold text-[#0f213d] mb-3">
          Monthly Cash Comparison ({params.members} Members, Pre-Subsidy 11%)
        </h3>
        <div className="w-full h-[250px] min-h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis
                dataKey="name"
                interval={0}
                tick={{ fontSize: 11, fill: '#1e293b', fontWeight: 600 }}
              />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
              <Tooltip content={<CompareTip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Revenue" fill="#0f213d" radius={[5, 5, 0, 0]} maxBarSize={36} />
              <Bar dataKey="OpEx" fill="#d97706" radius={[5, 5, 0, 0]} maxBarSize={36} />
              <Bar dataKey="EMI" fill="#dc2626" radius={[5, 5, 0, 0]} maxBarSize={36} />
              <Bar dataKey="Net Profit" fill="#059669" radius={[5, 5, 0, 0]} maxBarSize={36} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 7-Year CMA Projection Table Using App Revenue Strategy */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 print-card">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="font-display text-sm sm:text-base font-bold text-[#0f213d]">
              7-Year CMA Table Using Your App Revenue (+7%/yr from FY 2028)
            </h3>
            <p className="text-xs text-slate-500">
              All values in ₹ Lakhs &middot; CMA Cash OpEx &amp; Debt Service schedule applied directly
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {includeSalary ? 'Salary Included' : 'Gym Only (No Salary)'}
          </span>
        </div>

        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full text-left border-collapse text-xs sm:text-[13px] tabular-nums">
            <thead>
              <tr className="bg-[#0f213d] text-white">
                <th className="py-2.5 px-2.5 rounded-tl-lg font-semibold">Year</th>
                <th className="py-2.5 px-2 font-semibold text-right">App Rev</th>
                {includeSalary && <th className="py-2.5 px-2 font-semibold text-right">Salary</th>}
                <th className="py-2.5 px-2 font-semibold text-right">Cash OpEx</th>
                <th className="py-2.5 px-2 font-semibold text-right">Cash Accrual</th>
                <th className="py-2.5 px-2 font-semibold text-right">Debt Svc</th>
                <th className="py-2.5 px-2 font-semibold text-right">Your DSCR</th>
                <th className="py-2.5 px-2.5 rounded-tr-lg font-semibold text-right">PDF DSCR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {cmaActive.rows.map((r) => (
                <tr key={r.year} className={r.year === 2028 ? 'bg-amber-50/60 font-semibold' : ''}>
                  <td className="py-2 px-2.5 whitespace-nowrap">
                    <div className="font-bold text-slate-900">{r.label}</div>
                    <div className="text-[10px] text-slate-500">{r.note}</div>
                  </td>
                  <td className="py-2 px-2 text-right">{r.appRevL.toFixed(2)}</td>
                  {includeSalary && (
                    <td className="py-2 px-2 text-right text-amber-800">{r.salaryL.toFixed(2)}</td>
                  )}
                  <td className="py-2 px-2 text-right text-slate-600">{r.cashOpExL.toFixed(2)}</td>
                  <td className="py-2 px-2 text-right font-semibold text-[#0f213d]">
                    {r.cashAccrualL.toFixed(2)}
                  </td>
                  <td className="py-2 px-2 text-right text-rose-700">{r.debtServiceL.toFixed(2)}</td>
                  <td
                    className={`py-2 px-2 text-right font-extrabold ${
                      r.dscr >= 1.5
                        ? 'text-emerald-700'
                        : r.dscr >= 1.0
                          ? 'text-amber-700'
                          : 'text-rose-600'
                    }`}
                  >
                    {r.dscr.toFixed(2)}x
                  </td>
                  <td className="py-2 px-2.5 text-right text-slate-500">
                    {r.auditorDscr.toFixed(2)}x
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-slate-500 mt-2">
          *FY 2026–27 is partial (CMA assumes 4 mo EMI &amp; ~45% annual gym revenue). Toggle &ldquo;Include CMA Salary&rdquo; to compare standalone gym-only DSCR ({cmaGymOnly.firstFullYear.dscr.toFixed(2)}x in FY 2027–28) against reported PDF DSCR (3.84x).
        </p>
      </div>

      {/* Auditor PDF Fixes Checklist */}
      <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 sm:p-5 print-card">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-900 mb-2">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          Quick Checklist: Errors Inside Auditor PDF to Fix Before Bank Submission
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-amber-950 list-disc pl-4">
          <li><strong>₹0.36L label swap:</strong> &ldquo;Rent&rdquo; on p.7 vs &ldquo;Power &amp; Fuel&rdquo; on p.13.</li>
          <li><strong>#DIV/0! errors</strong> visible in Form II (p.13) &amp; Form VI (p.20).</li>
          <li><strong>2027 Gross Block</strong> omits ₹3.50L interiors; 2027/2028 totals swapped (p.15–17).</li>
          <li><strong>Loan ends with ₹2.71L balance</strong> &amp; shows <strong>(1.00)</strong> negative loan in 2033.</li>
          <li><strong>DSCR mismatch:</strong> p.4 shows 3.87x vs p.8 shows 3.84x.</li>
          <li><strong>Outside Salary note:</strong> Verify DIC NEEDS full-time promoter rule before keeping.</li>
        </ul>
      </div>
    </section>
  )
}
