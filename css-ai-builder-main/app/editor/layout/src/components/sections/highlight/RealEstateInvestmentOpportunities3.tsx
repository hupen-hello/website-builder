import Link from "next/link"
import { TrendingUp, Rocket, Building2, ArrowRight } from "lucide-react"
import { SectionProps } from "../../../types/section"

const iconMap: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp className="w-8 h-8" />,
  Rocket: <Rocket className="w-8 h-8" />,
  Building2: <Building2 className="w-8 h-8" />,
}

export default function RealEstateInvestmentOpportunities3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const opportunities = Array.isArray(data.opportunities) ? data.opportunities : []

  return (
    <section className="py-20 bg-[#1a2332] text-white" data-editor-section-label="investmentOpportunities" data-editor-fields="pretitle title desc cta opportunities">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-14">
          <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" data-editor-field="title">{String(data.title ?? "")}</h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm" data-editor-field="desc">{String(data.desc ?? "")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-12" data-box-layout-grid="grid">
          {opportunities.map((opp: any, i: number) => (
            <div key={i} className="group bg-[#1e2d3d] rounded-2xl p-8 hover:bg-[#c9a96e] transition-all duration-300 cursor-pointer">
              <div className="w-16 h-16 rounded-2xl bg-[#c9a96e]/10 group-hover:bg-white/20 flex items-center justify-center text-[#c9a96e] group-hover:text-white mb-6 transition-all">
                {iconMap[opp.icon] ?? <TrendingUp className="w-8 h-8" />}
              </div>
              <h3 className="font-bold text-white text-xl mb-3" data-editor-field="title">{String(opp.title ?? "")}</h3>
              <p className="text-gray-400 group-hover:text-white/80 text-sm leading-relaxed mb-6 transition-colors" data-editor-field="desc">{String(opp.desc ?? "")}</p>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#c9a96e]/10 group-hover:bg-white/20 text-[#c9a96e] group-hover:text-white text-sm font-bold transition-all" data-editor-field="roi">
                {String(opp.roi ?? "")}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href={String(data.cta?.href ?? "#")}
            className="inline-flex items-center gap-2 bg-[#c9a96e] hover:bg-[#b8966a] text-white px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-[#c9a96e]/25">
            <span data-editor-field="cta.label">{String(data.cta?.label ?? "")}</span> <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
