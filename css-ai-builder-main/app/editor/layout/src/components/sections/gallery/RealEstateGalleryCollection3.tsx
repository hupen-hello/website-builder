"use client"

import { useState } from "react"
import { SectionProps } from "../../../types/section"

export default function RealEstateGalleryCollection3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const categories = Array.isArray(data.categories) ? data.categories : []
  const images = Array.isArray(data.images) ? data.images : []
  
  const [activeCategory, setActiveCategory] = useState(categories.length > 0 ? categories[0] : "All")
  const [lightbox, setLightbox] = useState<string | null>(null)

  const filtered = activeCategory === "All"
    ? images
    : images.filter((img: any) => img.category === activeCategory)

  return (
    <section className="py-20 bg-white" data-editor-section-label="gallery" data-editor-fields="pretitle title desc categories images">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332]" data-editor-field="title">{String(data.title ?? "")}</h2>
          <p className="text-gray-500 mt-3 text-sm max-w-xl mx-auto" data-editor-field="desc">{String(data.desc ?? "")}</p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((cat: string) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat ? "bg-[#c9a96e] text-white" : "bg-[#f8f6f2] text-gray-600 hover:bg-[#c9a96e]/10"
              }`}>{cat}</button>
          ))}
        </div>

        {/* Masonry-style grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4" data-box-layout-grid="grid">
          {filtered.map((img: any, i: number) => (
            <button key={i} onClick={() => setLightbox(img.src)}
              className="w-full break-inside-avoid rounded-xl overflow-hidden group relative block">
              <img src={String(img.src ?? "")} alt={String(img.alt ?? "")}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500" 
                data-editor-media="image" data-editor-media-type="image" />
              <div className="absolute inset-0 bg-[#0f1923]/0 group-hover:bg-[#0f1923]/40 transition-all flex items-end p-3">
                <span className="text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity bg-[#c9a96e] px-3 py-1.5 rounded-full" data-editor-field="category">
                  {String(img.category ?? "")}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="Gallery" className="max-w-full max-h-full rounded-xl object-contain" />
          <button className="absolute top-4 right-4 text-white text-2xl font-bold hover:text-[#c9a96e]" onClick={() => setLightbox(null)}>×</button>
        </div>
      )}
    </section>
  )
}
