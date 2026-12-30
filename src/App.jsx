import { useState, useMemo, useEffect, useCallback, useRef } from 'react'
import { Printer, ArrowLeft } from 'lucide-react'
import {
  DEFAULT_PARAMS,
  computeScenarioSnapshot,
  computeLoanMatrix,
  isDefaultParams,
  formatINR,
} from './data/businessModel'
import Header from './components/Header'
import ScenarioBar from './components/ScenarioBar'
import WhatIfDrawer from './components/WhatIfDrawer'
import { StepProgressBar, StepFooterNav } from './components/StepperNav'
import Step1Market from './components/steps/Step1Market'
import Step2Revenue from './components/steps/Step2Revenue'
import Step3Costs from './components/steps/Step3Costs'
import Step4Loan from './components/steps/Step4Loan'
import Step5Safety from './components/steps/Step5Safety'
import Step6Summary from './components/steps/Step6Summary'
import CmaCompareView from './components/CmaCompareView'
import FeesStructurePage from './components/FeesStructurePage'

function getInitialViewMode() {
  if (typeof window === 'undefined') return 'pitch'
  const hash = window.location.hash.toLowerCase()
  if (hash === '#cma') return 'cma'
  if (hash === '#fees') return 'fees'
  return 'pitch'
}

export default function App() {
  const [params, setParams] = useState(DEFAULT_PARAMS)
  const [currentStep, setCurrentStep] = useState(1)
  const [viewMode, setViewMode] = useState(getInitialViewMode) // 'pitch' | 'print' | 'cma'
  const [isWhatIfOpen, setIsWhatIfOpen] = useState(false)
  const [applySubsidy, setApplySubsidy] = useState(true)
  const [applySubvention, setApplySubvention] = useState(true)
  const mainRef = useRef(null)

  const snapshot = useMemo(() => computeScenarioSnapshot(params), [params])
  const floorSnapshot = useMemo(() => computeScenarioSnapshot(params, 60), [params])
  const targetSnapshot = useMemo(() => computeScenarioSnapshot(params, 100), [params])
  const loanMatrix = useMemo(() => computeLoanMatrix(params), [params])

  const activeLoanRow = useMemo(() => {
    return (
      loanMatrix.find(
        (r) => r.applySubsidy === applySubsidy && r.applySubvention === applySubvention
      ) || loanMatrix[loanMatrix.length - 1]
    )
  }, [loanMatrix, applySubsidy, applySubvention])

  const isCustom = !isDefaultParams(params)

  const handleSelectPreset = useCallback((memberCount) => {
    setParams((prev) => ({ ...prev, members: memberCount }))
  }, [])

  const handleChangeParam = useCallback((key, value) => {
    setParams((prev) => ({ ...prev, [key]: value }))
  }, [])

  const handleResetDefaults = useCallback(() => {
    setParams(DEFAULT_PARAMS)
    setApplySubsidy(true)
    setApplySubvention(true)
  }, [])

  const goToStep = useCallback((stepNum) => {
    const clamped = Math.max(1, Math.min(6, stepNum))
    setCurrentStep(clamped)
    if (mainRef.current) {
      mainRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  const handleViewModeChange = useCallback((mode) => {
    setViewMode(mode)
    if (typeof window !== 'undefined') {
      if (mode === 'cma' || mode === 'fees') {
        if (window.location.hash.toLowerCase() !== `#${mode}`) {
          window.location.hash = mode
        }
      } else if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search)
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  // Listen to direct URL hash changes (e.g. /#cma, /#fees)
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.toLowerCase()
      if (hash === '#cma') setViewMode('cma')
      else if (hash === '#fees') setViewMode('fees')
      else setViewMode('pitch')
    }
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  // Keyboard Left/Right arrow navigation in Pitch Mode
  useEffect(() => {
    if (viewMode !== 'pitch') return
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) {
        return
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        setCurrentStep((prev) => Math.min(6, prev + 1))
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setCurrentStep((prev) => Math.max(1, prev - 1))
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [viewMode])

  const handlePrint = useCallback(() => {
    if (viewMode === 'pitch') {
      setViewMode('print')
      // Wait for all 6 steps and Recharts ResponsiveContainers to render
      setTimeout(() => {
        window.print()
      }, 450)
    } else {
      window.print()
    }
  }, [viewMode])

  const isPrintView = viewMode === 'print'

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f6f9] text-slate-900">
      {/* Screen Header */}
      <Header viewMode={viewMode} onViewModeChange={handleViewModeChange} onPrint={handlePrint} />

      {/* Sticky Scenario Pill Bar & What-If Drawer (hidden on standalone Fees card page) */}
      {viewMode !== 'fees' && (
        <>
          <ScenarioBar
            params={params}
            isCustom={isCustom}
            onSelectPreset={handleSelectPreset}
            isWhatIfOpen={isWhatIfOpen}
            onToggleWhatIf={() => setIsWhatIfOpen((o) => !o)}
            onResetDefaults={handleResetDefaults}
          />

          <WhatIfDrawer
            isOpen={isWhatIfOpen}
            params={params}
            onChangeParam={handleChangeParam}
            onReset={handleResetDefaults}
            onClose={() => setIsWhatIfOpen(false)}
          />
        </>
      )}

      {/* Print-Only Formal Dossier Header */}
      <div className="print-only border-b-2 border-[#0f213d] pb-3 mb-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#0f213d]">
              TITAN FITNESS — Poolavadi, Tiruppur District
            </h1>
            <p className="text-xs font-semibold text-slate-600 mt-0.5">
              {viewMode === 'fees'
                ? 'Official Membership Fees Structure & Personal Training Rate Card'
                : 'DIC NEEDS Scheme Term Loan Business Model Briefing · Collector Office & Bank Review Dossier'}
            </p>
          </div>
          {viewMode !== 'fees' && (
            <div className="text-right text-xs tabular-nums">
              <div className="font-bold text-[#0f213d]">
                Active Scenario: {params.members} Members (
                {((params.members / 10000) * 100).toFixed(1)}%)
              </div>
              <div className="text-slate-600">
                {activeLoanRow.shortLabel} &middot; Net {formatINR(activeLoanRow.netActive)}/mo
                &middot; DSCR {activeLoanRow.dscrActive.toFixed(2)}x
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <main
        ref={mainRef}
        className="flex-1 w-full max-w-6xl mx-auto px-3.5 sm:px-6 py-3.5 sm:py-5 space-y-3.5 sm:space-y-4 scroll-mt-14"
      >
        {viewMode === 'fees' ? (
          <FeesStructurePage
            onBackToPitch={() => handleViewModeChange('pitch')}
            onPrint={handlePrint}
          />
        ) : viewMode === 'cma' ? (
          <CmaCompareView
            params={params}
            snapshot={snapshot}
            loanMatrix={loanMatrix}
            onSelectPreset={handleSelectPreset}
          />
        ) : viewMode === 'pitch' ? (
          <>
            <StepProgressBar currentStep={currentStep} onStepChange={goToStep} />

            <div>
              {currentStep === 1 && <Step1Market params={params} />}
              {currentStep === 2 && (
                <Step2Revenue
                  params={params}
                  snapshot={snapshot}
                  floorSnapshot={floorSnapshot}
                  targetSnapshot={targetSnapshot}
                />
              )}
              {currentStep === 3 && (
                <Step3Costs
                  params={params}
                  snapshot={snapshot}
                  floorSnapshot={floorSnapshot}
                  targetSnapshot={targetSnapshot}
                />
              )}
              {currentStep === 4 && (
                <Step4Loan
                  loanMatrix={loanMatrix}
                  activeLoanRow={activeLoanRow}
                  applySubsidy={applySubsidy}
                  applySubvention={applySubvention}
                  onToggleSubsidy={setApplySubsidy}
                  onToggleSubvention={setApplySubvention}
                />
              )}
              {currentStep === 5 && (
                <Step5Safety
                  params={params}
                  snapshot={snapshot}
                  activeLoanRow={activeLoanRow}
                  loanMatrix={loanMatrix}
                />
              )}
              {currentStep === 6 && (
                <Step6Summary
                  params={params}
                  snapshot={snapshot}
                  activeLoanRow={activeLoanRow}
                  loanMatrix={loanMatrix}
                  onPrint={handlePrint}
                />
              )}
            </div>

            <StepFooterNav
              currentStep={currentStep}
              onPrev={() => goToStep(currentStep - 1)}
              onNext={() => goToStep(currentStep + 1)}
            />
          </>
        ) : (
          /* Full 1-Page Vertical View / Print PDF Mode */
          <div className="space-y-6">
            {/* Screen-only toolbar in Print View */}
            <div className="no-print bg-[#0f213d] text-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
              <div>
                <div className="font-display text-sm sm:text-base font-bold">
                  Full 1-Page Dossier View (All 6 Steps Vertically)
                </div>
                <p className="text-xs text-slate-300">
                  Optimized for PDF export via browser print dialog &middot; Select &ldquo;Save as
                  PDF&rdquo; and enable Background Graphics.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode('pitch')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold border border-white/20 transition cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Pitch Mode</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#071912] text-xs sm:text-sm font-extrabold transition cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>

            <div className="print-step-wrapper">
              <Step1Market params={params} isPrintView={isPrintView} />
            </div>
            <div className="print-step-wrapper print-page-break">
              <Step2Revenue
                params={params}
                snapshot={snapshot}
                floorSnapshot={floorSnapshot}
                targetSnapshot={targetSnapshot}
                isPrintView={isPrintView}
              />
            </div>
            <div className="print-step-wrapper">
              <Step3Costs
                params={params}
                snapshot={snapshot}
                floorSnapshot={floorSnapshot}
                targetSnapshot={targetSnapshot}
              />
            </div>
            <div className="print-step-wrapper print-page-break">
              <Step4Loan
                loanMatrix={loanMatrix}
                activeLoanRow={activeLoanRow}
                applySubsidy={applySubsidy}
                applySubvention={applySubvention}
                onToggleSubsidy={setApplySubsidy}
                onToggleSubvention={setApplySubvention}
                isPrintView={isPrintView}
              />
            </div>
            <div className="print-step-wrapper">
              <Step5Safety
                params={params}
                snapshot={snapshot}
                activeLoanRow={activeLoanRow}
                loanMatrix={loanMatrix}
                isPrintView={isPrintView}
              />
            </div>
            <div className="print-step-wrapper print-page-break">
              <Step6Summary
                params={params}
                snapshot={snapshot}
                activeLoanRow={activeLoanRow}
                loanMatrix={loanMatrix}
                onPrint={handlePrint}
              />
            </div>
          </div>
        )}
      </main>

      {/* Footer — includes quick bottom link to Fees Structure */}
      <footer className="mt-auto border-t border-slate-200 bg-white pb-16 sm:pb-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
          <span>
            <strong className="text-slate-700">TITAN FITNESS</strong> &middot; Poolavadi, Tiruppur &middot; DIC NEEDS Scheme
          </span>
          <div className="no-print flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleViewModeChange(viewMode === 'fees' ? 'pitch' : 'fees')}
              className="font-bold text-[#0f213d] hover:text-emerald-700 underline underline-offset-2 cursor-pointer"
            >
              {viewMode === 'fees' ? 'Back to Business Model' : 'Fees Structure'}
            </button>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="hidden sm:inline">Census 2011 PCA &amp; TNPDCL LT-V</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
