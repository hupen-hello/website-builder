"use client"

import { useState } from "react"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { SectionProps } from "../../../types/section"

export default function RealEstateTestimonial3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const [current, setCurrent] = useState(0)
  const items = Array.isArray(data.items) ? data.items : []

  const prev = () => setCurrent((c) => (c - 1 + items.length) % items.length)
  const next = () => setCurrent((c) => (c + 1) % items.length)

  const active = items.length > 0 ? items[current] : null

  if (!active) return null

  return (
    <section className="py-20 bg-[#f8f6f2] overflow-hidden" data-editor-section-label="testimonials" data-editor-fields="pretitle title desc items">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-14">
          <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332]" data-editor-field="title">{String(data.title ?? "")}</h2>
          <p className="text-gray-500 mt-3 text-sm" data-editor-field="desc">{String(data.desc ?? "")}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center max-w-5xl mx-auto">
          {/* Avatar list */}
          <div className="lg:col-span-1 flex lg:flex-col items-center justify-center gap-4">
            {items.map((t: any, i: number) => (
              <button key={i} onClick={() => setCurrent(i)}
                className={`rounded-full overflow-hidden transition-all duration-300 ${
                  i === current
                    ? "w-16 h-16 ring-2 ring-[#c9a96e] ring-offset-2"
                    : "w-12 h-12 opacity-50 hover:opacity-80"
                }`}>
                <img src={String(t.avatar ?? "")} alt={String(t.name ?? "")} className="w-full h-full object-cover" data-editor-media="image" data-editor-media-type="image" />
              </button>
            ))}
          </div>

          {/* Main card */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-8 md:p-10 shadow-sm relative">
            <Quote className="absolute top-8 right-8 w-16 h-16 text-[#c9a96e]/10" />

            <div className="flex items-center gap-1 mb-6">
              {Array.from({ length: Number(active.rating) || 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 text-[#c9a96e] fill-[#c9a96e]" />
              ))}
            </div>

            <blockquote className="text-[#1a2332] text-lg md:text-xl font-medium leading-relaxed mb-8">
              &ldquo;<span data-editor-field="text">{String(active.text ?? "")}</span>&rdquo;
            </blockquote>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img src={String(active.avatar ?? "")} alt={String(active.name ?? "")} className="w-12 h-12 rounded-full object-cover ring-2 ring-[#c9a96e]/30" data-editor-media="image" data-editor-media-type="image" />
                <div>
                  <p className="font-bold text-[#1a2332]" data-editor-field="name">{String(active.name ?? "")}</p>
                  <p className="text-sm text-gray-500" data-editor-field="role">{String(active.role ?? "")}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button onClick={prev}
                  className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#c9a96e] hover:text-[#c9a96e] transition-all">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button onClick={next}
                  className="w-10 h-10 rounded-full bg-[#c9a96e] text-white flex items-center justify-center hover:bg-[#b8966a] transition-all">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {items.map((_: any, i: number) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${i === current ? "w-7 h-2 bg-[#c9a96e]" : "w-2 h-2 bg-gray-300"}`} />
          ))}
        </div>
      </div>
    </section>
  )
}
