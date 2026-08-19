import { SectionProps } from "../../../types/section"

export default function RealEstateCompanyValues3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const values = Array.isArray(data.values) ? data.values : []

  return (
    <section className="py-20 bg-[#f8f6f2]" data-editor-section-label="companyValues" data-editor-fields="pretitle title values">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-14">
          <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332]" data-editor-field="title">{String(data.title ?? "")}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-box-layout-grid="grid">
          {values.map((v: any, i: number) => (
            <div key={i}
              className="flex items-start gap-5 bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-md hover:border-[#c9a96e]/30 transition-all group">
              <div className="w-10 h-10 rounded-lg bg-[#c9a96e] flex items-center justify-center text-white font-bold text-lg shrink-0 group-hover:scale-110 transition-transform">
                {i + 1}
              </div>
              <div>
                <h3 className="font-bold text-[#1a2332] mb-2" data-editor-field="title">{String(v.title ?? "")}</h3>
                <p className="text-gray-500 text-sm leading-relaxed" data-editor-field="desc">{String(v.desc ?? "")}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
