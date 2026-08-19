import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { SectionProps } from "../../../types/section"

export default function RealEstateSitemapLinks3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const groups = Array.isArray(data.groups) ? data.groups : []

  return (
    <section className="py-20 bg-white" data-editor-section-label="sitemapLinks" data-editor-fields="groups">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" data-box-layout-grid="grid">
          {groups.map((group: any, i: number) => {
            const links = Array.isArray(group.links) ? group.links : []
            return (
              <div key={i}>
                <h3 className="font-bold text-[#1a2332] text-sm uppercase tracking-wider mb-3" data-editor-field="title">{String(group.title ?? "")}</h3>
                <div className="w-8 h-[2px] bg-[#c9a96e] mb-5" />
                <ul className="space-y-3" data-box-layout-grid="grid">
                  {links.map((link: any, j: number) => (
                    <li key={j}>
                      <Link href={String(link.href ?? "#")}
                        className="flex items-center gap-2 text-gray-500 hover:text-[#c9a96e] text-sm transition-colors">
                        <ChevronRight className="w-3.5 h-3.5 text-[#c9a96e]" /> <span data-editor-field="label">{String(link.label ?? "")}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
