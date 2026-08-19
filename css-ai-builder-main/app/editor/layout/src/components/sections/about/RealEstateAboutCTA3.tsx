import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SectionProps } from "../../../types/section"

export default function RealEstateAboutCTA3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
return (
    <section 
      className="py-20 bg-[#f8f6f2]"
      data-editor-section-label="aboutCTA"
      data-editor-fields="title desc button button2"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="bg-[#1a2332] rounded-3xl p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-3" data-editor-field="title">{String(data.title ?? "")}</h2>
            <p className="text-gray-400 text-sm" data-editor-field="desc">{String(data.desc ?? "")}</p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <Link href={String(data.button?.href ?? "#")}
              className="inline-flex items-center gap-2 bg-[#c9a96e] hover:bg-[#b8966a] text-white px-7 py-3.5 rounded-xl font-semibold transition-all"
              data-editor-field="button.label">
              {String(data.button?.label ?? "")} <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href={String(data.button2?.href ?? "#")}
              className="inline-flex items-center gap-2 border border-white/20 text-white hover:bg-white/10 px-7 py-3.5 rounded-xl font-semibold transition-all"
              data-editor-field="button2.label">
              {String(data.button2?.label ?? "")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
