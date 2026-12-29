import { Printer, ShieldCheck, Building2, Award, FileCheck2 } from 'lucide-react'
import { formatINR, formatLakh } from '../../data/businessModel'

export default function Step6Summary({ params, snapshot, activeLoanRow, loanMatrix, onPrint }) {
  const beforeBoth = loanMatrix.find((r) => r.id === 'none')
  const afterBoth = loanMatrix.find((r) => r.id === 'both')

  const protections = [
    {
      icon: Building2,
      title: 'Zero Civil Risk',
      text: '27×60 ft steel shed is self-funded & relocatable; loan buys movable equipment only.',
    },
    {
      icon: ShieldCheck,
      title: 'Year-1 Cash Cushion',
      text: `Profitable at 60 members (${formatINR(beforeBoth.netFloor)}/mo, ${beforeBoth.dscrFloor.toFixed(2)}x DSCR) before subsidy release.`,
    },
    {
      icon: Award,
      title: 'Certified Owner',
      text: 'REPS India–registered trainer leads floor & PT, keeping payroll lean and retention high.',
    },
    {
      icon: FileCheck2,
      title: 'Official Data Only',
      text: 'Tiruppur Census 2011 PCA (Gudimangalam excluded) and TNPDCL LT-V EB tariff.',
    },
  ]

  return (
    <section className="step-enter space-y-4">
      {/* 4 Big Executive KPI Cards */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 print-card">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          Step 6 &middot; Executive Summary
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f213d] mt-1 tracking-tight">
          TITAN FITNESS Poolavadi — Bankable Summary
        </h2>

        <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3 tabular-nums">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <div className="text-[11px] font-bold uppercase text-slate-500">Eligible Pool</div>
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f213d] mt-1">
              10,000+
            </div>
            <div className="text-xs text-slate-500">8 villages &le; 10 km</div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <div className="text-[11px] font-bold uppercase text-slate-500">Monthly Revenue</div>
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f213d] mt-1">
              {formatLakh(snapshot.totalRevenue)}
            </div>
            <div className="text-xs text-slate-500">{params.members} members active</div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
            <div className="text-[11px] font-bold uppercase text-slate-500">Total Cost / Mo</div>
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f213d] mt-1">
              {formatINR(activeLoanRow.totalCostActive)}
            </div>
            <div className="text-xs text-slate-500">OpEx + EMI</div>
          </div>

          <div className="rounded-xl bg-emerald-600 text-white p-4">
            <div className="text-[11px] font-bold uppercase text-emerald-100">Net Profit / Mo</div>
            <div className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
              {formatINR(activeLoanRow.netActive)}
            </div>
            <div className="text-xs text-emerald-100 font-semibold">
              {formatLakh(activeLoanRow.annualNetActive)}/yr &middot; {activeLoanRow.dscrActive.toFixed(2)}x DSCR
            </div>
          </div>
        </div>
      </div>

      {/* 4 Concise Risk-Protection Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {protections.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.title}
              className="bg-white border border-slate-200 rounded-2xl p-4 print-card flex items-start gap-3"
            >
              <div className="w-9 h-9 rounded-lg bg-[#0f213d] text-emerald-300 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-[#0f213d]">{item.title}</h3>
                <p className="text-xs sm:text-[13px] text-slate-600 mt-0.5 leading-snug">
                  {item.text}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Compact 4-Row Snapshot Matrix */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 print-card overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
          <thead>
            <tr className="border-b-2 border-[#0f213d] text-[#0f213d]">
              <th className="py-2 pr-3 font-bold">Scenario</th>
              <th className="py-2 px-2 font-bold text-right">EMI</th>
              <th className="py-2 px-2 font-bold text-right">Net / Mo</th>
              <th className="py-2 px-2 font-bold text-right">Net / Yr</th>
              <th className="py-2 pl-2 font-bold text-right">DSCR</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="py-2 pr-3 font-medium">0.6% Floor (60) &middot; Before NEEDS</td>
              <td className="py-2 px-2 text-right">{formatINR(beforeBoth.emi)}</td>
              <td className="py-2 px-2 text-right font-bold text-amber-800">{formatINR(beforeBoth.netFloor)}</td>
              <td className="py-2 px-2 text-right">{formatLakh(beforeBoth.netFloor * 12)}</td>
              <td className="py-2 pl-2 text-right font-extrabold text-emerald-700">{beforeBoth.dscrFloor.toFixed(2)}x</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">0.6% Floor (60) &middot; After Both</td>
              <td className="py-2 px-2 text-right">{formatINR(afterBoth.emi)}</td>
              <td className="py-2 px-2 text-right font-bold text-emerald-800">{formatINR(afterBoth.netFloor)}</td>
              <td className="py-2 px-2 text-right">{formatLakh(afterBoth.netFloor * 12)}</td>
              <td className="py-2 pl-2 text-right font-extrabold text-emerald-700">{afterBoth.dscrFloor.toFixed(2)}x</td>
            </tr>
            <tr>
              <td className="py-2 pr-3 font-medium">1.0% Target (100) &middot; Before NEEDS</td>
              <td className="py-2 px-2 text-right">{formatINR(beforeBoth.emi)}</td>
              <td className="py-2 px-2 text-right font-bold text-emerald-800">{formatINR(beforeBoth.netTarget)}</td>
              <td className="py-2 px-2 text-right">{formatLakh(beforeBoth.netTarget * 12)}</td>
              <td className="py-2 pl-2 text-right font-extrabold text-emerald-700">{beforeBoth.dscrTarget.toFixed(2)}x</td>
            </tr>
            <tr className="bg-emerald-50 font-bold">
              <td className="py-2.5 pr-3 text-[#0f213d]">1.0% Target (100) &middot; After Both</td>
              <td className="py-2.5 px-2 text-right">{formatINR(afterBoth.emi)}</td>
              <td className="py-2.5 px-2 text-right text-emerald-800">{formatINR(afterBoth.netTarget)}</td>
              <td className="py-2.5 px-2 text-right text-emerald-800">{formatLakh(afterBoth.netTarget * 12)}</td>
              <td className="py-2.5 pl-2 text-right font-extrabold text-emerald-700">{afterBoth.dscrTarget.toFixed(2)}x</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Simple Print Button */}
      <div className="no-print flex justify-end">
        <button
          type="button"
          onClick={onPrint}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-extrabold shadow-sm transition cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Save 1-Page PDF</span>
        </button>
      </div>
    </section>
  )
}
