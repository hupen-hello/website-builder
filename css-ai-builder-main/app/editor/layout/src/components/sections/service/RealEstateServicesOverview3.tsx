import { Home, Key, BarChart2, FileCheck, CreditCard, Building2 } from "lucide-react"
import { SectionProps } from "../../../types/section"

const iconMap: Record<string, React.ReactNode> = {
  Home: <Home className="w-7 h-7" />,
  Key: <Key className="w-7 h-7" />,
  BarChart2: <BarChart2 className="w-7 h-7" />,
  FileCheck: <FileCheck className="w-7 h-7" />,
  CreditCard: <CreditCard className="w-7 h-7" />,
  Building2: <Building2 className="w-7 h-7" />,
}

export default function RealEstateServicesOverview3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const items = Array.isArray(data.items) ? data.items : []

  return (
    <section className="py-20 bg-white" data-editor-section-label="servicesOverview" data-editor-fields="pretitle title desc items">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-14">
          <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332]" data-editor-field="title">{String(data.title ?? "")}</h2>
          <p className="text-gray-500 mt-3 text-sm max-w-xl mx-auto" data-editor-field="desc">{String(data.desc ?? "")}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7" data-box-layout-grid="grid">
          {items.map((service: any, i: number) => (
            <div key={i} className="group bg-[#f8f6f2] rounded-2xl p-8 hover:bg-[#1a2332] transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-[#c9a96e]/10 group-hover:bg-[#c9a96e]/20 flex items-center justify-center text-[#c9a96e] mb-6 transition-all">
                {iconMap[service.icon] ?? <Home className="w-7 h-7" />}
              </div>
              <h3 className="font-bold text-[#1a2332] group-hover:text-white text-xl mb-3 transition-colors" data-editor-field="title">{String(service.title ?? "")}</h3>
              <p className="text-gray-500 group-hover:text-gray-400 text-sm leading-relaxed transition-colors" data-editor-field="desc">{String(service.desc ?? "")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
