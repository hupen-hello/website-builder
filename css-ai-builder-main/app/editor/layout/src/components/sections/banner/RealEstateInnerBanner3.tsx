import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { SectionProps } from "../../../types/section"

interface RealEstateInnerBanner1Props extends SectionProps {
  title?: string
  breadcrumbs?: { label: string; href?: string }[]
  backgroundImage?: string
}

export default function RealEstateInnerBanner3({
  data = {},
  title,
  breadcrumbs,
  backgroundImage,
}: RealEstateInnerBanner1Props) {
  const actualTitle = String(data.title || title || "")
  const actualBreadcrumbs = Array.isArray(data.breadcrumbs) ? data.breadcrumbs : (breadcrumbs || [])
  const actualBackgroundImage = String(data.backgroundImage || backgroundImage || "/images/unsplash-522c8167.jpg")

  return (
    <section className="relative h-[250px] md:h-[300px] flex items-center justify-center bg-secondary overflow-hidden" data-editor-section-label="innerBanner" data-editor-fields="title breadcrumbs backgroundImage">
      {/* Background */}
      <div
        className="absolute inset-0 z-0 opacity-40 bg-cover bg-center"
        style={{ backgroundImage: `url('${actualBackgroundImage}')` }}
        data-editor-media="backgroundImage" data-editor-media-type="image"
      />
      {/* Overlays */}
      <div className="absolute inset-0 z-10 bg-[#0f1923]/80" />

      <div className="container mx-auto px-4 relative z-20 text-center text-white flex flex-col items-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-3 leading-tight" data-editor-field="title">{actualTitle ? actualTitle.charAt(0).toUpperCase() + actualTitle.slice(1).toLowerCase() : ''}</h1>
        {actualBreadcrumbs.length > 0 && (
          <nav className="flex items-center gap-2 text-sm font-medium mb-4 opacity-80" data-box-layout-grid="grid">
            <Link href="/realstate/template1" className="hover:text-[#0a8296] transition-colors">Home</Link>
            {actualBreadcrumbs.map((crumb: any, i: number) => {
              const label = String(crumb.label ?? "")
              const href = crumb.href ? String(crumb.href) : undefined
              const formattedLabel = label.charAt(0).toUpperCase() + label.slice(1).toLowerCase();
              return (
                <span key={i} className="flex items-center gap-2">
                  <span>/</span>
                  {href ? (
                    <Link href={href} className="hover:text-[#0a8296] transition-colors" data-editor-field="label">{formattedLabel}</Link>
                  ) : (
                    <span className="text-[#0a8296]" data-editor-field="label">{formattedLabel}</span>
                  )}
                </span>
              );
            })}
          </nav>
        )}
      </div>
    </section>
  )
}
