import { RotateCcw, X } from 'lucide-react'
import { formatINR, calculateEBBill } from '../data/businessModel'

function SliderItem({ id, label, value, min, max, step = 1, display, onChange }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1">
        <label htmlFor={id} className="font-medium text-slate-600">
          {label}
        </label>
        <span className="font-bold text-[#0f213d] tabular-nums">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="titan-slider"
      />
    </div>
  )
}

export default function WhatIfDrawer({ isOpen, params, onChangeParam, onReset, onClose }) {
  if (!isOpen) return null

  const liveEB = Math.round(calculateEBBill(params.ebUnits))

  return (
    <section
      aria-label="What-If controls"
      className="no-print bg-white border-b border-slate-200 shadow-md max-h-[62vh] sm:max-h-none overflow-y-auto"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <h2 className="font-display text-sm font-bold text-[#0f213d]">What-If Controls</h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Defaults</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-3.5">
          <SliderItem
            id="wi-members"
            label="Members"
            value={params.members}
            min={30}
            max={150}
            display={`${params.members}`}
            onChange={(v) => onChangeParam('members', v)}
          />
          <SliderItem
            id="wi-fee"
            label="Monthly Fee"
            value={params.monthlyFee}
            min={800}
            max={2000}
            step={50}
            display={formatINR(params.monthlyFee)}
            onChange={(v) => onChangeParam('monthlyFee', v)}
          />
          <SliderItem
            id="wi-pt"
            label="PT Clients"
            value={params.ptClients}
            min={0}
            max={15}
            display={`${params.ptClients}`}
            onChange={(v) => onChangeParam('ptClients', v)}
          />
          <SliderItem
            id="wi-pt-fee"
            label="PT Fee"
            value={params.ptFee}
            min={3000}
            max={10000}
            step={500}
            display={formatINR(params.ptFee)}
            onChange={(v) => onChangeParam('ptFee', v)}
          />
          <SliderItem
            id="wi-whey"
            label="Whey Tubs / Mo"
            value={params.wheyTubs}
            min={0}
            max={30}
            display={`${params.wheyTubs}`}
            onChange={(v) => onChangeParam('wheyTubs', v)}
          />
          <SliderItem
            id="wi-whey-profit"
            label="Profit / Tub"
            value={params.wheyNetProfitPerTub}
            min={300}
            max={1000}
            step={50}
            display={formatINR(params.wheyNetProfitPerTub)}
            onChange={(v) => onChangeParam('wheyNetProfitPerTub', v)}
          />
          <SliderItem
            id="wi-eb"
            label="EB Units (5 kW)"
            value={params.ebUnits}
            min={100}
            max={500}
            step={1}
            display={`${params.ebUnits} (${formatINR(liveEB)})`}
            onChange={(v) => onChangeParam('ebUnits', v)}
          />
          <SliderItem
            id="wi-rent"
            label="Land Rent"
            value={params.landRent}
            min={0}
            max={10000}
            step={500}
            display={formatINR(params.landRent)}
            onChange={(v) => onChangeParam('landRent', v)}
          />
          <SliderItem
            id="wi-maint"
            label="Maintenance"
            value={params.maintenance}
            min={1500}
            max={5000}
            step={250}
            display={formatINR(params.maintenance)}
            onChange={(v) => onChangeParam('maintenance', v)}
          />
          <SliderItem
            id="wi-owner"
            label="Owner Salary"
            value={params.ownerSalary}
            min={0}
            max={40000}
            step={2500}
            display={formatINR(params.ownerSalary)}
            onChange={(v) => onChangeParam('ownerSalary', v)}
          />
          <SliderItem
            id="wi-recep"
            label="Receptionist"
            value={params.receptionistSalary}
            min={0}
            max={20000}
            step={1000}
            display={formatINR(params.receptionistSalary)}
            onChange={(v) => onChangeParam('receptionistSalary', v)}
          />
        </div>
      </div>
    </section>
  )
}
