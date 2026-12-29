import { Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { STEPS } from '../data/businessModel'

export function StepProgressBar({ currentStep, onStepChange }) {
  const activeStep = STEPS.find((s) => s.id === currentStep)
  return (
    <nav aria-label="Walkthrough steps" className="no-print space-y-1.5">
      <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
        {STEPS.map((step) => {
          const isActive = step.id === currentStep
          const isDone = step.id < currentStep
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => onStepChange(step.id)}
              aria-label={`Step ${step.id}: ${step.short}`}
              className={`flex items-center justify-center gap-1.5 px-1.5 sm:px-2 py-2 min-h-[40px] rounded-xl text-xs sm:text-[13px] font-bold border transition cursor-pointer ${
                isActive
                  ? 'bg-[#0f213d] border-[#0f213d] text-white shadow-xs'
                  : isDone
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100/70'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span
                className={`w-5 h-5 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-[11px] font-extrabold shrink-0 ${
                  isActive
                    ? 'bg-emerald-400 text-[#071912]'
                    : isDone
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-500'
                }`}
              >
                {isDone ? <Check className="w-3 h-3 stroke-[3]" /> : step.id}
              </span>
              <span className="hidden sm:inline truncate">{step.short}</span>
            </button>
          )
        })}
      </div>

      {/* Compact active step label on phones */}
      <div className="sm:hidden flex items-center justify-between px-1 text-xs font-semibold text-slate-500">
        <span>
          Step <strong className="text-[#0f213d]">{activeStep.id}</strong>: {activeStep.short} —{' '}
          {activeStep.title}
        </span>
        <span>{activeStep.id}/6</span>
      </div>
    </nav>
  )
}

export function StepFooterNav({ currentStep, totalSteps = 6, onPrev, onNext }) {
  return (
    <>
      {/* Desktop / Tablet inline footer nav */}
      <div className="no-print hidden sm:flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={currentStep === 1}
          className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border transition ${
            currentStep === 1
              ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
              : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50 cursor-pointer'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <span className="text-xs font-semibold text-slate-400">
          {currentStep} / {totalSteps}
        </span>

        {currentStep < totalSteps ? (
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold bg-[#0f213d] hover:bg-[#163056] text-white transition cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition cursor-pointer"
          >
            <span>Save PDF</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Mobile sticky thumb-friendly bottom nav */}
      <div className="no-print sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 flex items-center justify-between gap-2.5 shadow-[0_-4px_16px_rgba(15,23,42,0.06)]">
        <button
          type="button"
          onClick={onPrev}
          disabled={currentStep === 1}
          className={`flex-1 inline-flex items-center justify-center gap-1 px-3 min-h-[44px] rounded-xl text-sm font-semibold border transition ${
            currentStep === 1
              ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
              : 'bg-white border-slate-300 text-slate-800 active:bg-slate-100 cursor-pointer'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <span className="text-xs font-extrabold text-slate-500 tabular-nums px-1">
          {currentStep}/{totalSteps}
        </span>

        {currentStep < totalSteps ? (
          <button
            type="button"
            onClick={onNext}
            className="flex-[1.4] inline-flex items-center justify-center gap-1 px-4 min-h-[44px] rounded-xl text-sm font-bold bg-[#0f213d] active:bg-[#163056] text-white transition cursor-pointer"
          >
            <span>Next Step</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => window.print()}
            className="flex-[1.4] inline-flex items-center justify-center gap-1 px-4 min-h-[44px] rounded-xl text-sm font-bold bg-emerald-600 active:bg-emerald-500 text-white transition cursor-pointer"
          >
            <span>Save PDF</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </>
  )
}
