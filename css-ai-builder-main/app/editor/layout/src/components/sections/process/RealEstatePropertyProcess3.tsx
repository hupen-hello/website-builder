import { SectionProps } from "../../../types/section"

export default function RealEstatePropertyProcess3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const steps = Array.isArray(data.steps) ? data.steps : []

  return (
    <section className="py-20 bg-[#1a2332] text-white overflow-hidden" data-editor-section-label="propertyProcess" data-editor-fields="pretitle title desc steps">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" data-editor-field="title">{String(data.title ?? "")}</h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm" data-editor-field="desc">{String(data.desc ?? "")}</p>
        </div>

        {/* Steps with connecting line */}
        <div className="relative">
          {/* Horizontal connector line (desktop) */}
          <div className="hidden md:block absolute top-10 left-[8.33%] right-[8.33%] h-[2px] bg-white/10 z-0">
            <div className="h-full w-full bg-gradient-to-r from-[#c9a96e]/20 via-[#c9a96e]/60 to-[#c9a96e]/20" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8 relative z-10" data-box-layout-grid="grid">
            {steps.map((step: any, i: number) => (
              <div key={i} className="flex flex-col items-center text-center group">
                {/* Number circle */}
                <div className={`w-20 h-20 rounded-full flex flex-col items-center justify-center mb-5 border-2 transition-all duration-300 group-hover:scale-110 ${
                  i === 0
                    ? "bg-[#c9a96e] border-[#c9a96e] text-white"
                    : "bg-[#1e2d3d] border-white/10 text-white group-hover:border-[#c9a96e]/60"
                }`}>
                  <span className="text-[10px] font-bold text-[#c9a96e] group-hover:text-[#c9a96e] mb-0.5" data-editor-field="step">{String(step.step ?? "")}</span>
                </div>
                <h3 className="font-bold text-white text-sm mb-2 leading-tight" data-editor-field="title">{String(step.title ?? "")}</h3>
                <p className="text-gray-500 text-xs leading-relaxed" data-editor-field="desc">{String(step.desc ?? "")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
