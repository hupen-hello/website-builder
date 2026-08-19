"use client"

import { useState } from "react"
import Link from "next/link"
import { MapPin, Bed, Bath, Square, Tag, ChevronLeft, ChevronRight, Phone } from "lucide-react"
import { SectionProps } from "../../../types/section"

export default function RealEstatePropertyOverview3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const property = data.property || data || {}
  const gallery = Array.isArray(property.gallery) ? property.gallery : []
  const [activeImg, setActiveImg] = useState(0)

  return (
    <section className="py-20 bg-white" data-editor-section-label="propertyOverview" data-editor-fields="property">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Gallery */}
            <div className="relative rounded-2xl overflow-hidden h-80 md:h-[440px] mb-4">
              <img src={String(gallery[activeImg] || property.image || "")} alt={String(property.title ?? "")}
                className="w-full h-full object-cover" data-editor-media="image" data-editor-media-type="image" />
              <div className={`absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${property.category === "For Sale" ? "bg-[#1a2332]" : "bg-[#c9a96e]"} text-white`}>
                <Tag className="w-3 h-3" /> <span data-editor-field="property.category">{String(property.category ?? "")}</span>
              </div>
            </div>
            {gallery.length > 1 && (
              <div className="flex gap-3 mb-8" data-box-layout-grid="grid">
                {gallery.map((img: any, i: number) => (
                  <button key={i} onClick={() => setActiveImg(i)}
                    className={`rounded-xl overflow-hidden h-20 w-28 border-2 transition-all shrink-0 ${activeImg === i ? "border-[#c9a96e]" : "border-transparent"}`}>
                    <img src={String(img ?? "")} alt="" className="w-full h-full object-cover" data-editor-media="image" data-editor-media-type="image" />
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-[#1a2332] mb-2" data-editor-field="property.title">{String(property.title ?? "")}</h1>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <MapPin className="w-4 h-4 text-[#c9a96e]" /> <span data-editor-field="property.location">{String(property.location ?? "")}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-[#c9a96e]" data-editor-field="property.price">{String(property.price ?? "")}</div>
                <div className="text-xs text-gray-400 mt-1" data-editor-field="property.statusText">{String(property.statusText ?? "")}</div>
              </div>
            </div>

            <div className="flex items-center gap-8 py-5 border-t border-b border-gray-100 mb-8">
              <div className="flex items-center gap-2 text-sm text-gray-600"><Bed className="w-5 h-5 text-[#c9a96e]" /> <span data-editor-field="property.beds">{String(property.beds ?? "")}</span> Beds</div>
              <div className="flex items-center gap-2 text-sm text-gray-600"><Bath className="w-5 h-5 text-[#c9a96e]" /> <span data-editor-field="property.baths">{String(property.baths ?? "")}</span> Baths</div>
              <div className="flex items-center gap-2 text-sm text-gray-600"><Square className="w-5 h-5 text-[#c9a96e]" /> <span data-editor-field="property.area">{String(property.area ?? "")}</span></div>
              <div className="flex items-center gap-2 text-sm text-gray-600"><ChevronLeft className="w-5 h-5 text-[#c9a96e]" /><ChevronRight className="w-5 h-5 text-[#c9a96e] -ml-4" /> <span data-editor-field="property.parking">{String(property.parking ?? "")}</span> Parking</div>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-bold text-[#1a2332] mb-4">About this property</h2>
              <p className="text-gray-600 leading-relaxed" data-editor-field="property.description">{String(property.description ?? "")}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { label: "Developer", value: property.developer, field: "property.developer" },
                { label: "Property Type", value: property.propertyType, field: "property.propertyType" },
                { label: "Possession", value: property.possession, field: "property.possession" },
                { label: "Bedrooms", value: `${property.beds} BHK`, field: "property.beds" },
                { label: "Area", value: property.area, field: "property.area" },
                { label: "Parking", value: `${property.parking} slots`, field: "property.parking" },
              ].map((info, i) => (
                <div key={i} className="bg-[#f8f6f2] rounded-xl p-4">
                  <div className="text-xs text-gray-400 mb-1">{info.label}</div>
                  <div className="font-semibold text-[#1a2332] text-sm" data-editor-field={info.field}>{String(info.value ?? "")}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[#1a2332] rounded-2xl p-7 text-white sticky top-24">
              <h3 className="font-bold text-lg mb-2">Interested in this property?</h3>
              <p className="text-gray-400 text-sm mb-6">Book a site visit or speak with an advisor today.</p>
              <Link href="/realstate/template1/contact"
                className="flex items-center justify-center gap-2 w-full bg-[#c9a96e] hover:bg-[#b8966a] text-white py-3.5 rounded-xl font-semibold text-sm transition-all mb-3">
                Book a Site Visit
              </Link>
              <a href="tel:+919810045210"
                className="flex items-center justify-center gap-2 w-full border border-white/20 hover:bg-white/10 text-white py-3.5 rounded-xl font-semibold text-sm transition-all">
                <Phone className="w-4 h-4" /> Call an Advisor
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
