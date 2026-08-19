import { SectionProps } from "../../../types/section"

export default function RealEstateAboutStats3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const stats = Array.isArray(data) ? data : []
  return (
    <section className="py-16 bg-[#1a2332]" data-editor-section-label="aboutStats" data-editor-fields="value label">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8" data-box-layout-grid="grid">
          {stats.map((stat: any, i: number) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#c9a96e] mb-2" data-editor-field="value">{String(stat.value ?? "")}</div>
              <div className="text-gray-400 text-sm font-medium" data-editor-field="label">{String(stat.label ?? "")}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
