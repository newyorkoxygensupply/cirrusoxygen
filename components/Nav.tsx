"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRIMARY_NAV, NAV_DROPDOWNS } from "@/lib/nav";
import { useCart } from "@/lib/cart-context";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Logo } from "@/components/Logo";

export function Nav() {
  const { count } = useCart();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  // Which dropdown panel (parent href) is open, if any. One at a time.
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Small close delay so the pointer can travel from trigger to panel without
  // the panel vanishing — the classic hover-intent guard.
  function scheduleClose() {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenPanel(null), 140);
  }
  function cancelClose() {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  }

  // Dropdowns close on navigation and on Escape.
  useEffect(() => setOpenPanel(null), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPanel(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      firstLinkRef.current?.focus();
    }
  }, [mobileOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  function closeMenu() {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") closeMenu();
  }

  return (
    <header
      className="on-dark sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-xl backdrop-saturate-[1.8]"
    >
      <nav
        className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-1.5 sm:px-8"
      >
        <Link href="/" aria-label="CIRRUS home" className="flex min-h-11 cursor-pointer items-center">
          <Logo className="text-[1.1rem]" iconSize={24} />
        </Link>

        {/* Below the full nav's breakpoint the header carries a search field;
            phones and the full nav get the search icon instead. */}
        <form action="/search" role="search" className="hidden min-w-0 max-w-[26rem] flex-1 sm:block xl:hidden">
          <input
            type="search"
            name="q"
            aria-label="Search equipment"
            placeholder="Search"
            className="h-10 w-full min-w-0 rounded-[.4rem] bg-white/10 px-4 text-[14px] text-white placeholder:text-muted focus:outline focus:outline-1 focus:outline-white"
          />
        </form>

        <ul className="hidden items-center gap-6 text-[13px] xl:flex">
          {PRIMARY_NAV.filter((item) => item.href !== "/concierge").map((item) => {
            const active = isActive(item.href);
            const dropdown = NAV_DROPDOWNS[item.href];
            const open = openPanel === item.href;
            return (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={
                  dropdown
                    ? () => {
                        cancelClose();
                        setOpenPanel(item.href);
                      }
                    : undefined
                }
                onMouseLeave={dropdown ? scheduleClose : undefined}
              >
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  aria-expanded={dropdown ? open : undefined}
                  aria-haspopup={dropdown ? "menu" : undefined}
                  onFocus={dropdown ? () => setOpenPanel(item.href) : undefined}
                  className={`group relative flex cursor-pointer items-center gap-1 transition-colors ${
                    active ? "text-text" : "text-muted hover:text-text"
                  }`}
                >
                  {item.label}
                  {dropdown && (
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.2}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                    >
                      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  {/* Underline draws in from the left on hover; sits full-width
                      for the active section. */}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-1.5 left-0 h-px bg-text transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>

                {dropdown && open && (
                  <div
                    onMouseEnter={cancelClose}
                    onMouseLeave={scheduleClose}
                    className="absolute top-full left-1/2 z-50 w-[300px] -translate-x-1/2 pt-4"
                  >
                    <div className="animate-fold-down overflow-hidden rounded-[.4rem] border border-border bg-surface">
                      <ul className="py-1.5">
                        {dropdown.map((d) => (
                          <li key={d.href}>
                            <Link
                              href={d.href}
                              onBlur={(e) => {
                                // Close once focus leaves the whole panel —
                                // keeps keyboard tabbing tidy without trapping.
                                if (!e.currentTarget.closest("li[class*=relative]")?.contains(e.relatedTarget as Node)) {
                                  scheduleClose();
                                }
                              }}
                              className="block cursor-pointer px-5 py-3 transition-colors hover:bg-surface-2"
                            >
                              <span className="block text-[13px] font-semibold text-text">{d.label}</span>
                              <span className="mt-0.5 block text-[12px] font-normal text-muted">{d.desc}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={item.href}
                        className="flex cursor-pointer items-center justify-between border-t border-border bg-surface-2 px-5 py-3 text-[12px] font-semibold text-accent transition-colors hover:text-text"
                      >
                        View all {item.label}
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* 44px boxes on the icon controls — WCAG tap-target size; gap shrinks
            to compensate so the visual rhythm matches the old 18px icons. */}
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link
            href="/search"
            aria-label="Search"
            className="flex h-11 w-11 cursor-pointer items-center sm:max-xl:hidden justify-center text-muted transition-colors hover:text-text"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.35-4.35" strokeLinecap="round" />
            </svg>
          </Link>
          <Link
            href="/cart"
            aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
            className="relative flex h-11 w-11 cursor-pointer items-center justify-center text-muted transition-colors hover:text-text"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <path d="M6 6h15l-1.5 9h-12L6 6Zm0 0L5 3H2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="17" cy="20" r="1" />
            </svg>
            {count > 0 && (
              <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 font-mono text-[9px] font-semibold text-accent-ink tabular-nums">
                {count}
              </span>
            )}
          </Link>
          <Link
            href="/concierge"
            className="ml-2 hidden cursor-pointer rounded-full bg-accent px-4 py-2 text-[13px] font-semibold whitespace-nowrap text-accent-ink transition-[filter] hover:brightness-110 md:block"
          >
            Talk to Concierge
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            className="flex h-11 w-11 cursor-pointer items-center justify-center text-muted transition-colors hover:text-text xl:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
              {mobileOpen ? (
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          onKeyDown={handleKeyDown}
          className="border-t border-border max-h-[calc(100svh-4rem)] overflow-y-auto bg-black px-8 py-4 xl:hidden"
        >
          <ul className="flex flex-col">
            {PRIMARY_NAV.map((item, i) => {
              const dropdown = NAV_DROPDOWNS[item.href];
              return (
                <li key={item.href} className="border-b border-border last:border-b-0">
                  <Link
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    onClick={closeMenu}
                    className="flex min-h-12 cursor-pointer items-center text-[15px] font-medium text-text"
                  >
                    {item.label}
                  </Link>
                  {dropdown && (
                    <ul className="mb-3 flex flex-col border-l border-border-strong pl-4">
                      {dropdown.map((d) => (
                        <li key={d.href}>
                          <Link
                            href={d.href}
                            onClick={closeMenu}
                            className="flex min-h-10 cursor-pointer items-center text-[13px] text-muted"
                          >
                            {d.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
