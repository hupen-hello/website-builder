"use client"

import { useState } from "react"
import { Phone, Mail, MapPin, Send } from "lucide-react"
import { SectionProps } from "../../../types/section"

export default function RealEstateContact3({ data: _data }: SectionProps) {
  
  const data = (_data || {}) as any;
const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="py-20 bg-white" data-editor-section-label="contact" data-editor-fields="pretitle title desc phone email location">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info side */}
          <div className="lg:col-span-2">
            <p className="text-[#c9a96e] font-bold text-xs tracking-widest uppercase mb-3" data-editor-field="pretitle">{String(data.pretitle ?? "")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2332] mb-5" data-editor-field="title">{String(data.title ?? "")}</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-10" data-editor-field="desc">{String(data.desc ?? "")}</p>

            <div className="space-y-6">
              {[
                { icon: <Phone className="w-5 h-5" />, label: "Call us", value: String(data.phone ?? ""), href: `tel:${String(data.phone ?? "")}` },
                { icon: <Mail className="w-5 h-5" />, label: "Email us", value: String(data.email ?? ""), href: `mailto:${String(data.email ?? "")}` },
                { icon: <MapPin className="w-5 h-5" />, label: "Visit us", value: String(data.location ?? ""), href: "#" },
              ].map((item, i) => (
                <a key={i} href={item.href} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-[#f8f6f2] flex items-center justify-center text-[#c9a96e] shrink-0 group-hover:bg-[#c9a96e] group-hover:text-white transition-all">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium mb-0.5">{item.label}</p>
                    <p className="text-[#1a2332] font-semibold text-sm">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Form side */}
          <div className="lg:col-span-3 bg-[#f8f6f2] rounded-3xl p-8 md:p-10">
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-16">
                <div className="w-16 h-16 bg-[#c9a96e]/10 rounded-full flex items-center justify-center mb-4">
                  <Send className="w-7 h-7 text-[#c9a96e]" />
                </div>
                <h3 className="font-bold text-[#1a2332] text-xl mb-2">Thank you!</h3>
                <p className="text-gray-500 text-sm">An advisor will reach out to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-[#1a2332] mb-6">Send us a message</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Full Name</label>
                    <input type="text" required placeholder="Rajiv Sharma"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#1a2332] outline-none focus:border-[#c9a96e] transition-colors"
                      value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Phone Number</label>
                    <input type="tel" required placeholder="+91 98765 43210"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#1a2332] outline-none focus:border-[#c9a96e] transition-colors"
                      value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Email Address</label>
                  <input type="email" placeholder="you@example.com"
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#1a2332] outline-none focus:border-[#c9a96e] transition-colors"
                    value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Your Message</label>
                  <textarea required rows={4} placeholder="Tell us what you're looking for..."
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#1a2332] outline-none focus:border-[#c9a96e] transition-colors resize-none"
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
