"use client"

import { useState } from "react"
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react"
import { SectionProps } from "../../../types/section"

export default function RealEstateContactDetails3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", message: "" })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="py-20 bg-white" data-editor-section-label="contactDetails" data-editor-fields="pretitle title desc phone email location hours">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info */}
          <div className="lg:col-span-2 space-y-5">
            <div>
              <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
              <h2 className="text-3xl font-bold text-[#1a2332] mb-4" data-editor-field="title">{String(data.title ?? "")}</h2>
              <p className="text-gray-500 text-sm leading-relaxed" data-editor-field="desc">{String(data.desc ?? "")}</p>
            </div>
            <div className="space-y-5 pt-4">
              {[
                { icon: <Phone className="w-5 h-5" />, label: "Call us", value: String(data.phone ?? ""), href: `tel:${String(data.phone ?? "")}` },
                { icon: <Mail className="w-5 h-5" />, label: "Email", value: String(data.email ?? ""), href: `mailto:${String(data.email ?? "")}` },
                { icon: <MapPin className="w-5 h-5" />, label: "Office", value: String(data.location ?? ""), href: "#" },
                { icon: <Clock className="w-5 h-5" />, label: "Hours", value: String(data.hours ?? ""), href: "#" },
              ].map((item, i) => (
                <a key={i} href={item.href}
                  className="flex items-start gap-4 group bg-[#f8f6f2] rounded-xl p-4 hover:bg-[#1a2332] transition-all">
                  <div className="w-10 h-10 rounded-lg bg-white group-hover:bg-[#c9a96e]/20 flex items-center justify-center text-[#c9a96e] shrink-0 transition-all">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 group-hover:text-gray-500 mb-0.5 transition-colors">{item.label}</p>
                    <p className="text-sm font-semibold text-[#1a2332] group-hover:text-white transition-colors">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-[#f8f6f2] rounded-3xl p-8 md:p-10">
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-20">
                <div className="w-16 h-16 bg-[#c9a96e]/10 rounded-full flex items-center justify-center mb-4">
                  <Send className="w-7 h-7 text-[#c9a96e]" />
                </div>
                <h3 className="font-bold text-[#1a2332] text-xl mb-2">Message Sent!</h3>
                <p className="text-gray-500 text-sm">An advisor will reach out within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-[#1a2332] mb-6">Drop us a message</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Name</label>
                    <input type="text" required placeholder="Your name"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#c9a96e] transition-colors"
                      value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Phone</label>
                    <input type="tel" required placeholder="+91 XXXXX XXXXX"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#c9a96e] transition-colors"
                      value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Email</label>
                  <input type="email" placeholder="you@example.com"
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#c9a96e] transition-colors"
                    value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Subject</label>
                  <input type="text" placeholder="Property enquiry, site visit..."
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#c9a96e] transition-colors"
                    value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Message</label>
                  <textarea required rows={4} placeholder="Tell us how we can help..."
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#c9a96e] resize-none transition-colors"
                    value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </div>
                <button type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#c9a96e] hover:bg-[#b8966a] text-white font-semibold py-4 rounded-xl transition-all hover:shadow-lg">
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
