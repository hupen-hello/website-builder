import Link from "next/link"
import { Phone, Mail, MapPin, ChevronRight } from "lucide-react"
import { SectionProps } from "../../../types/section"

const SocialIcon = ({ label }: { label: string }) => {
  if (label === "facebook") return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  )
  if (label === "instagram") return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  )
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
}

export default function RealEstateFooter3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const socialLinks = Array.isArray(data.socialLinks) ? data.socialLinks : []
  const usefulLinks = Array.isArray(data.usefulLinks) ? data.usefulLinks : []
  const legalLinks = Array.isArray(data.legalLinks) ? data.legalLinks : []

  return (
    <footer className="bg-[#0f1923] text-white pt-16 pb-8" data-editor-section-label="footer" data-editor-fields="tagline socialLinks usefulLinks legalLinks phone email location copyright logo">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-[#c9a96e] rounded flex items-center justify-center">
                <span className="text-white font-bold text-base">H</span>
              </div>
              <span className="font-bold text-xl text-white">Haus<span className="text-[#c9a96e]">Group</span></span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6" data-editor-field="tagline">{String(data.tagline ?? "")}</p>
            <div className="flex items-center gap-2">
              {socialLinks.map((s: any) => (
                <Link key={s.label} href={String(s.href ?? "#")} target="_blank"
                  className="w-9 h-9 rounded border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#c9a96e] hover:border-[#c9a96e]/40 transition-all">
                  <SocialIcon label={String(s.label ?? "")} />
                </Link>
              ))}
            </div>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-2">Quick Links</h3>
            <div className="w-8 h-[2px] bg-[#c9a96e] mb-5" />
            <ul className="space-y-3">
              {usefulLinks.map((link: any) => (
                <li key={link.label}>
                  <Link href={String(link.href ?? "#")}
                    className="text-gray-400 hover:text-[#c9a96e] flex items-center gap-2 text-sm transition-colors">
                    <ChevronRight className="w-3.5 h-3.5 text-[#c9a96e]" /> <span data-editor-field="label">{String(link.label ?? "")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-2">Legal</h3>
            <div className="w-8 h-[2px] bg-[#c9a96e] mb-5" />
            <ul className="space-y-3">
              {legalLinks.map((link: any) => (
                <li key={link.label}>
                  <Link href={String(link.href ?? "#")}
                    className="text-gray-400 hover:text-[#c9a96e] flex items-center gap-2 text-sm transition-colors">
                    <ChevronRight className="w-3.5 h-3.5 text-[#c9a96e]" /> <span data-editor-field="label">{String(link.label ?? "")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-2">Contact</h3>
            <div className="w-8 h-[2px] bg-[#c9a96e] mb-5" />
            <div className="space-y-4">
              <a href={`tel:${String(data.phone ?? "")}`} className="flex items-center gap-3 text-gray-400 hover:text-[#c9a96e] transition-colors">
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5 text-[#c9a96e]" />
                </div>
                <span className="text-sm" data-editor-field="phone">{String(data.phone ?? "")}</span>
              </a>
              <a href={`mailto:${String(data.email ?? "")}`} className="flex items-center gap-3 text-gray-400 hover:text-[#c9a96e] transition-colors">
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-3.5 h-3.5 text-[#c9a96e]" />
                </div>
                <span className="text-sm" data-editor-field="email">{String(data.email ?? "")}</span>
              </a>
              <div className="flex items-start gap-3 text-gray-400">
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#c9a96e]" />
                </div>
                <span className="text-sm leading-relaxed" data-editor-field="location">{String(data.location ?? "")}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p data-editor-field="copyright">{String(data.copyright ?? "")}</p>
          <div className="flex items-center gap-4">
            <Link href="/realstate/template1/privacy" className="hover:text-[#c9a96e] transition-colors">Privacy Policy</Link>
            <span>|</span>
            <Link href="/realstate/template1/terms" className="hover:text-[#c9a96e] transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
