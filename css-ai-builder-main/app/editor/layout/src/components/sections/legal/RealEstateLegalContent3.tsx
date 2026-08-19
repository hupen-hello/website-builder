import type { SectionProps } from "../../../types/section"

export default function RealEstateLegalContent3({ data: _data }: SectionProps) {
  const data = (_data || {}) as any;
  const sections = Array.isArray(data.sections) ? data.sections : []

  return (
    <section className="py-20 bg-white" data-editor-section-label="legalContent" data-editor-fields="title lastUpdated sections">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-[#1a2332] mb-2" data-editor-field="title">{String(data.title ?? "")}</h1>
          <p className="text-sm text-gray-400">Last updated: <span data-editor-field="lastUpdated">{String(data.lastUpdated ?? "")}</span></p>
        </div>
        <div className="space-y-8" data-box-layout-grid="grid">
          {sections.map((section: any, i: number) => (
            <div key={i} className="bg-[#f8f6f2] rounded-2xl p-8">
              <h2 className="font-bold text-[#1a2332] text-lg mb-3 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#c9a96e] text-white flex items-center justify-center text-sm font-bold shrink-0">
                  {i + 1}
                </span>
                <span data-editor-field="heading">{String(section.heading ?? "")}</span>
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed" data-editor-field="body">{String(section.body ?? "")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function RealEstateCookieContent3({ data = {} }: SectionProps) {
  return <RealEstateLegalContent3 data={data} />
}
export function RealEstateDisclaimerContent3({ data = {} }: SectionProps) {
  return <RealEstateLegalContent3 data={data} />
}
export function RealEstatePrivacyContent3({ data = {} }: SectionProps) {
  return <RealEstateLegalContent3 data={data} />
}
export function RealEstateRefundContent3({ data = {} }: SectionProps) {
  return <RealEstateLegalContent3 data={data} />
}
export function RealEstateTermsContent3({ data = {} }: SectionProps) {
  return <RealEstateLegalContent3 data={data} />
}

