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
import { formatINR } from '../../data/businessModel'

function FlowTip({ active, payload, label }) {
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

export default function Step5Safety({
  params,
  snapshot,
  activeLoanRow,
  loanMatrix,
  isPrintView = false,
}) {
  const beforeBoth = loanMatrix.find((r) => r.id === 'none')
  const afterBoth = loanMatrix.find((r) => r.id === 'both')
  const isSafe = activeLoanRow.dscrActive >= 1.5

  const chartData = [
    { name: 'Revenue', Revenue: Math.round(snapshot.totalRevenue) },
    {
      name: 'Outflow + Profit',
      OpEx: Math.round(snapshot.totalOpEx),
      EMI: Math.round(activeLoanRow.emi),
      'Net Profit': Math.max(0, Math.round(activeLoanRow.netActive)),
    },
  ]

  const scaleMax = Math.max(100, params.members + 10, activeLoanRow.breakEvenZeroPT + 10)
  const pct = (n) => `${Math.min(100, Math.max(5, (n / scaleMax) * 100))}%`

  return (
    <section className="step-enter space-y-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 print-card">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          Step 5 &middot; Profit, Break-Even &amp; Bank Safety
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f213d] mt-1 tracking-tight tabular-nums">
          Net Profit: {formatINR(activeLoanRow.netActive)}/mo &middot;{' '}
          <span className={isSafe ? 'text-emerald-700' : 'text-amber-700'}>
            {activeLoanRow.dscrActive.toFixed(2)}x DSCR
          </span>
        </h2>

        {/* Clean Cash Equation (2×2 + Full-width Net on phones, 1-line on desktop) */}
        <div className="mt-4 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5 text-xs sm:text-base font-bold tabular-nums">
          <div className="col-span-2 sm:col-span-1 px-3 py-2 sm:py-1.5 rounded-lg bg-[#0f213d] text-white text-center sm:text-left">
            {formatINR(snapshot.totalRevenue)} <span className="font-normal opacity-80">Rev</span>
          </div>
          <span className="hidden sm:inline text-slate-400">&minus;</span>
          <div className="px-3 py-2 sm:py-1.5 rounded-lg bg-slate-100 text-slate-800 text-center sm:text-left">
            &minus; {formatINR(snapshot.totalOpEx)} <span className="font-normal text-slate-500">OpEx</span>
          </div>
          <span className="hidden sm:inline text-slate-400">&minus;</span>
          <div className="px-3 py-2 sm:py-1.5 rounded-lg bg-rose-50 text-rose-800 border border-rose-200 text-center sm:text-left">
            &minus; {formatINR(activeLoanRow.emi)} <span className="font-normal opacity-80">EMI</span>
          </div>
          <span className="hidden sm:inline text-slate-400">=</span>
          <div
            className={`col-span-2 sm:col-span-1 px-3.5 py-2 sm:py-1.5 rounded-lg border-2 text-center sm:text-left text-sm sm:text-base ${
              activeLoanRow.netActive >= 0
                ? 'bg-emerald-50 text-emerald-900 border-emerald-600'
                : 'bg-rose-100 text-rose-900 border-rose-600'
            }`}
          >
            = {formatINR(activeLoanRow.netActive)} / mo
          </div>
        </div>
      </div>

      {/* 3 Clean Big KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 tabular-nums">
        <div
          className={`rounded-2xl border-2 p-5 print-card ${
            isSafe ? 'bg-emerald-50 border-emerald-600' : 'bg-amber-50 border-amber-500'
          }`}
        >
          <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
            DSCR (Loan Safety)
          </div>
          <div className="font-display text-4xl font-extrabold text-[#0f213d] mt-1">
            {activeLoanRow.dscrActive.toFixed(2)}x
          </div>
          <div className="text-xs font-semibold text-emerald-800 mt-1">
            Bank benchmark &ge; 1.50x
          </div>
          <div className="text-xs text-slate-600 mt-2 pt-2 border-t border-slate-200/70">
            Worst-case pre-subsidy: <strong>{beforeBoth.dscrFloor.toFixed(2)}x</strong>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 print-card">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Break-Even (With PT)
          </div>
          <div className="font-display text-4xl font-extrabold text-[#0f213d] mt-1">
            {activeLoanRow.breakEvenWithPT}{' '}
            <span className="text-sm font-semibold text-slate-500">members</span>
          </div>
          <div className="mt-3 h-2.5 rounded-full bg-slate-200 relative overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-emerald-600 rounded-full"
              style={{ width: pct(activeLoanRow.breakEvenWithPT) }}
            />
            <div className="absolute inset-y-0 w-0.5 bg-amber-600" style={{ left: pct(60) }} />
          </div>
          <div className="text-xs text-slate-500 mt-2">
            Pre-subsidy: <strong>{beforeBoth.breakEvenWithPT}</strong> &rarr; Both on:{' '}
            <strong>{afterBoth.breakEvenWithPT}</strong> (Floor: 60)
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 print-card">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Zero-PT Stress Test
          </div>
          <div className="font-display text-4xl font-extrabold text-[#0f213d] mt-1">
            {activeLoanRow.breakEvenZeroPT}{' '}
            <span className="text-sm font-semibold text-slate-500">members</span>
          </div>
          <div className="mt-3 h-2.5 rounded-full bg-slate-200 relative overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-amber-500 rounded-full"
              style={{ width: pct(activeLoanRow.breakEvenZeroPT) }}
            />
            <div className="absolute inset-y-0 w-0.5 bg-amber-800" style={{ left: pct(60) }} />
          </div>
          <div className="text-xs text-slate-500 mt-2">
            If PT &amp; Supp = ₹0: <strong>{beforeBoth.breakEvenZeroPT}</strong> &rarr;{' '}
            <strong>{afterBoth.breakEvenZeroPT}</strong>
          </div>
        </div>
      </div>

      {/* Simple Stacked Visual */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 print-card">
        <div className={`w-full ${isPrintView ? 'h-[190px]' : 'h-[230px] min-h-[220px]'}`}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#1e293b', fontWeight: 600 }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
              <Tooltip content={<FlowTip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Revenue" fill="#0f213d" radius={[5, 5, 0, 0]} maxBarSize={76} />
              <Bar dataKey="OpEx" stackId="a" fill="#64748b" maxBarSize={76} />
              <Bar dataKey="EMI" stackId="a" fill="#dc2626" maxBarSize={76} />
              <Bar dataKey="Net Profit" stackId="a" fill="#059669" radius={[5, 5, 0, 0]} maxBarSize={76} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  )
}
