import Link from "next/link"
import { Calendar, User, Clock, ChevronRight, Share2 } from "lucide-react"
import { SectionProps } from "../../../types/section"

export default function RealEstateBlogDetail3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const post = data.post || {}
  const recentPosts = Array.isArray(data.recentPosts) ? data.recentPosts : []
  const paragraphs = (post.body || "").split("\n\n").filter(Boolean)

  return (
    <section className="py-12 md:py-20 bg-[#f8f6f2] min-h-screen" data-editor-section-label="blogDetail" data-editor-fields="post recentPosts">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500 mb-8 overflow-x-auto whitespace-nowrap pb-2">
          <Link href="/realstate/template1" className="hover:text-[#c9a96e] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link href="/realstate/template1/blog" className="hover:text-[#c9a96e] transition-colors">Blog</Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="text-[#1a2332] font-medium truncate" data-editor-field="post.title">{String(post.title ?? "")}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Main Content (Left Column) */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 p-6 md:p-10">
              
              {/* Header Info */}
              <div className="mb-8">
                <div className="inline-block bg-[#f8f6f2] text-[#c9a96e] text-xs font-bold px-3 py-1.5 rounded-md mb-4 uppercase tracking-wider" data-editor-field="post.category">
                  {String(post.category ?? "")}
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-[#1a2332] leading-tight mb-6" data-editor-field="post.title">
                  {String(post.title ?? "")}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 border-b border-gray-100 pb-6">
                  <span className="flex items-center gap-1.5"><User className="w-4 h-4 text-[#c9a96e]" /><span data-editor-field="post.author">{String(post.author ?? "")}</span></span>
                  <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-[#c9a96e]" /><span data-editor-field="post.date">{String(post.date ?? "")}</span></span>
                  <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#c9a96e]" /><span data-editor-field="post.readTime">{String(post.readTime ?? "")}</span></span>
                </div>
              </div>

              {/* Featured Image */}
              <div className="relative h-[300px] md:h-[450px] w-full rounded-xl overflow-hidden mb-10">
                <img 
                  src={String(post.image ?? "")} 
                  alt={String(post.title ?? "")}
                  className="w-full h-full object-cover"
                  data-editor-media="image" data-editor-media-type="image"
                />
              </div>

              {/* Blog Body */}
              <div className="prose max-w-none" data-editor-field="post.body">
                {paragraphs.map((para: string, i: number) => {
                  if (para.startsWith("**") && para.endsWith("**")) {
                    return <h3 key={i} className="text-xl font-bold text-[#1a2332] mt-8 mb-3">{para.replace(/\*\*/g, "")}</h3>
                  }
                  return <p key={i} className="text-gray-600 leading-relaxed mb-5 md:text-lg">{para}</p>
                })}
              </div>

            </div>
          </div>

          {/* Sidebar (Right Column) */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 sticky top-24">
              <h3 className="text-xl font-bold text-[#1a2332] mb-6 border-b border-gray-100 pb-4">Recent Posts</h3>
              
              <div className="flex flex-col gap-6" data-box-layout-grid="grid">
                {recentPosts?.map((recentPost: any) => (
                  <Link 
                    key={recentPost.slug} 
                    href={`/realstate/template1/blog/${recentPost.slug}`}
                    className="group flex gap-4 items-start"
                  >
                    <div className="relative w-24 h-24 shrink-0 rounded-lg overflow-hidden">
                      <img 
                        src={String(recentPost.image ?? "")} 
                        alt={String(recentPost.title ?? "")}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        data-editor-media="image" data-editor-media-type="image"
                      />
                    </div>
                    <div className="flex-1">
                      <span className="text-[#c9a96e] text-[10px] font-bold uppercase tracking-wider block mb-1" data-editor-field="category">
                        {String(recentPost.category ?? "")}
                      </span>
                      <h4 className="font-bold text-[#1a2332] text-sm leading-tight mb-2 group-hover:text-[#c9a96e] transition-colors line-clamp-2" data-editor-field="title">
                        {String(recentPost.title ?? "")}
                      </h4>
                      <span className="text-xs text-gray-400 flex items-center gap-1.5" data-editor-field="date">
                        <Calendar className="w-3 h-3" /> {String(recentPost.date ?? "")}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-100">
                <div className="bg-[#f8f6f2] p-6 rounded-xl text-center">
                  <h4 className="font-bold text-[#1a2332] mb-2">Subscribe to Our Newsletter</h4>
                  <p className="text-xs text-gray-500 mb-4">Get the latest real estate news directly in your inbox.</p>
                  <input type="email" placeholder="Your email address" className="w-full text-sm border-gray-200 rounded-lg px-4 py-3 mb-3 focus:ring-[#c9a96e] focus:border-[#c9a96e] shadow-sm" />
                  <button className="w-full bg-[#1a2332] hover:bg-[#c9a96e] text-white font-bold py-3 rounded-lg text-sm transition-colors shadow-md">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
