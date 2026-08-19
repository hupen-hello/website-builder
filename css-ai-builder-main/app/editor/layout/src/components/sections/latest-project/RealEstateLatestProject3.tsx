import Link from "next/link"
import { MapPin, ArrowRight, Building2 } from "lucide-react"
import { SectionProps } from "../../../types/section"

const statusColors: Record<string, string> = {
  "New Launch": "bg-emerald-100 text-emerald-700",
  "Under Construction": "bg-amber-100 text-amber-700",
  "Ready to Move": "bg-blue-100 text-blue-700",
}

export default function RealEstateLatestProject3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const projects = Array.isArray(data.projects) ? data.projects : []

  return (
    <section className="py-20 bg-white" data-editor-section-label="latestProjects" data-editor-fields="pretitle title desc viewAllHref projects">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-2" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332]" data-editor-field="title">{String(data.title ?? "")}</h2>
            <p className="text-gray-500 mt-2 text-sm max-w-xl" data-editor-field="desc">{String(data.desc ?? "")}</p>
          </div>
          <Link href={String(data.viewAllHref ?? "#")}
            className="hidden md:flex items-center gap-2 text-sm font-semibold text-[#c9a96e] hover:text-[#1a2332] transition-colors">
            View all projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7" data-box-layout-grid="grid">
          {projects.map((project: any) => (
            <Link key={project.slug} href={`/realstate/template1/projects`}
              className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 block">
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img src={String(project.image ?? "")} alt={String(project.alt ?? "")}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  data-editor-media="image" data-editor-media-type="image" />
                <div className={`absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded-full ${statusColors[project.status] || "bg-gray-100 text-gray-700"}`}>
                  <span data-editor-field="status">{String(project.status ?? "")}</span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-[#c9a96e]" />
                  <span data-editor-field="location">{String(project.location ?? "")}</span>
                </div>
                <h3 className="font-bold text-[#1a2332] text-lg mb-1 group-hover:text-[#c9a96e] transition-colors" data-editor-field="title">{String(project.title ?? "")}</h3>

                <div className="flex items-center gap-2 mb-4">
                  <Building2 className="w-3.5 h-3.5 text-gray-400" />
                  <span className="text-xs text-gray-500"><span data-editor-field="developer">{String(project.developer ?? "")}</span> · <span data-editor-field="type">{String(project.type ?? "")}</span></span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wide">Starting from</p>
                    <p className="text-[#c9a96e] font-bold text-base" data-editor-field="price">{String(project.price ?? "")}</p>
                  </div>
                  <span className="text-xs text-gray-400" data-editor-field="units">{String(project.units ?? "")}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10 md:hidden">
          <Link href={String(data.viewAllHref ?? "#")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#c9a96e]">
            View all projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
