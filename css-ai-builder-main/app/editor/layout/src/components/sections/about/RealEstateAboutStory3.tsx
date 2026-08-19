import { CheckCircle2 } from "lucide-react"
import { SectionProps } from "../../../types/section"

export default function RealEstateAboutStory3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const values = Array.isArray(data.values) ? data.values : []
  
  return (
    <section className="py-20 bg-white" data-editor-section-label="aboutStory" data-editor-fields="pretitle title desc desc2 image imageAlt values">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden h-[460px] shadow-2xl">
              <img src={String(data.image ?? "")} alt={String(data.imageAlt ?? "")}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                data-editor-media="image" data-editor-media-type="image" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#1a2332] text-white rounded-2xl p-6 shadow-xl">
              <div className="text-4xl font-bold text-[#c9a96e]">2012</div>
              <div className="text-sm text-gray-400 mt-1">Founded in Gurugram</div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332] mb-5 leading-tight" data-editor-field="title">{String(data.title ?? "")}</h2>
            <p className="text-gray-600 leading-relaxed mb-5" data-editor-field="desc">{String(data.desc ?? "")}</p>
            <p className="text-gray-600 leading-relaxed mb-10" data-editor-field="desc2">{String(data.desc2 ?? "")}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" data-box-layout-grid="grid">
              {values.map((v: any, i: number) => (
                <div key={i} className="bg-[#f8f6f2] rounded-xl p-5">
                  <div className="w-8 h-8 bg-[#c9a96e]/10 rounded-lg flex items-center justify-center mb-3">
                    <CheckCircle2 className="w-4 h-4 text-[#c9a96e]" />
                  </div>
                  <h3 className="font-bold text-[#1a2332] text-sm mb-1.5" data-editor-field="title">{String(v.title ?? "")}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed" data-editor-field="desc">{String(v.desc ?? "")}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
