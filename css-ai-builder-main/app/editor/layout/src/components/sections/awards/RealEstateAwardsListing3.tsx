import { SectionProps } from "../../../types/section"

export default function RealEstateAwardsListing3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const items = Array.isArray(data.items) ? data.items : []

  return (
    <section className="py-20 bg-white" data-editor-section-label="awardsListing" data-editor-fields="pretitle title desc items">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-14">
          <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332]" data-editor-field="title">{String(data.title ?? "")}</h2>
          <p className="text-gray-500 mt-3 text-sm max-w-2xl mx-auto" data-editor-field="desc">{String(data.desc ?? "")}</p>
        </div>

        <div className="space-y-8" data-box-layout-grid="grid">
          {items.map((award: any, i: number) => (
            <div key={i} className={`flex flex-col md:flex-row gap-8 items-center rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all ${i % 2 === 0 ? "" : "md:flex-row-reverse"}`}>
              <div className="md:w-1/3 h-56 shrink-0 overflow-hidden relative w-full">
                <img src={String(award.image ?? "")} alt={String(award.title ?? "")}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  data-editor-media="image" data-editor-media-type="image" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1923]/50 to-transparent" />
                <div className="absolute bottom-4 left-4 bg-[#c9a96e] text-white text-xs font-bold px-3 py-1.5 rounded-full" data-editor-field="year">
                  {String(award.year ?? "")}
                </div>
              </div>
              <div className="flex-1 px-8 py-6">
                <h3 className="text-2xl font-bold text-[#1a2332] mb-2" data-editor-field="title">{String(award.title ?? "")}</h3>
                <p className="text-[#c9a96e] font-semibold text-sm mb-4" data-editor-field="body">{String(award.body ?? "")}</p>
                <p className="text-gray-600 text-sm leading-relaxed" data-editor-field="desc">{String(award.desc ?? "")}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
