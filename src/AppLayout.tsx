import { Suspense, type ReactNode } from "react";
import { Navigation, NavList, type NavItem } from "./Navigation";
import { ThemeSelector } from "./ThemeSelector";

const CHURCH = "App para igreja - foco Ipb";

export type AppLayoutProps = {
  appName: string;
  navItems: NavItem[];
  children: ReactNode;
};

function Brand({ appName }: { appName: string }) {
  return (
    <div className="min-w-0">
      <p className="truncate font-heading text-lg leading-tight">{appName}</p>
      <p className="truncate text-xs opacity-80">{CHURCH}</p>
    </div>
  );
}

export function AppLayout({ appName, navItems, children }: AppLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <aside className="hidden border-r border-line bg-surface p-4 text-ink lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-60 lg:shrink-0 lg:flex-col lg:justify-between lg:gap-6">
        <div className="flex min-h-0 flex-col gap-6 overflow-y-auto">
          <Brand appName={appName} />
          <Suspense fallback={<NavList items={navItems} placement="sidebar" pathname={null} />}>
            <Navigation items={navItems} placement="sidebar" />
          </Suspense>
        </div>
        <ThemeSelector />
      </aside>

      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2 bg-brand px-4 py-3 text-on-brand lg:hidden">
        <Brand appName={appName} />
        <ThemeSelector />
      </header>

      <main className="min-w-0 flex-1 pb-24 lg:pb-0">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-6 px-4 py-6 lg:px-8">{children}</div>
      </main>

      <Suspense fallback={<NavList items={navItems} placement="bottom" pathname={null} />}>
        <Navigation items={navItems} placement="bottom" />
      </Suspense>
    </div>
  );
}
