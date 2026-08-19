import Link from "next/link"
import { Building2, ArrowRight } from "lucide-react"
import { SectionProps } from "../../../types/section"

export default function RealEstateCities3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const cities = Array.isArray(data.cities) ? data.cities : []

  return (
    <section className="py-20 bg-[#f8f6f2]" data-editor-section-label="cities" data-editor-fields="pretitle title desc cities">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-14">
          <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332] mb-4" data-editor-field="title">{String(data.title ?? "")}</h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm" data-editor-field="desc">{String(data.desc ?? "")}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5" data-box-layout-grid="grid">
          {cities.map((city: any) => (
            <Link key={city.name} href={String(city.href ?? "#")}
              className="group relative rounded-2xl overflow-hidden h-52 block">
              <img src={String(city.image ?? "")} alt={String(city.name ?? "")}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                data-editor-media="image" data-editor-media-type="image" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f1923]/80 via-[#0f1923]/30 to-transparent" />
              
              {/* Hover border glow */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[#c9a96e]/60 transition-all duration-300" />

              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-bold text-xl" data-editor-field="name">{String(city.name ?? "")}</h3>
                    <div className="flex items-center gap-1.5 text-gray-300 text-xs mt-1">
                      <Building2 className="w-3.5 h-3.5 text-[#c9a96e]" />
                      <span data-editor-field="properties">{String(city.properties ?? "")}</span> properties
                    </div>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#c9a96e] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
