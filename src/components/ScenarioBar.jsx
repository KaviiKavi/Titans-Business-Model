import { SlidersHorizontal, RotateCcw } from 'lucide-react'

export default function ScenarioBar({
  params,
  isCustom,
  onSelectPreset,
  isWhatIfOpen,
  onToggleWhatIf,
  onResetDefaults,
}) {
  const isFloor = params.members === 60
  const isTarget = params.members === 100

  return (
    <div className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 overflow-x-auto">
          <button
            type="button"
            onClick={() => onSelectPreset(60)}
            className={`px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-full text-xs sm:text-[13px] font-bold border transition whitespace-nowrap shrink-0 cursor-pointer ${
              isFloor
                ? 'bg-amber-50 border-amber-500 text-amber-900'
                : 'bg-white border-slate-200 text-slate-600 hover:border-amber-300'
            }`}
          >
            <span className="sm:hidden">0.6% (60)</span>
            <span className="hidden sm:inline">0.6% Safe Floor (60)</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectPreset(100)}
            className={`px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-full text-xs sm:text-[13px] font-bold border transition whitespace-nowrap shrink-0 cursor-pointer ${
              isTarget
                ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                : 'bg-white border-slate-200 text-slate-600 hover:border-emerald-300'
            }`}
          >
            <span className="sm:hidden">1.0% (100)</span>
            <span className="hidden sm:inline">1.0% Target (100)</span>
          </button>

          {isCustom && (
            <button
              type="button"
              onClick={onResetDefaults}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-semibold hover:bg-indigo-100 whitespace-nowrap shrink-0 cursor-pointer"
              title="Reset to Official DPR Defaults"
            >
              <span>{params.members}</span>
              <RotateCcw className="w-3 h-3" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleWhatIf}
          aria-expanded={isWhatIfOpen}
          className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold border transition shrink-0 cursor-pointer ${
            isWhatIfOpen
              ? 'bg-[#0f213d] text-white border-[#0f213d]'
              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
          }`}
          aria-label="Adjust What-If numbers"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>What-If</span>
        </button>
      </div>
    </div>
  )
}
