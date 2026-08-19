"use client"

import { useState } from "react"
import Link from "next/link"
import { MapPin, Bed, Bath, Square, ArrowRight, ChevronLeft, ChevronRight, Tag } from "lucide-react"
import { SectionProps } from "../../../types/section"

export default function RealEstateFeatured3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const listings = Array.isArray(data.listings) ? data.listings : []
  const [start, setStart] = useState(0)
  const visible = 3

  const prev = () => setStart((s) => Math.max(0, s - 1))
  const next = () => setStart((s) => Math.min(listings.length - visible, s + 1))
  const canPrev = start > 0
  const canNext = start + visible < listings.length

  return (
    <section className="py-20 bg-[#f8f6f2]" data-editor-section-label="featured" data-editor-fields="pretitle title desc viewAllHref listings">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-2" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332]" data-editor-field="title">{String(data.title ?? "")}</h2>
            <p className="text-gray-500 mt-2 text-sm" data-editor-field="desc">{String(data.desc ?? "")}</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={prev} disabled={!canPrev}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-[#c9a96e] hover:text-[#c9a96e] disabled:opacity-30 transition-all">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={next} disabled={!canNext}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-[#c9a96e] hover:text-[#c9a96e] disabled:opacity-30 transition-all">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7" data-box-layout-grid="grid">
          {listings.slice(start, start + visible).map((p: any) => (
            <Link key={p.slug} href={`/realstate/template1/property/${p.slug}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 block">
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img src={String(p.image ?? "")} alt={String(p.alt ?? "")}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  data-editor-media="image" data-editor-media-type="image" />
                {/* Category badge */}
                <div className={`absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${
                  p.category === "For Sale" ? "bg-[#1a2332] text-white" : "bg-[#c9a96e] text-white"
                }`}>
                  <Tag className="w-3 h-3" /> <span data-editor-field="category">{String(p.category ?? "")}</span>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-[#1a2332] text-xs font-semibold px-3 py-1.5 rounded-full" data-editor-field="statusText">
                  {String(p.statusText ?? "")}
                </div>
              </div>
              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-[#c9a96e]" />
                  <span data-editor-field="location">{String(p.location ?? "")}</span>
                  <span className="ml-auto text-[10px] bg-[#f8f6f2] text-gray-500 px-2 py-0.5 rounded" data-editor-field="propertyType">{String(p.propertyType ?? "")}</span>
                </div>
                <h3 className="font-bold text-[#1a2332] text-lg leading-tight mb-1 group-hover:text-[#c9a96e] transition-colors" data-editor-field="title">{String(p.title ?? "")}</h3>
                <p className="text-gray-500 text-sm mb-4" data-editor-field="subtitle">{String(p.subtitle ?? "")}</p>

                <div className="flex items-center gap-5 text-xs text-gray-500 py-4 border-t border-gray-100 mb-4">
                  <span className="flex items-center gap-1.5"><Bed className="w-4 h-4 text-[#c9a96e]" /> <span data-editor-field="beds">{String(p.beds ?? "")}</span> Beds</span>
                  <span className="flex items-center gap-1.5"><Bath className="w-4 h-4 text-[#c9a96e]" /> <span data-editor-field="baths">{String(p.baths ?? "")}</span> Baths</span>
                  <span className="flex items-center gap-1.5"><Square className="w-4 h-4 text-[#c9a96e]" /> <span data-editor-field="area">{String(p.area ?? "")}</span></span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#c9a96e] font-bold text-xl" data-editor-field="price">{String(p.price ?? "")}</span>
                  <span className="flex items-center gap-1 text-[#1a2332] text-xs font-semibold hover:text-[#c9a96e] group-hover:gap-2 transition-all">
                    View details <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href={String(data.viewAllHref ?? "#")}
            className="inline-flex items-center gap-2 border border-[#1a2332] text-[#1a2332] hover:bg-[#1a2332] hover:text-white px-8 py-3.5 rounded-xl font-semibold transition-all duration-300">
            View All Properties <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
