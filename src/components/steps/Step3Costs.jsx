import { FIXED_STAFF_COSTS, formatINR } from '../../data/businessModel'

export default function Step3Costs({ params, snapshot, floorSnapshot, targetSnapshot }) {
  const team = [
    { label: 'Founder (REPS Certified)', value: params.ownerSalary, note: 'Owner draw' },
    { label: 'Front Desk (Wife)', value: params.receptionistSalary, note: 'Family-managed' },
    { label: '1 Full-Time Trainer', value: FIXED_STAFF_COSTS.fullTimeTrainer },
    {
      label: '2 Part-Time Trainers',
      value: FIXED_STAFF_COSTS.partTimeTrainerCount * FIXED_STAFF_COSTS.partTimeTrainerEach,
    },
    { label: '1 Cleaner', value: FIXED_STAFF_COSTS.cleaner },
  ]

  const facility = [
    {
      label: '3-Phase EB (Non-AC, 5 kW)',
      value: snapshot.ebBill,
      note: `~${params.ebUnits} units · TNPDCL LT-V`,
    },
    { label: 'Land Rent', value: params.landRent },
    { label: 'Maintenance & Misc', value: params.maintenance },
  ]

  return (
    <section className="step-enter space-y-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 print-card">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          Step 3 &middot; Lean Owner-Led Non-AC Costs
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0f213d] mt-1 tracking-tight tabular-nums">
          Only {formatINR(snapshot.totalOpEx)} / Month Fixed Costs
        </h2>
      </div>

      {/* Two Clean Lists */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 tabular-nums">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 print-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="font-display text-base font-bold text-[#0f213d]">Team Payroll</h3>
              <span className="font-display text-xl font-extrabold text-[#0f213d]">
                {formatINR(snapshot.paidPayroll)}
              </span>
            </div>
            <div className="divide-y divide-slate-100 mt-1">
              {team.map((item) => (
                <div key={item.label} className="py-2.5 flex items-center justify-between gap-2 text-sm">
                  <div>
                    <span className="font-medium text-slate-800">{item.label}</span>
                    {item.note && item.value === 0 && (
                      <span className="ml-2 text-xs text-emerald-700 font-semibold">({item.note})</span>
                    )}
                  </div>
                  <span
                    className={`font-bold ${
                      item.value === 0 ? 'text-emerald-700' : 'text-[#0f213d]'
                    }`}
                  >
                    {formatINR(item.value)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 print-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="font-display text-base font-bold text-[#0f213d]">Facility &amp; Non-AC</h3>
              <span className="font-display text-xl font-extrabold text-[#0f213d]">
                {formatINR(snapshot.facilityCost)}
              </span>
            </div>
            <div className="divide-y divide-slate-100 mt-1">
              {facility.map((item) => (
                <div key={item.label} className="py-3 flex items-center justify-between gap-2 text-sm">
                  <div>
                    <div className="font-medium text-slate-800">{item.label}</div>
                    {item.note && <div className="text-xs text-slate-500">{item.note}</div>}
                  </div>
                  <span className="font-bold text-[#0f213d]">{formatINR(item.value)}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-slate-500 pt-3 border-t border-slate-100">
            1 treadmill + LED lights + fans &middot; EB range {formatINR(snapshot.ebMin)}–{formatINR(snapshot.ebMax)}
          </p>
        </div>
      </div>

      {/* Crisp Operating Surplus Strip */}
      <div className="rounded-2xl bg-[#0f213d] text-white p-5 print-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 tabular-nums">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
            Surplus Available for Loan EMI
          </div>
          <div className="text-sm text-slate-300 mt-0.5">Revenue minus fixed costs</div>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:items-center gap-4 sm:gap-6">
          <div>
            <div className="text-[11px] font-bold uppercase text-amber-300">0.6% Floor</div>
            <div className="font-display text-xl sm:text-3xl font-extrabold">
              {formatINR(floorSnapshot.operatingSurplus)}
              <span className="text-xs font-normal text-slate-300">/mo</span>
            </div>
          </div>
          <div className="hidden sm:block h-10 w-px bg-white/20" />
          <div className="border-l border-white/20 pl-4 sm:border-l-0 sm:pl-0">
            <div className="text-[11px] font-bold uppercase text-emerald-300">1.0% Target</div>
            <div className="font-display text-xl sm:text-3xl font-extrabold text-emerald-300">
              {formatINR(targetSnapshot.operatingSurplus)}
              <span className="text-xs font-normal text-slate-300">/mo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
