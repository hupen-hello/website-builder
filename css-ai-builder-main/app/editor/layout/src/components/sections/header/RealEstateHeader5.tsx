"use client";

import { useState } from "react";
import Link from "next/link";
import type { SectionData, SectionProps } from "../../../types/section";
import { useOptionalPreview } from "../../context/PreviewContext";
import { getAccentStyle } from "../../../lib/accentStyle";
import { getPageLabelFromHref, scrollTemplateToTop } from "../../../lib/previewNav";

type MenuItem = NonNullable<SectionData["menu"]>[number];
type ServiceNav = { label?: string; href?: string; url?: string; icon?: string };

const ACCENT = "#ff6b00";

const IconMap: Record<string, React.ReactNode> = {
  kitchen: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14" /><path d="M4 19h16" /><path d="M12 9v6" /><path d="M9 12h6" /></svg>
  ),
  bathroom: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18" /><path d="M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" /></svg>
  ),
  outdoors: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 4v16" /><path d="M12 12c-2 0-4-2-4-4s2-4 4-4 4 2 4 4-2 4-4 4z" /></svg>
  ),
  balcony: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="14" width="18" height="8" rx="2" /><path d="M6 14V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8" /></svg>
  ),
  "home-office": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 17v4" /></svg>
  ),
};

export default function RealEstateHeader5({ data = {} }: SectionProps) {
  const preview = useOptionalPreview();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuItems = data.menu ?? [];
  const servicesNav = (Array.isArray(data.servicesNav) ? data.servicesNav : []) as ServiceNav[];
  const phone = String(data.contactPhone || "(555) 555-5555");
  const logoImage = String(data.logoImage || data.logo || "");
  const logoAlt = String(data.logoImageTitle || data.logoAlt || "Logo");
  const accent = String(data.accentColor || ACCENT);

  const isActive = (item: MenuItem) => {
    if (!preview) return false;
    const currentPage = preview.currentPage.toLowerCase();
    return [item, ...(item.children ?? [])].some(
      (candidate) =>
        getPageLabelFromHref(candidate.href, candidate.label).toLowerCase() ===
        currentPage,
    );
  };

  const handleNavigate = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    label: string,
  ) => {
    if (!preview) return;
    event.preventDefault();
    preview.setCurrentPage(getPageLabelFromHref(href, label));
    setMobileOpen(false);
    scrollTemplateToTop();
  };

  return (
    <header
      className="sticky top-0 z-[100] w-full"
      style={getAccentStyle(accent)}
      data-editor-fields="accentColor logoImage logoImageTitle contactPhone menu servicesNav"
    >
      <div className="border-b border-[#eaeaea] bg-white">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="flex items-center"
            onClick={(event) => handleNavigate(event, "/", "Home")}
          >
            {logoImage.startsWith("/") || logoImage.startsWith("http") ? (
              <img src={logoImage} alt={logoAlt} className="h-[60px] w-auto object-contain" />
            ) : (
              <span className="text-xl font-bold">{String(data.logo || "Daniel Aureon")}</span>
            )}
          </Link>

          <nav className="hidden gap-10 md:flex">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={(event) => handleNavigate(event, item.href, item.label)}
                className={`text-[0.9rem] font-semibold uppercase tracking-wide ${
                  isActive(item) ? "text-[var(--accent)]" : "text-[#333]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a
            href={`tel:${phone}`}
            className="hidden items-center gap-2 font-semibold text-[var(--accent)] md:flex"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {phone}
          </a>

          <button className="p-2 md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="absolute left-0 top-full z-[1000] w-full border-t border-[#eaeaea] bg-white px-6 py-4 shadow-lg md:hidden">
            <nav className="flex flex-col gap-4">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(event) => handleNavigate(event, item.href, item.label)}
                  className="font-semibold uppercase"
                >
                  {item.label}
                </Link>
              ))}
              <a href={`tel:${phone}`} className="font-semibold text-[var(--accent)]">{phone}</a>
            </nav>
          </div>
        )}
      </div>

      <div className="hidden bg-[#161616] py-3 md:block">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6">
          {servicesNav.map((item) => {
            const href = String(item.href || item.url || "/");
            const label = String(item.label || "");
            return (
              <Link
                key={label}
                href={href}
                onClick={(event) => handleNavigate(event, href, label)}
                className="flex items-center gap-3 text-[0.9rem] font-bold uppercase tracking-wider text-white hover:opacity-70"
              >
                <span>{IconMap[String(item.icon || "")] ?? IconMap.kitchen}</span>
                {label}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
