import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts'
import { formatINR, formatLakh } from '../../data/businessModel'

const COLORS = ['#0f213d', '#059669', '#d97706']

function DonutTip({ active, payload }) {
  if (!active || !payload || !payload.length) return null
  const d = payload[0].payload
  return (
    <div className="bg-[#0f213d] text-white px-3 py-1.5 rounded-lg text-xs shadow-lg tabular-nums">
      <strong>{d.name}:</strong> {formatINR(d.value)} ({d.pct.toFixed(0)}%)
    </div>
  )
}

export default function Step2Revenue({
  params,
  snapshot,
  floorSnapshot,
  targetSnapshot,
  isPrintView = false,
}) {
  const safeTotal = snapshot.totalRevenue > 0 ? snapshot.totalRevenue : 1
  const pieData = [
    {
      name: 'Memberships',
      short: 'Members',
      value: snapshot.membershipRevenue,
      pct: (snapshot.membershipRevenue / safeTotal) * 100,
    },
    {
      name: 'Personal Training',
      short: 'PT',
      value: snapshot.ptRevenue,
      pct: (snapshot.ptRevenue / safeTotal) * 100,
    },
    {
      name: 'Supplements (Net)',
      short: 'Supp. Net',
      value: snapshot.supplementProfit,
      pct: (snapshot.supplementProfit / safeTotal) * 100,
    },
  ]

  const isFloor = params.members === 60
  const isTarget = params.members === 100

  return (
    <section className="step-enter space-y-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 print-card">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          Step 2 &middot; 3 Simple Income Streams
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f213d] mt-1 tracking-tight tabular-nums">
          {formatINR(snapshot.totalRevenue)} / Month Revenue
        </h2>

        {/* 3 Bold Equation Cards */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 tabular-nums">
          <div className="rounded-xl border-2 border-[#0f213d]/15 bg-slate-50 p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              1. Gym Memberships
            </div>
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#0f213d] mt-2">
              {formatINR(snapshot.membershipRevenue)}
            </div>
            <div className="text-sm text-slate-600 mt-1">
              {snapshot.members} members &times; {formatINR(params.monthlyFee)}
            </div>
          </div>

          <div className="rounded-xl border-2 border-emerald-600/25 bg-emerald-50/50 p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              2. Personal Training
            </div>
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-emerald-800 mt-2">
              {formatINR(snapshot.ptRevenue)}
            </div>
            <div className="text-sm text-emerald-900/80 mt-1">
              {params.ptClients} clients &times; {formatINR(params.ptFee)}
            </div>
          </div>

          <div className="rounded-xl border-2 border-amber-500/30 bg-amber-50/50 p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-800">
              3. Supplements (Net Profit)
            </div>
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-amber-800 mt-2">
              {formatINR(snapshot.supplementProfit)}
            </div>
            <div className="text-sm text-amber-900/80 mt-1">
              {params.wheyTubs} tubs &times; {formatINR(params.wheyNetProfitPerTub)} net
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Floor vs Target + Clean Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 print-card flex flex-col justify-center gap-3 tabular-nums">
          <h3 className="font-display text-sm font-bold text-[#0f213d]">Monthly &amp; Annual Comparison</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              className={`rounded-xl p-4 border-2 ${
                isFloor ? 'bg-amber-50 border-amber-500' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="text-xs font-bold uppercase tracking-wider text-amber-800">
                0.6% Safe Floor (60)
              </div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f213d] mt-1">
                {formatINR(floorSnapshot.totalRevenue)}
                <span className="text-xs font-semibold text-slate-500">/mo</span>
              </div>
              <div className="text-sm font-bold text-amber-800 mt-0.5">
                {formatLakh(floorSnapshot.annualRevenue)} / year
              </div>
            </div>

            <div
              className={`rounded-xl p-4 border-2 ${
                isTarget ? 'bg-emerald-50 border-emerald-600' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                1.0% Target (100)
              </div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f213d] mt-1">
                {formatINR(targetSnapshot.totalRevenue)}
                <span className="text-xs font-semibold text-slate-500">/mo</span>
              </div>
              <div className="text-sm font-bold text-emerald-800 mt-0.5">
                {formatLakh(targetSnapshot.annualRevenue)} / year
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            Supplement line counts <strong>net profit only</strong> after purchase cost — never gross sales.
          </p>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 print-card flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
          <div className={`relative w-[176px] ${isPrintView ? 'h-[160px]' : 'h-[176px]'} shrink-0`}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius="64%"
                  outerRadius="92%"
                  paddingAngle={3}
                  dataKey="value"
                  stroke="#fff"
                  strokeWidth={2}
                >
                  {pieData.map((d, i) => (
                    <Cell key={d.name} fill={COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip content={<DonutTip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none tabular-nums">
              <span className="text-[10px] font-semibold text-slate-400 uppercase">Total</span>
              <span className="font-display text-base font-extrabold text-[#0f213d]">
                {formatINR(snapshot.totalRevenue)}
              </span>
            </div>
          </div>

          <div className="w-full grid grid-cols-3 sm:grid-cols-1 gap-2 sm:gap-2.5 flex-1 min-w-0 text-xs sm:text-sm tabular-nums text-center sm:text-left">
            {pieData.map((d, i) => (
              <div key={d.name}>
                <div className="flex items-center justify-center sm:justify-start gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: COLORS[i] }} />
                  <span className="sm:hidden font-semibold text-slate-700 text-[11px]">{d.short}</span>
                  <span className="hidden sm:inline font-semibold text-slate-700 truncate text-sm">{d.name}</span>
                </div>
                <div className="sm:pl-4 font-extrabold text-[#0f213d] mt-0.5">
                  {d.pct.toFixed(0)}%{' '}
                  <span className="hidden sm:inline text-xs font-medium text-slate-500">({formatINR(d.value)})</span>
                </div>
                <div className="sm:hidden text-[10.5px] text-slate-500">{formatINR(d.value)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
