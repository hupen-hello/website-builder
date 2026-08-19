import { SectionProps } from "../../../types/section"
import { TrendingUp, GraduationCap, Users, MapPin } from "lucide-react"

const iconMap: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp className="w-6 h-6" />,
  GraduationCap: <GraduationCap className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
  MapPin: <MapPin className="w-6 h-6" />,
}

export default function RealEstateCareerBenefits3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const benefits = Array.isArray(data.benefits) ? data.benefits : []

  return (
    <section className="py-20 bg-white" data-editor-section-label="careerBenefits" data-editor-fields="pretitle title desc benefits">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-14">
          <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332]" data-editor-field="title">{String(data.title ?? "")}</h2>
          <p className="text-gray-500 mt-3 text-sm max-w-xl mx-auto" data-editor-field="desc">{String(data.desc ?? "")}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7" data-box-layout-grid="grid">
          {benefits.map((b: any, i: number) => (
            <div key={i} className="group bg-[#f8f6f2] rounded-2xl p-8 hover:bg-[#1a2332] transition-all duration-300 text-center">
              <div className="w-14 h-14 rounded-2xl bg-[#c9a96e]/10 group-hover:bg-[#c9a96e]/20 flex items-center justify-center text-[#c9a96e] mx-auto mb-5 group-hover:scale-110 transition-transform">
                {iconMap[b.icon] ?? <TrendingUp className="w-6 h-6" />}
              </div>
              <h3 className="font-bold text-[#1a2332] group-hover:text-white text-base mb-2 transition-colors" data-editor-field="title">{String(b.title ?? "")}</h3>
              <p className="text-gray-500 group-hover:text-gray-400 text-sm leading-relaxed transition-colors" data-editor-field="desc">{String(b.desc ?? "")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
