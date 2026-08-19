import Link from "next/link"
import { Calendar, User, ArrowRight, Clock } from "lucide-react"
import { SectionProps } from "../../../types/section"

export default function RealEstateBlog3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const items = Array.isArray(data.items) ? data.items : []
  const firstItem = items.length > 0 ? items[0] : null
  const otherItems = items.length > 1 ? items.slice(1) : []

  return (
    <section className="py-20 bg-white" data-editor-section-label="blog" data-editor-fields="pretitle title desc viewAllHref items">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-2" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332]" data-editor-field="title">{String(data.title ?? "")}</h2>
            <p className="text-gray-500 mt-2 text-sm" data-editor-field="desc">{String(data.desc ?? "")}</p>
          </div>
          <Link href={String(data.viewAllHref ?? "#")}
            className="hidden md:flex items-center gap-2 text-sm font-semibold text-[#c9a96e] hover:text-[#1a2332] transition-colors">
            View all posts <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7" data-box-layout-grid="grid">
          {/* Featured post */}
          {firstItem && (
            <Link href={`/realstate/template1/blog/${firstItem.slug}`}
              className="group md:col-span-1 bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 block">
              <div className="relative h-64 overflow-hidden">
                <img src={String(firstItem.image ?? "")} alt={String(firstItem.title ?? "")}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  data-editor-media="image" data-editor-media-type="image" />
                <div className="absolute top-4 left-4 bg-[#c9a96e] text-white text-xs font-bold px-3 py-1.5 rounded-full" data-editor-field="category">
                  {String(firstItem.category ?? "")}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /><span data-editor-field="date">{String(firstItem.date ?? "")}</span></span>
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /><span data-editor-field="readTime">{String(firstItem.readTime ?? "")}</span></span>
                </div>
                <h3 className="font-bold text-[#1a2332] text-lg leading-tight mb-3 group-hover:text-[#c9a96e] transition-colors" data-editor-field="title">{String(firstItem.title ?? "")}</h3>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-3" data-editor-field="excerpt">{String(firstItem.excerpt ?? "")}</p>
                <div className="flex items-center gap-1.5 text-[#c9a96e] text-xs font-bold mt-4">
                  Read more <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          )}

          {/* Rest */}
          <div className="md:col-span-2 grid grid-cols-1 gap-7">
            {otherItems.map((post: any) => (
              <Link key={post.slug} href={`/realstate/template1/blog/${post.slug}`}
                className="group flex gap-5 bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 p-5">
                <div className="relative w-32 h-28 shrink-0 rounded-xl overflow-hidden">
                  <img src={String(post.image ?? "")} alt={String(post.title ?? "")}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    data-editor-media="image" data-editor-media-type="image" />
                </div>
                <div className="flex-1">
                  <div className="inline-block bg-[#f8f6f2] text-[#c9a96e] text-xs font-bold px-2.5 py-1 rounded mb-2" data-editor-field="category">{String(post.category ?? "")}</div>
                  <h3 className="font-bold text-[#1a2332] text-base leading-tight mb-2 group-hover:text-[#c9a96e] transition-colors" data-editor-field="title">{String(post.title ?? "")}</h3>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /><span data-editor-field="date">{String(post.date ?? "")}</span></span>
                    <span className="flex items-center gap-1"><User className="w-3 h-3" /><span data-editor-field="author">{String(post.author ?? "")}</span></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
