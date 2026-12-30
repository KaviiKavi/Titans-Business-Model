import { Check, Sparkles, Award, ArrowLeft, Printer, BadgeIndianRupee } from 'lucide-react'
import { formatINR } from '../data/businessModel'

const PLANS = [
  {
    id: 'monthly',
    name: 'Monthly',
    duration: '1 Month',
    price: 1200,
    admissionFee: 500,
    perMonth: 1200,
    savingsText: null,
    badge: 'Flexible Start',
    highlight: false,
    accent: 'border-slate-200 bg-white',
    badgeClass: 'bg-slate-100 text-slate-700',
    features: ['Full gym & cardio access', 'General floor coaching', 'One-time ₹500 admission fee'],
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    duration: '3 Months',
    price: 3200,
    admissionFee: 500,
    perMonth: 1067,
    savingsText: 'Save ₹400 vs monthly',
    badge: 'Popular Starter',
    highlight: false,
    accent: 'border-slate-300 bg-white',
    badgeClass: 'bg-amber-100 text-amber-900',
    features: ['Full gym & cardio access', 'General floor coaching', 'One-time ₹500 admission fee'],
  },
  {
    id: 'semi-annual',
    name: 'Semi-Annually',
    duration: '6 Months',
    price: 6000,
    admissionFee: 0,
    perMonth: 1000,
    savingsText: 'Save ₹1,700 incl. admission',
    badge: 'No Admission Fee',
    highlight: 'emerald',
    accent: 'border-emerald-500 bg-emerald-50/40',
    badgeClass: 'bg-emerald-600 text-white',
    features: [
      'Full gym & cardio access',
      'General floor coaching',
      'Admission fee waived (₹0)',
    ],
  },
  {
    id: 'annual',
    name: 'Annually',
    duration: '12 Months',
    price: 10000,
    admissionFee: 0,
    perMonth: 833,
    savingsText: 'Save ₹4,900 incl. admission',
    badge: 'Best Value',
    highlight: 'navy',
    accent: 'border-[#0f213d] bg-[#0f213d] text-white',
    badgeClass: 'bg-emerald-400 text-[#071912]',
    features: [
      'Full gym & cardio access',
      'General floor coaching',
      'Admission fee waived (₹0)',
    ],
  },
]

