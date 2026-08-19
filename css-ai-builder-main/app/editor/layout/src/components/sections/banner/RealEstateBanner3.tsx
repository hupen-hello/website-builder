"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Search, MapPin, Home, IndianRupee } from "lucide-react"
import { SectionProps } from "../../../types/section"

export default function RealEstateBanner3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const [currentSlide, setCurrentSlide] = useState(0)
  const tabs = data.smartSearch?.tabs && Array.isArray(data.smartSearch.tabs) ? data.smartSearch.tabs : []
  const [activeTab, setActiveTab] = useState(tabs.length > 0 ? tabs[0].value : "")
  const [isAnimating, setIsAnimating] = useState(false)

  const slides = Array.isArray(data.slides) ? data.slides : []

  const goToSlide = useCallback((index: number) => {
    if (isAnimating || slides.length === 0) return
    setIsAnimating(true)
    setCurrentSlide(index)
    setTimeout(() => setIsAnimating(false), 700)
  }, [isAnimating, slides.length])

  const nextSlide = useCallback(() => {
    if (slides.length > 0) {
      goToSlide((currentSlide + 1) % slides.length)
    }
  }, [currentSlide, goToSlide, slides.length])

  useEffect(() => {
    const timer = setInterval(nextSlide, 5500)
    return () => clearInterval(timer)
  }, [nextSlide])

  return (
    <section className="relative h-[92vh] min-h-[640px] overflow-hidden" data-editor-section-label="banner" data-editor-fields="pretitle slides smartSearch buttons">
      {/* Slides */}
      {slides.map((slide: any, i: number) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${i === currentSlide ? "opacity-100" : "opacity-0"}`}>
          <img src={String(slide.image ?? "")} alt={String(slide.alt ?? "")}
            className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform duration-[8000ms]"
            data-editor-media="image" data-editor-media-type="image" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f1923]/85 via-[#0f1923]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f1923]/40 to-transparent" />
        </div>
      ))}

      {/* Gold bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#c9a96e] via-[#e8c98a] to-[#c9a96e] z-20" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center container mx-auto px-4 max-w-7xl">
        <div className="max-w-2xl text-white">
          <p className="inline-flex items-center gap-2 bg-[#c9a96e]/20 border border-[#c9a96e]/40 text-[#c9a96e] text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a96e] animate-pulse" />
            <span data-editor-field="pretitle">{String(data.pretitle ?? "")}</span>
          </p>

          {slides.map((slide: any, i: number) => (
            <div key={i}
              className={`transition-all duration-700 ${i === currentSlide ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 absolute"}`}>
              {i === currentSlide && (
                <>
                  <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5" data-editor-field="title">
                    {String(slide.title ?? "")}
                  </h1>
                  <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8 max-w-lg" data-editor-field="desc">
                    {String(slide.desc ?? "")}
                  </p>
                  <div className="flex items-center gap-4 flex-wrap">
                    {slide.button && (
                      <Link href={String(slide.button.href ?? "#")}
                        className="inline-flex items-center gap-2 bg-[#c9a96e] hover:bg-[#b8966a] text-white px-7 py-3.5 rounded-lg font-semibold transition-all hover:shadow-lg hover:shadow-[#c9a96e]/25">
                        <span data-editor-field="button.label">{String(slide.button.label ?? "")}</span>
                      </Link>
                    )}
                    <Link href="/realstate/template1/contact"
                      className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white px-7 py-3.5 rounded-lg font-semibold transition-all hover:bg-white/10">
                      Talk to an advisor
                    </Link>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Smart Search Bar */}
        <div className="absolute bottom-16 left-4 right-4 md:left-8 md:right-8 lg:left-1/2 lg:right-auto lg:-translate-x-1/2 lg:w-[780px] bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-gray-100">
            {tabs.map((tab: any) => (
              <button key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`flex-1 py-3.5 text-sm font-bold tracking-wide transition-colors ${
                  activeTab === tab.value
                    ? "text-[#c9a96e] border-b-2 border-[#c9a96e]"
                    : "text-gray-500 hover:text-[#1a2332]"
                }`}>
                {String(tab.label ?? "")}
              </button>
            ))}
          </div>
          {/* Inputs */}
          <div className="flex items-center gap-0 p-3">
            <div className="flex items-center gap-2 flex-1 px-4 border-r border-gray-100">
              <MapPin className="w-4 h-4 text-[#c9a96e] shrink-0" />
              <input type="text" placeholder={String(data.smartSearch?.locationPlaceholder ?? "")}
                className="text-sm text-[#1a2332] outline-none w-full placeholder:text-gray-400" />
            </div>
            <div className="flex items-center gap-2 flex-1 px-4 border-r border-gray-100">
              <Home className="w-4 h-4 text-[#c9a96e] shrink-0" />
              <input type="text" placeholder={String(data.smartSearch?.typePlaceholder ?? "")}
                className="text-sm text-[#1a2332] outline-none w-full placeholder:text-gray-400" />
            </div>
            <div className="flex items-center gap-2 flex-1 px-4">
              <IndianRupee className="w-4 h-4 text-[#c9a96e] shrink-0" />
              <input type="text" placeholder={String(data.smartSearch?.budgetPlaceholder ?? "")}
                className="text-sm text-[#1a2332] outline-none w-full placeholder:text-gray-400" />
            </div>
            <button className="flex items-center gap-2 bg-[#c9a96e] hover:bg-[#b8966a] text-white px-6 py-3.5 rounded-xl font-semibold text-sm transition-colors ml-2 shrink-0">
              <Search className="w-4 h-4" />
              {String(data.smartSearch?.submitLabel ?? "Search")}
            </button>
          </div>
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={() => goToSlide((currentSlide - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-[#c9a96e] hover:border-[#c9a96e] transition-all">
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => goToSlide((currentSlide + 1) % slides.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-[#c9a96e] hover:border-[#c9a96e] transition-all">
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 right-4 md:right-8 z-20 flex items-center gap-2">
        {slides.map((_: any, i: number) => (
          <button key={i} onClick={() => goToSlide(i)}
            className={`rounded-full transition-all duration-300 ${
              i === currentSlide ? "w-8 h-2.5 bg-[#c9a96e]" : "w-2.5 h-2.5 bg-white/40 hover:bg-white/70"
            }`} />
        ))}
      </div>
    </section>
  )
}
