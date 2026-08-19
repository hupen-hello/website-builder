"use client"

import { useState } from "react"
import Link from "next/link"
import { Calendar, User, Clock, ArrowRight, Search, ChevronLeft, ChevronRight } from "lucide-react"
import { SectionProps } from "../../../types/section"

const POSTS_PER_PAGE = 6
const categories = ["All", "Market Update", "Buying Guide", "Investment"]

export default function RealEstateBlogListing3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const [selectedCategory, setSelectedCategory] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)
  const [search, setSearch] = useState("")

  const blogItems = Array.isArray(data) ? data : []

  const filtered = blogItems.filter((p: any) => {
    const matchCat = selectedCategory === "All" || p.category === selectedCategory
    const matchSearch = !search || String(p.title ?? "").toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE)
  const current = filtered.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE)

  return (
    <section className="py-20 bg-white" data-editor-section-label="blogItems" data-editor-fields="slug title excerpt image category date readTime author">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button key={cat} onClick={() => { setSelectedCategory(cat); setCurrentPage(1) }}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? "bg-[#c9a96e] text-white"
                    : "bg-[#f8f6f2] text-gray-600 hover:bg-[#c9a96e]/10"
                }`}>{cat}</button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Search posts..." value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
              className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-full text-sm outline-none focus:border-[#c9a96e] w-56 transition-colors" />
          </div>
        </div>

        {/* Grid */}
        {current.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7" data-box-layout-grid="grid">
            {current.map((post: any) => (
              <Link key={post.slug} href={`/realstate/template1/blog/${post.slug}`}
                className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 block">
                <div className="relative h-52 overflow-hidden">
                  <img src={String(post.image ?? "")} alt={String(post.title ?? "")}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    data-editor-media="image" data-editor-media-type="image" />
                  <div className="absolute top-4 left-4 bg-[#c9a96e] text-white text-xs font-bold px-3 py-1.5 rounded-full" data-editor-field="category">{String(post.category ?? "")}</div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /><span data-editor-field="date">{String(post.date ?? "")}</span></span>
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /><span data-editor-field="readTime">{String(post.readTime ?? "")}</span></span>
                  </div>
                  <h3 className="font-bold text-[#1a2332] text-lg leading-tight mb-3 group-hover:text-[#c9a96e] transition-colors" data-editor-field="title">{String(post.title ?? "")}</h3>
                  <p className="text-gray-500 text-sm line-clamp-2 mb-4" data-editor-field="excerpt">{String(post.excerpt ?? "")}</p>
                  <div className="flex items-center gap-1.5 text-[#c9a96e] text-xs font-bold">
                    <User className="w-3.5 h-3.5" /> <span data-editor-field="author">{String(post.author ?? "")}</span>
                    <span className="ml-auto flex items-center gap-1">Read more <ArrowRight className="w-3.5 h-3.5" /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400">No posts found.</div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-12">
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#c9a96e] disabled:opacity-40 transition-all">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button key={i} onClick={() => setCurrentPage(i + 1)}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                  currentPage === i + 1 ? "bg-[#c9a96e] text-white" : "border border-gray-200 hover:border-[#c9a96e]"
                }`}>{i + 1}</button>
            ))}
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#c9a96e] disabled:opacity-40 transition-all">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
