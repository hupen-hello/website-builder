import Link from "next/link"
import { MapPin, Briefcase, Clock, ArrowRight } from "lucide-react"
import { SectionProps } from "../../../types/section"

export default function RealEstateCareerJobs3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const positions = Array.isArray(data.positions) ? data.positions : []

  return (
    <section className="py-20 bg-[#f8f6f2]" data-editor-section-label="careerJobs" data-editor-fields="pretitle title desc contactHref positions">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-14">
          <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332]" data-editor-field="title">{String(data.title ?? "")}</h2>
          <p className="text-gray-500 mt-3 text-sm" data-editor-field="desc">{String(data.desc ?? "")}</p>
        </div>
        <div className="space-y-4" data-box-layout-grid="grid">
          {positions.map((pos: any, i: number) => (
            <div key={i} className="bg-white rounded-2xl p-7 border border-gray-100 hover:border-[#c9a96e]/40 hover:shadow-md transition-all group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-[#1a2332] text-lg mb-2 group-hover:text-[#c9a96e] transition-colors" data-editor-field="title">{String(pos.title ?? "")}</h3>
                  <p className="text-gray-500 text-sm mb-4" data-editor-field="desc">{String(pos.desc ?? "")}</p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#c9a96e]" /><span data-editor-field="location">{String(pos.location ?? "")}</span></span>
                    <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5 text-[#c9a96e]" /><span data-editor-field="type">{String(pos.type ?? "")}</span></span>
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#c9a96e]" /><span data-editor-field="experience">{String(pos.experience ?? "")}</span></span>
                  </div>
                </div>
                <Link href={String(data.contactHref ?? "#")}
                  className="shrink-0 inline-flex items-center gap-2 bg-[#1a2332] hover:bg-[#c9a96e] text-white px-6 py-3 rounded-xl text-sm font-semibold transition-all">
                  Apply Now <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
