"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Send, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import type { NavItem } from "@/content/site";
import type { ServiceIconName } from "@/content/services";

export type HeaderNavProps = {
  items: NavItem[];
  services: { slug: string; shortTitle: string; icon: ServiceIconName }[];
  quote: { label: string; href: string };
};

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function HeaderNav(props: HeaderNavProps & { pathname?: string | null }) {
  // The Suspense fallback passes pathname={null}; the live header reads it.
  return props.pathname === null ? <HeaderNavInner {...props} pathname={null} /> : <LiveHeaderNav {...props} />;
}

function LiveHeaderNav(props: HeaderNavProps) {
  const pathname = usePathname();
  return <HeaderNavInner {...props} pathname={pathname} />;
}

function HeaderNavInner({ items, services, quote, pathname }: HeaderNavProps & { pathname: string | null }) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);
  const servicesMenuId = useId();

  const closeAll = useCallback(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, []);

  // Desktop Services dropdown: close on outside click and Esc.
  useEffect(() => {
    if (!servicesOpen) return;
    function onPointer(e: PointerEvent) {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setServicesOpen(false);
        servicesRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  return (
    <div className="mx-auto flex h-20 xl:h-24 w-full max-w-[96rem] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
      <Logo onNavigate={closeAll} />

      {/* Desktop navigation */}
      <nav aria-label="Main" className="hidden lg:block">
        <ul className="flex items-center gap-1 xl:gap-2">
          {items.map((item) => {
            const active = isActive(pathname, item.href);
            const linkClass = `relative inline-flex min-h-11 items-center px-3 text-[0.95rem] font-semibold xl:text-base text-secondary-900 transition-colors hover:text-accent-text ${
              active ? "after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-brand" : ""
            }`;

            if (item.hasServicesMenu) {
              return (
                <li
                  key={item.href}
                  ref={servicesRef}
                  className="relative flex items-center"
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicesOpen(false);
                  }}
                >
                  <Link
                    href={item.href}
                    onNavigate={closeAll}
                    aria-current={active ? "page" : undefined}
                    className={`${linkClass} pr-1`}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls={servicesMenuId}
                    onClick={() => setServicesOpen((open) => !open)}
                    className="inline-flex size-11 items-center justify-center rounded-full text-secondary-900 hover:text-accent-text"
                  >
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-4 transition-transform motion-reduce:transition-none ${servicesOpen ? "rotate-180" : ""}`}
                    />
                    <span className="sr-only">Show service pages</span>
                  </button>

                  <div
                    id={servicesMenuId}
                    hidden={!servicesOpen}
                    className="absolute top-full left-0 mt-2 w-72 rounded-2xl border border-neutral-200 bg-surface p-2 shadow-xl"
                  >
                    <ul>
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services#${s.slug}`}
                            onNavigate={closeAll}
                            className="flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-secondary-900 hover:bg-primary-50"
                          >
                            <span className="flex size-9 items-center justify-center rounded-lg bg-primary-50 text-accent-text">
                              <ServiceIcon name={s.icon} set="menu" className="size-[18px]" />
                            </span>
                            {s.shortTitle}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            }

            return (
              <li key={item.href}>
                <Link href={item.href} onNavigate={closeAll} aria-current={active ? "page" : undefined} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex items-center gap-2">
        <Link
          href={quote.href}
          onNavigate={closeAll}
          className="hidden min-h-11 items-center gap-2 rounded-full bg-btn px-5 text-sm font-semibold text-on-btn transition-colors hover:bg-btn-hover sm:inline-flex"
        >
          <Send aria-hidden="true" className="size-4" />
          {quote.label}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>

        <MobileMenu
          open={mobileOpen}
          onOpenChange={setMobileOpen}
          items={items}
          services={services}
          quote={quote}
          pathname={pathname}
          onNavigate={closeAll}
        />
      </div>
    </div>
  );
}

function MobileMenu({
  open,
  onOpenChange,
  items,
  services,
  quote,
  pathname,
  onNavigate,
}: HeaderNavProps & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pathname: string | null;
  onNavigate: () => void;
}) {
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const close = useCallback(() => {
    onOpenChange(false);
    toggleRef.current?.focus();
  }, [onOpenChange]);

  // Focus trap, Esc to close, and no page scrolling behind the menu.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusables()[0]?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const list = focusables();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onOpenChange(true)}
        className="inline-flex size-11 items-center justify-center rounded-full text-secondary-900 hover:bg-primary-50"
      >
        <Menu aria-hidden="true" className="size-6" />
        <span className="sr-only">Open menu</span>
      </button>

      <div
        ref={panelRef}
        id={panelId}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className="fixed inset-0 z-[70] overflow-y-auto bg-page"
      >
        <div className="flex h-20 items-center justify-between px-4 sm:px-6">
          <span className="text-lg font-extrabold text-secondary-900">Menu</span>
          <button
            type="button"
            onClick={close}
            className="inline-flex size-11 items-center justify-center rounded-full text-secondary-900 hover:bg-primary-50"
          >
            <X aria-hidden="true" className="size-6" />
            <span className="sr-only">Close menu</span>
          </button>
        </div>

        <nav aria-label="Main" className="px-4 pb-10 sm:px-6">
          <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
            {items.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onNavigate={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-14 items-center justify-between text-lg font-semibold ${
                      active ? "text-accent-text" : "text-secondary-900"
                    }`}
                  >
                    {item.label}
                    {active && <span aria-hidden="true" className="size-2 rounded-full bg-brand" />}
                  </Link>
                  {item.hasServicesMenu && (
                    <ul className="mb-3 grid gap-1 pl-2">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services#${s.slug}`}
                            onNavigate={onNavigate}
                            className="flex min-h-11 items-center gap-3 rounded-xl px-2 text-base font-medium text-neutral-700 hover:bg-primary-50"
                          >
                            <ServiceIcon name={s.icon} set="menu" className="size-[18px] text-accent-text" />
                            {s.shortTitle}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          <Link
            href={quote.href}
            onNavigate={onNavigate}
            className="mt-8 flex min-h-12 items-center justify-center gap-2 rounded-full bg-btn px-6 font-semibold text-on-btn hover:bg-btn-hover"
          >
            <Send aria-hidden="true" className="size-4" />
            {quote.label}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </nav>
      </div>
    </div>
  );
}
