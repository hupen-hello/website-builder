import { Eye, Heart, Layers } from "lucide-react"
import { SectionProps } from "../../../types/section"

const iconMap: Record<string, React.ReactNode> = {
  Eye: <Eye className="w-8 h-8" />,
  Heart: <Heart className="w-8 h-8" />,
  Layers: <Layers className="w-8 h-8" />,
}

export default function RealEstateMissionPillars3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const pillars = Array.isArray(data.pillars) ? data.pillars : []

  return (
    <section className="py-20 bg-white" data-editor-section-label="missionPillars" data-editor-fields="pretitle title desc pillars">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-14">
          <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332]" data-editor-field="title">{String(data.title ?? "")}</h2>
          <p className="text-gray-500 mt-3 text-sm max-w-xl mx-auto" data-editor-field="desc">{String(data.desc ?? "")}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-box-layout-grid="grid">
          {pillars.map((pillar: any, i: number) => (
            <div key={i} className="relative group bg-[#f8f6f2] rounded-2xl p-10 text-center hover:bg-[#1a2332] transition-all duration-300 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#c9a96e] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              <div className="w-16 h-16 rounded-2xl bg-[#c9a96e]/10 group-hover:bg-[#c9a96e]/20 flex items-center justify-center text-[#c9a96e] mx-auto mb-6 group-hover:scale-110 transition-transform">
                {iconMap[pillar.icon] ?? <Eye className="w-8 h-8" />}
              </div>
              <h3 className="font-bold text-[#1a2332] group-hover:text-white text-xl mb-3 transition-colors" data-editor-field="title">{String(pillar.title ?? "")}</h3>
              <p className="text-gray-500 group-hover:text-gray-400 text-sm leading-relaxed transition-colors" data-editor-field="desc">{String(pillar.desc ?? "")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
