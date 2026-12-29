import { Dumbbell, Printer, Layers, FileText, Scale } from 'lucide-react'

export default function Header({ viewMode, onViewModeChange, onPrint }) {
  return (
    <header className="no-print bg-[#0f213d] text-white">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-3 flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
            <Dumbbell className="w-4 h-4 text-emerald-300" />
          </div>
          <div className="min-w-0">
            <h1 className="font-display text-sm sm:text-lg font-extrabold tracking-tight leading-none truncate">
              TITAN FITNESS
            </h1>
            <p className="text-[10.5px] sm:text-[11px] text-slate-300 mt-0.5 truncate">
              Poolavadi, Tiruppur &middot; NEEDS Loan Brief
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            className="inline-flex rounded-lg bg-white/10 p-0.5"
            role="tablist"
            aria-label="View mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'pitch'}
              onClick={() => onViewModeChange('pitch')}
              className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-md text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
                viewMode === 'pitch'
                  ? 'bg-white text-[#0f213d]'
                  : 'text-slate-200 hover:text-white'
              }`}
              title="Our Lean Pitch Mode"
            >
              <Layers className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Pitch Mode</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'cma'}
              onClick={() => onViewModeChange('cma')}
              className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-md text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
                viewMode === 'cma'
                  ? 'bg-amber-300 text-[#0f213d]'
                  : 'text-slate-200 hover:text-white'
              }`}
              title="Compare App vs Auditor CMA"
            >
              <Scale className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">CMA View</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'print'}
              onClick={() => onViewModeChange('print')}
              className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-md text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
                viewMode === 'print'
                  ? 'bg-white text-[#0f213d]'
                  : 'text-slate-200 hover:text-white'
              }`}
              title="Full 1-Page / PDF View"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden md:inline">1-Page PDF</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#071912] text-xs font-bold transition whitespace-nowrap cursor-pointer"
            title="Print or save PDF"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print</span>
          </button>
        </div>
      </div>
    </header>
  )
}
