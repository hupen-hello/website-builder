"use client";

import Link from "next/link";
import type { SectionProps } from "../../../types/section";
import { useOptionalPreview } from "../../context/PreviewContext";
import { getAccentStyle } from "../../../lib/accentStyle";
import { getPageLabelFromHref, scrollTemplateToTop } from "../../../lib/previewNav";

type FooterLink = { label?: string; href?: string; url?: string };
type FooterColumn = { title?: string; links?: FooterLink[] };
type Social = { label?: string; href?: string; url?: string };

export default function RealEstateFooter5({ data = {} }: SectionProps) {
  const preview = useOptionalPreview();
  const accent = String(data.accentColor || "#ff6b00");
  const columns = (Array.isArray(data.footerColumns) ? data.footerColumns : []) as FooterColumn[];
  const legalLinks = (Array.isArray(data.footerLegalLinks) ? data.footerLegalLinks : []) as FooterLink[];
  const social = (Array.isArray(data.socialLinks) ? data.socialLinks : []) as Social[];
  const contact = (data.footerContact ?? {}) as Record<string, string>;

  const handleNavigate = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    label: string,
  ) => {
    if (!preview) return;
    event.preventDefault();
    preview.setCurrentPage(getPageLabelFromHref(href, label));
    scrollTemplateToTop();
  };

  return (
    <footer
      className="bg-[#1a1a1a] px-0 pb-5 pt-10 text-white"
      style={getAccentStyle(accent)}
      data-editor-fields="accentColor logo desc footerColumns footerContact socialLinks footerLegalLinks copyright"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:grid-cols-5">
        <div className="pr-5">
          <div className="mb-6 flex items-center gap-2">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
              <path d="M3 21h18" /><path d="M9 21V9l-6 6" /><path d="M15 21V3l-6 6" /><path d="M21 9l-6-6" />
            </svg>
            <span className="text-[1.4rem] font-bold">{String(data.logo || "Daniel Aureon")}</span>
          </div>
          <p className="text-[0.9rem] leading-relaxed text-white/70">{String(data.desc || "")}</p>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="mb-6 text-[1.1rem] font-semibold">{column.title}</h3>
            <ul className="flex flex-col gap-4">
              {(column.links ?? []).map((link) => {
                const href = String(link.href || link.url || "/");
                const label = String(link.label || "");
                return (
                  <li key={label}>
                    <Link
                      href={href}
                      onClick={(event) => handleNavigate(event, href, label)}
                      className="text-[0.95rem] text-white/70 hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="mb-6 text-[1.1rem] font-semibold">{String(data.contactLabel || "Contact")}</h3>
          <div className="flex flex-col gap-3 text-[0.95rem] whitespace-pre-line text-white/70">
            <div>{contact.address || ""}</div>
            {contact.phone && <a href={`tel:${contact.phone}`}>{contact.phone}</a>}
            {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
            <div className="mt-2 flex gap-3">
              {social.map((item) => (
                <a
                  key={item.label}
                  href={item.href || item.url || "#"}
                  className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white/10 text-sm font-semibold hover:bg-[var(--accent)]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-white/10 pt-6">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-6 text-[0.85rem] text-white/60">
          <div>{String(data.copyright || "")}</div>
          <div className="flex flex-wrap gap-6">
            {legalLinks.map((link) => {
              const href = String(link.href || link.url || "/");
              const label = String(link.label || "");
              return (
                <Link key={label} href={href} onClick={(event) => handleNavigate(event, href, label)}>
                  {label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
