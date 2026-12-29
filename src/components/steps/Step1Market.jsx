import { useState } from 'react'
import { ArrowRight, ArrowDown, ShieldCheck } from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts'
import { CATCHMENT_VILLAGES, CATCHMENT_TOTALS, formatNumber } from '../../data/businessModel'

function VillageTooltip({ active, payload, dataMode }) {
  if (!active || !payload || !payload.length) return null
  const v = payload[0].payload
  return (
    <div className="bg-[#0f213d] text-white px-3 py-2 rounded-lg shadow-lg text-xs tabular-nums">
      <div className="font-bold">{v.name} ({v.distanceKm.toFixed(1)} km)</div>
      <div className="text-slate-300 mt-0.5">
        {dataMode === '2011' ? '2011 Pop' : '2026 Est.'}:{' '}
        <strong className="text-white">{formatNumber(dataMode === '2011' ? v.pop2011 : v.pop2026)}</strong>
      </div>
      <div className="text-emerald-300">Eligible: <strong>{formatNumber(v.eligible15to50)}</strong></div>
    </div>
  )
}

export default function Step1Market({ params, isPrintView = false }) {
  const [dataMode, setDataMode] = useState('2026')
  const isFloor = params.members === 60
  const capturePct = ((params.members / CATCHMENT_TOTALS.modeledFloor) * 100).toFixed(1)

  const chartData = [...CATCHMENT_VILLAGES].sort((a, b) =>
    dataMode === '2011' ? b.pop2011 - a.pop2011 : b.pop2026 - a.pop2026
  )

  return (
    <section className="step-enter space-y-4">
      {/* Headline + 3-Number Funnel */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 print-card">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          Step 1 &middot; Poolavadi 10 km Market
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f213d] mt-1 tracking-tight">
          10,000+ Eligible Adults Within 10 km
        </h2>

        <div className="mt-4 sm:mt-5 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 sm:gap-3 tabular-nums">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 sm:p-4 text-center">
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#0f213d]">
              {formatNumber(CATCHMENT_TOTALS.pop2026)}
            </div>
            <div className="text-sm font-semibold text-slate-600 mt-0.5">Residents (2026 Est.)</div>
            <div className="text-xs text-slate-400">8 villages &middot; 17,718 in 2011</div>
          </div>

          <ArrowRight className="hidden md:block w-5 h-5 text-slate-300" />
          <ArrowDown className="md:hidden w-4 h-4 text-slate-300 mx-auto" />

          <div className="rounded-xl bg-[#0f213d] text-white p-3.5 sm:p-4 text-center">
            <div className="font-display text-3xl sm:text-4xl font-extrabold">
              {formatNumber(CATCHMENT_TOTALS.eligible15to50)}
            </div>
            <div className="text-sm font-semibold text-emerald-300 mt-0.5">Eligible Adults (15–50)</div>
            <div className="text-xs text-slate-300">53% share &middot; 10,000 floor</div>
          </div>

          <ArrowRight className="hidden md:block w-5 h-5 text-slate-300" />
          <ArrowDown className="md:hidden w-4 h-4 text-slate-300 mx-auto" />

          <div
            className={`rounded-xl p-3.5 sm:p-4 text-center border-2 ${
              isFloor
                ? 'bg-amber-50 border-amber-500'
                : 'bg-emerald-50 border-emerald-600'
            }`}
          >
            <div
              className={`font-display text-3xl sm:text-4xl font-extrabold ${
                isFloor ? 'text-amber-900' : 'text-emerald-900'
              }`}
            >
              {params.members}
            </div>
            <div
              className={`text-sm font-bold mt-0.5 ${
                isFloor ? 'text-amber-800' : 'text-emerald-800'
              }`}
            >
              Members Needed ({capturePct}%)
            </div>
            <div className="text-xs text-slate-500">Just 6–10 per 1,000 adults</div>
          </div>
        </div>
      </div>

      {/* Clean Chart + Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 print-card">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h3 className="font-display text-sm font-bold text-[#0f213d]">8 Verified Villages</h3>
            <div className="no-print inline-flex rounded-lg bg-slate-100 p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setDataMode('2011')}
                className={`px-2 py-1 rounded-md cursor-pointer ${
                  dataMode === '2011' ? 'bg-white text-[#0f213d] shadow-2xs' : 'text-slate-500'
                }`}
              >
                2011
              </button>
              <button
                type="button"
                onClick={() => setDataMode('2026')}
                className={`px-2 py-1 rounded-md cursor-pointer ${
                  dataMode === '2026' ? 'bg-[#0f213d] text-white' : 'text-slate-500'
                }`}
              >
                2026
              </button>
            </div>
          </div>

          <div className={`w-full ${isPrintView ? 'h-[240px]' : 'h-[290px] min-h-[270px]'}`}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 14, left: 0, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={136}
                  tick={{ fontSize: 10.5, fill: '#1e293b', fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<VillageTooltip dataMode={dataMode} />} />
                <Bar
                  dataKey={dataMode === '2011' ? 'pop2011' : 'pop2026'}
                  radius={[0, 6, 6, 0]}
                  barSize={20}
                >
                  {chartData.map((v) => (
                    <Cell key={v.name} fill={v.name === 'Poolavadi' ? '#059669' : '#0f213d'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 print-card flex flex-col justify-between">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-[13px] tabular-nums">
              <thead>
                <tr className="border-b-2 border-[#0f213d] text-[#0f213d]">
                  <th className="py-2 pr-2 font-bold">Village</th>
                  <th className="py-2 px-2 font-bold text-right">km</th>
                  <th className="py-2 px-2 font-bold text-right">2011</th>
                  <th className="py-2 px-2 font-bold text-right">2026</th>
                  <th className="py-2 pl-2 font-bold text-right">Eligible</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {CATCHMENT_VILLAGES.map((v) => (
                  <tr key={v.name} className={v.name === 'Poolavadi' ? 'bg-emerald-50/70 font-bold' : ''}>
                    <td className="py-2 pr-2 text-slate-900">{v.name}</td>
                    <td className="py-2 px-2 text-right text-slate-500">{v.distanceKm.toFixed(1)}</td>
                    <td className="py-2 px-2 text-right text-slate-600">{formatNumber(v.pop2011)}</td>
                    <td className="py-2 px-2 text-right text-slate-900 font-semibold">{formatNumber(v.pop2026)}</td>
                    <td className="py-2 pl-2 text-right font-bold text-emerald-700">{formatNumber(v.eligible15to50)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-[#0f213d] font-extrabold text-[#0f213d] bg-slate-50">
                  <td className="py-2.5 pr-2">Total (8)</td>
                  <td className="py-2.5 px-2 text-right text-slate-500">&le; 10</td>
                  <td className="py-2.5 px-2 text-right">{formatNumber(CATCHMENT_TOTALS.pop2011)}</td>
                  <td className="py-2.5 px-2 text-right">{formatNumber(CATCHMENT_TOTALS.pop2026)}</td>
                  <td className="py-2.5 pl-2 text-right text-emerald-700">{formatNumber(CATCHMENT_TOTALS.eligible15to50)}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>Census 2011 Official PCA.</strong> Gudimangalam (7.8 km) excluded. Zero hamlet double-counting.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
