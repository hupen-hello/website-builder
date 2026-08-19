import Link from "next/link"
import { CheckCircle2, ArrowRight } from "lucide-react"
import { SectionProps } from "../../../types/section"

export default function RealEstateHighlight3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const points = Array.isArray(data.points) ? data.points : []

  return (
    <section className="py-20 bg-white overflow-hidden" data-editor-section-label="highlight" data-editor-fields="pretitle title desc image imageAlt points button">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden h-[420px] lg:h-[520px] shadow-2xl">
              <img src={String(data.image ?? "")} alt={String(data.imageAlt ?? "")}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                data-editor-media="image" data-editor-media-type="image" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f1923]/30 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#c9a96e] text-white rounded-2xl p-6 shadow-xl">
              <div className="text-4xl font-bold">12+</div>
              <div className="text-sm font-medium text-white/80">Years of NCR expertise</div>
            </div>
          </div>

          {/* Content side */}
          <div className="order-1 lg:order-2">
            <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332] mb-5 leading-tight" data-editor-field="title">{String(data.title ?? "")}</h2>
            <p className="text-gray-600 leading-relaxed mb-8" data-editor-field="desc">{String(data.desc ?? "")}</p>

            <ul className="space-y-4 mb-10" data-box-layout-grid="grid">
              {points.map((point: any, i: number) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#c9a96e] shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm font-medium" data-editor-field="point">{String(point ?? "")}</span>
                </li>
              ))}
            </ul>

            <Link href={String(data.button?.href ?? "#")}
              className="inline-flex items-center gap-2 bg-[#1a2332] hover:bg-[#c9a96e] text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 group">
              <span data-editor-field="button.label">{String(data.button?.label ?? "")}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
