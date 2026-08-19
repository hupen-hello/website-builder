"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import { SectionProps } from "../../../types/section"

export default function RealEstateFAQ3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const [open, setOpen] = useState<number | null>(0)
  const items = Array.isArray(data.items) ? data.items : []

  return (
    <section className="py-20 bg-[#f8f6f2]" data-editor-section-label="faq" data-editor-fields="pretitle title desc items">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-14">
          <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332]" data-editor-field="title">{String(data.title ?? "")}</h2>
          <p className="text-gray-500 mt-3 text-sm max-w-xl mx-auto" data-editor-field="desc">{String(data.desc ?? "")}</p>
        </div>

        <div className="space-y-3" data-box-layout-grid="grid">
          {items.map((item: any, i: number) => (
            <div key={i} className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
              open === i ? "border-[#c9a96e]/40 shadow-md" : "border-gray-200 bg-white"
            }`}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className={`w-full text-left flex items-center justify-between px-7 py-5 font-semibold text-[#1a2332] transition-colors ${
                  open === i ? "bg-[#1a2332] text-white rounded-t-2xl" : "bg-white hover:bg-[#faf9f7]"
                }`}>
                <span className="text-sm md:text-base pr-4" data-editor-field="q">{String(item.q ?? "")}</span>
                <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  open === i ? "bg-[#c9a96e]" : "bg-[#f8f6f2]"
                }`}>
                  {open === i
                    ? <Minus className="w-4 h-4 text-white" />
                    : <Plus className="w-4 h-4 text-[#c9a96e]" />}
                </span>
              </button>
              {open === i && (
                <div className="bg-white px-7 py-5">
                  <p className="text-gray-600 text-sm leading-relaxed" data-editor-field="a">{String(item.a ?? "")}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