export default function FeesStructurePage({ onBackToPitch, onPrint }) {
  return (
    <section className="step-enter space-y-5">
      {/* Title Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 print-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
            <BadgeIndianRupee className="w-4 h-4" />
            TITAN FITNESS &middot; Poolavadi
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f213d] mt-1 tracking-tight">
            Membership Fees Structure
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Simple, transparent pricing — <strong>₹0 admission fee</strong> on Semi-Annual &amp; Annual plans.
          </p>
        </div>

        <div className="no-print flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onBackToPitch}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Pitch</span>
          </button>
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Card</span>
          </button>
        </div>
      </div>

      {/* 4 Membership Plan Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PLANS.map((plan) => {
          const isNavy = plan.highlight === 'navy'
          const totalFirst = plan.price + plan.admissionFee
          return (
            <div
              key={plan.id}
              className={`rounded-2xl border-2 p-5 shadow-xs print-card flex flex-col justify-between transition ${plan.accent}`}
            >
              <div>
                {/* Badge */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wide px-2.5 py-1 rounded-full ${plan.badgeClass}`}
                  >
                    {isNavy && <Sparkles className="w-3 h-3" />}
                    {plan.badge}
                  </span>
                </div>

                {/* Plan Name */}
                <h3
                  className={`font-display text-xl font-extrabold ${
                    isNavy ? 'text-white' : 'text-[#0f213d]'
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-xs font-medium mt-0.5 ${
                    isNavy ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {plan.duration} Plan
                </p>

                {/* Main Price */}
                <div className="mt-4 tabular-nums">
                  <div
                    className={`font-display text-3xl sm:text-4xl font-extrabold leading-none ${
                      isNavy ? 'text-white' : 'text-[#0f213d]'
                    }`}
                  >
                    {formatINR(plan.price)}
                  </div>

                  {/* Admission Fee Pill */}
                  <div
                    className={`mt-2 inline-flex items-center text-xs font-bold px-2.5 py-1 rounded-lg ${
                      plan.admissionFee === 0
                        ? isNavy
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : isNavy
                          ? 'bg-white/10 text-slate-200'
                          : 'bg-amber-50 text-amber-900 border border-amber-200'
                    }`}
                  >
                    {plan.admissionFee === 0
                      ? 'No Admission Fee (₹0)'
                      : `+ ${formatINR(plan.admissionFee)} Admission Fee`}
                  </div>

                  <div
                    className={`text-xs font-semibold mt-2.5 ${
                      isNavy ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    Effective: <strong className={isNavy ? 'text-emerald-300' : 'text-[#0f213d]'}>{formatINR(plan.perMonth)}/mo</strong>
                  </div>

                  {plan.admissionFee > 0 && (
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      First payment total: <strong>{formatINR(totalFirst)}</strong>
                    </div>
                  )}

                  {plan.savingsText && (
                    <div
                      className={`text-xs font-bold mt-1.5 ${
                        isNavy ? 'text-emerald-300' : 'text-emerald-700'
                      }`}
                    >
                      {plan.savingsText}
                    </div>
                  )}
                </div>

                {/* Feature Checklist */}
                <ul
                  className={`mt-4 pt-4 border-t space-y-2 text-xs ${
                    isNavy ? 'border-white/15 text-slate-200' : 'border-slate-200 text-slate-700'
                  }`}
                >
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isNavy ? 'text-emerald-400' : 'text-emerald-600'
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )
        })}
      </div>

      {/* Personal Training Add-On Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 print-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 tabular-nums">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Optional Add-On
            </div>
            <h3 className="font-display text-lg font-extrabold text-[#0f213d]">
              Personal Training (Master Trainer Led)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              1-on-1 coaching, custom workout &amp; nutrition plan by REPS India–certified founder.
            </p>
          </div>
        </div>
        <div className="sm:text-right shrink-0 pl-14 sm:pl-0">
          <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f213d]">
            {formatINR(5000)}
            <span className="text-sm font-semibold text-slate-500">/mo</span>
          </div>
          <div className="text-xs text-slate-500">Limited slots available</div>
        </div>
      </div>

      {/* Clean Quick Summary Table */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 print-card overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
          <thead>
            <tr className="border-b-2 border-[#0f213d] text-[#0f213d]">
              <th className="py-2 pr-3 font-bold">Plan</th>
              <th className="py-2 px-2 font-bold text-right">Gym Fee</th>
              <th className="py-2 px-2 font-bold text-right">Admission</th>
              <th className="py-2 px-2 font-bold text-right">Total Payable</th>
              <th className="py-2 pl-2 font-bold text-right">Per Month</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {PLANS.map((plan) => (
              <tr
                key={plan.id}
                className={plan.id === 'annual' ? 'bg-emerald-50/70 font-bold' : ''}
              >
                <td className="py-2.5 pr-3 font-semibold text-slate-900">{plan.name}</td>
                <td className="py-2.5 px-2 text-right">{formatINR(plan.price)}</td>
                <td
                  className={`py-2.5 px-2 text-right ${
                    plan.admissionFee === 0 ? 'font-bold text-emerald-700' : 'text-slate-600'
                  }`}
                >
                  {plan.admissionFee === 0 ? 'FREE' : formatINR(plan.admissionFee)}
                </td>
                <td className="py-2.5 px-2 text-right font-extrabold text-[#0f213d]">
                  {formatINR(plan.price + plan.admissionFee)}
                </td>
                <td className="py-2.5 pl-2 text-right font-semibold text-emerald-800">
                  {formatINR(plan.perMonth)}/mo
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-[11.5px] text-center text-slate-500">
        Admission fee is one-time for new members &middot; Semi-Annual &amp; Annual packages include full admission fee waiver &middot; Poolavadi, Tiruppur District.
      </p>
    </section>
  )
}
