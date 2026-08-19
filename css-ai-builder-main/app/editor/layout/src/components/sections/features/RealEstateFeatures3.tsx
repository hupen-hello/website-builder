import { MapPin, ShieldCheck, Clock, Headphones } from "lucide-react"
import { SectionProps } from "../../../types/section"

const iconMap: Record<string, React.ReactNode> = {
  MapPin: <MapPin className="w-7 h-7" />,
  ShieldCheck: <ShieldCheck className="w-7 h-7" />,
  HeadsetHelp: <Headphones className="w-7 h-7" />,
  Clock: <Clock className="w-7 h-7" />,
}

export default function RealEstateFeatures3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const features = Array.isArray(data) ? data : []
  
  return (
    <section className="bg-[#c9a96e] py-0" data-editor-section-label="features" data-editor-fields="title desc icon">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-2 lg:grid-cols-4" data-box-layout-grid="grid">
          {features.map((feature: any, i: number) => (
            <div key={i}
              className={`flex items-center gap-4 px-8 py-7 ${
                i < features.length - 1 ? "border-r border-[#b8966a]/50" : ""
              }`}>
              <div className="text-white opacity-80 shrink-0">{iconMap[feature.icon] ?? <MapPin className="w-7 h-7" />}</div>
              <div>
                <h3 className="text-white font-bold text-base leading-tight" data-editor-field="title">{String(feature.title ?? "")}</h3>
                <p className="text-white/75 text-xs mt-0.5" data-editor-field="desc">{String(feature.desc ?? "")}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
