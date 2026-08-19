import { SectionProps } from "../../../types/section"

export default function RealEstateAwards3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const items = Array.isArray(data.items) ? data.items : []

  return (
    <section className="py-20 bg-white" data-editor-section-label="awards" data-editor-fields="pretitle title desc items">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-14">
          <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332]" data-editor-field="title">{String(data.title ?? "")}</h2>
          <p className="text-gray-500 mt-3 text-sm max-w-xl mx-auto" data-editor-field="desc">{String(data.desc ?? "")}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7" data-box-layout-grid="grid">
          {items.map((award: any, i: number) => (
            <div key={i} className="group relative rounded-2xl overflow-hidden h-56 cursor-pointer">
              <img src={String(award.image ?? "")} alt={String(award.title ?? "")}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                data-editor-media="image" data-editor-media-type="image" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f1923]/90 via-[#0f1923]/50 to-[#0f1923]/10 group-hover:from-[#0f1923]/95 transition-all" />

              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="text-[#c9a96e] text-xs font-bold tracking-widest uppercase mb-2" data-editor-field="year">{String(award.year ?? "")}</span>
                <h3 className="text-white font-bold text-xl leading-tight mb-1" data-editor-field="title">{String(award.title ?? "")}</h3>
                <p className="text-gray-400 text-sm" data-editor-field="body">{String(award.body ?? "")}</p>
              </div>

              {/* Gold corner */}
              <div className="absolute top-0 right-0 w-0 h-0 border-t-[48px] border-r-[48px] border-t-transparent border-r-[#c9a96e]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
