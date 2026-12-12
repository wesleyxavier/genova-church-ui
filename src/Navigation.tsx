"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export type NavItem = {
  /** Caminho interno do app, sem o `basePath`. */
  href: string;
  label: string;
  icon?: ReactNode;
  badge?: ReactNode;
};

export function isActive(href: string, pathname: string | null): boolean {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

type Placement = "sidebar" | "bottom";

const STYLES: Record<Placement, { nav: string; link: string; active: string }> = {
  sidebar: {
    nav: "flex flex-col gap-1",
    link: "flex items-center gap-3 px-3 py-3 text-sm",
    active: "bg-accent-soft text-green",
  },
  bottom: {
    nav: "fixed inset-x-0 bottom-0 z-30 flex gap-1 border-t border-line bg-surface px-3 py-2 lg:hidden",
    link: "flex min-w-0 flex-1 flex-col items-center gap-1 py-1 text-xs",
    active: "text-green",
  },
};

/** Lista de navegação sem leitura do caminho: serve de fallback do Suspense. */
export function NavList({
  items,
  placement,
  pathname,
}: {
  items: NavItem[];
  placement: Placement;
  pathname: string | null;
}) {
  const style = STYLES[placement];

  return (
    <nav aria-label={placement === "sidebar" ? "Navegação principal" : "Navegação móvel"} className={style.nav}>
      {items.map((item) => {
        const active = isActive(item.href, pathname);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`rounded-card font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-focus ${style.link} ${
              active ? style.active : "text-muted hover:text-ink"
            }`}
          >
            {item.icon && <span aria-hidden="true">{item.icon}</span>}
            <span className="max-w-full truncate">{item.label}</span>
            {item.badge !== undefined && <span className={placement === "sidebar" ? "ml-auto" : ""}>{item.badge}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

export function Navigation(props: { items: NavItem[]; placement: Placement }) {
  return <NavList {...props} pathname={usePathname()} />;
}
