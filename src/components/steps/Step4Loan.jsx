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
import { formatINR, formatLakh } from '../../data/businessModel'

function LoanTip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className="bg-[#0f213d] text-white px-3 py-2 rounded-lg text-xs shadow-lg tabular-nums">
      <div className="font-bold mb-1">{label}</div>
      {payload.map((p) => (
        <div key={p.name} className="flex justify-between gap-3">
          <span className="text-slate-300">{p.name}:</span>
          <strong>{formatINR(p.value)}</strong>
        </div>
      ))}
    </div>
  )
}

function BenefitToggle({ checked, onChange, title, badge }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`w-full rounded-xl px-4 py-3 border-2 flex items-center justify-between gap-3 text-left transition cursor-pointer ${
        checked ? 'bg-emerald-50 border-emerald-600' : 'bg-slate-50 border-slate-200'
      }`}
    >
      <div>
        <div className="text-sm font-bold text-[#0f213d]">{title}</div>
        <div className="text-xs font-semibold text-emerald-700">{badge}</div>
      </div>
      <span
        className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? 'bg-emerald-600' : 'bg-slate-300'
        }`}
      >
        <span
          className={`inline-block h-5 w-5 mt-0.5 ml-0.5 rounded-full bg-white shadow-sm transform transition ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </span>
    </button>
  )
}

export default function Step4Loan({
  loanMatrix,
  activeLoanRow,
  applySubsidy,
  applySubvention,
  onToggleSubsidy,
  onToggleSubvention,
  isPrintView = false,
}) {
  const afterBoth = loanMatrix.find((r) => r.id === 'both')

  const chartData = loanMatrix.map((row) => ({
    name: row.shortLabel,
    EMI: Math.round(row.emi),
    '0.6% Net': Math.round(row.netFloor),
    '1.0% Net': Math.round(row.netTarget),
  }))

  return (
    <section className="step-enter space-y-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 print-card">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          Step 4 &middot; NEEDS Loan Impact (7 Years / 84 Months)
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f213d] mt-1 tracking-tight tabular-nums">
          NEEDS Cuts EMI by {formatINR(afterBoth.monthlySavings)}/mo &amp; Saves{' '}
          {formatLakh(afterBoth.total7YrSavings)}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-2 tabular-nums">
          Project Cost <strong>₹21.56L</strong> &middot; Owner <strong>₹1.00L</strong> &middot; Loan{' '}
          <strong>₹20.56L</strong> &middot; Base Rate <strong>11% p.a.</strong>
        </p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <BenefitToggle
            checked={applySubsidy}
            onChange={onToggleSubsidy}
            title="25% Capital Subsidy"
            badge="-₹5,39,000 → Principal ₹15.17L"
          />
          <BenefitToggle
            checked={applySubvention}
            onChange={onToggleSubvention}
            title="3% Interest Subvention"
            badge="11% → 8% p.a."
          />
        </div>
      </div>

      {/* Simple 4-Row Table */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 print-card overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
          <thead>
            <tr className="border-b-2 border-[#0f213d] text-[#0f213d]">
              <th className="py-2 pr-3 font-bold">Scenario</th>
              <th className="py-2 px-2 font-bold text-right">EMI / Mo</th>
              <th className="py-2 px-2 font-bold text-right">0.6% Net (DSCR)</th>
              <th className="py-2 pl-2 font-bold text-right">1.0% Net (DSCR)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loanMatrix.map((row) => {
              const isActive = row.id === activeLoanRow.id
              return (
                <tr
                  key={row.id}
                  className={isActive ? 'bg-emerald-50 font-bold' : ''}
                >
                  <td className="py-2.5 pr-3">
                    <div className="text-slate-900">
                      {row.shortLabel}
                      {isActive && (
                        <span className="ml-2 text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-600 text-white">
                          Active
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] font-normal text-slate-500">
                      {(row.rate * 100).toFixed(0)}% on {formatLakh(row.principal)}
                      {row.monthlySavings > 0 && (
                        <span className="text-emerald-700 font-semibold">
                          {' '}· Saves {formatINR(row.monthlySavings)}/mo
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-2.5 px-2 text-right font-extrabold text-[#0f213d] whitespace-nowrap">
                    {formatINR(row.emi)}
                  </td>
                  <td className="py-2.5 px-2 text-right whitespace-nowrap">
                    <div className="sm:inline font-bold text-amber-800">{formatINR(row.netFloor)}</div>{' '}
                    <div className="sm:inline text-[11px] sm:text-xs font-bold text-emerald-700">({row.dscrFloor.toFixed(2)}x)</div>
                  </td>
                  <td className="py-2.5 pl-2 text-right whitespace-nowrap">
                    <div className="sm:inline font-bold text-emerald-800">{formatINR(row.netTarget)}</div>{' '}
                    <div className="sm:inline text-[11px] sm:text-xs font-bold text-emerald-700">({row.dscrTarget.toFixed(2)}x)</div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Crisp Grouped Bar Chart */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 print-card">
        <div className={`w-full ${isPrintView ? 'h-[210px]' : 'h-[250px] min-h-[240px]'}`}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#1e293b', fontWeight: 600 }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
              <Tooltip content={<LoanTip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="EMI" fill="#dc2626" radius={[5, 5, 0, 0]} maxBarSize={36} />
              <Bar dataKey="0.6% Net" fill="#d97706" radius={[5, 5, 0, 0]} maxBarSize={36} />
              <Bar dataKey="1.0% Net" fill="#059669" radius={[5, 5, 0, 0]} maxBarSize={36} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  )
}
