import { SectionProps } from "../../../types/section"

// Generate initials-based logo color from name
const colorPalette = [
  "bg-blue-50 text-blue-700",
  "bg-purple-50 text-purple-700",
  "bg-green-50 text-green-700",
  "bg-orange-50 text-orange-700",
  "bg-red-50 text-red-700",
  "bg-teal-50 text-teal-700",
]

export default function RealEstateFeaturedDevelopers3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const developers = Array.isArray(data.developers) ? data.developers : []

  return (
    <section className="py-16 bg-[#f8f6f2]" data-editor-section-label="featuredDevelopers" data-editor-fields="pretitle title desc developers">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332]" data-editor-field="title">{String(data.title ?? "")}</h2>
          <p className="text-gray-500 mt-3 text-sm max-w-lg mx-auto" data-editor-field="desc">{String(data.desc ?? "")}</p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4" data-box-layout-grid="grid">
          {developers.map((dev: any, i: number) => {
            const name = String(dev.name ?? "")
            const initials = name ? name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2) : "D"
            const color = colorPalette[i % colorPalette.length]
            return (
              <div key={i}
                className="flex flex-col items-center justify-center p-5 bg-white rounded-2xl border border-gray-100 hover:border-[#c9a96e]/40 hover:shadow-md transition-all group cursor-pointer">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold ${color} mb-3 group-hover:scale-110 transition-transform`}>
                  {initials}
                </div>
                <span className="text-xs font-semibold text-gray-600 text-center leading-tight" data-editor-field="name">{name}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
