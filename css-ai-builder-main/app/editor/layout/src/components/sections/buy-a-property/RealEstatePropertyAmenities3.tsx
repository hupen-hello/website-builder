import { CheckCircle2 } from "lucide-react"
import { SectionProps } from "../../../types/section"

export default function RealEstatePropertyAmenities3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const amenities = Array.isArray(data.amenities) ? data.amenities : []

  return (
    <section className="py-16 bg-[#f8f6f2]" data-editor-section-label="propertyAmenities" data-editor-fields="title amenities">
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-2xl font-bold text-[#1a2332] mb-8" data-editor-field="title">{String(data.title ?? "Amenities")}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4" data-box-layout-grid="grid">
          {amenities.map((amenity: any, i: number) => (
            <div key={i} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3.5 border border-gray-100 hover:border-[#c9a96e]/40 transition-colors">
              <CheckCircle2 className="w-4 h-4 text-[#c9a96e] shrink-0" />
              <span className="text-sm font-medium text-[#1a2332]" data-editor-field="amenity">{String(amenity ?? "")}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
