"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/stores/authStore";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const user = useAuthStore((state) => state.user);

  const mobileItems = NAV_ITEMS.filter((item) => {
    if (item.roles && (!user || !item.roles.includes(user.role))) return false;

    if (user?.role === "SUPER_ADMIN") {
      return [
        "/superadmin",
        "/superadmin/users",
        "/superadmin/team",
        "/settings",
      ].includes(item.href);
    }

    return ["/dashboard", "/patients", "/team", "/settings"].includes(item.href);
  }).slice(0, 4);

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />

        <main className="mx-auto min-h-0 min-w-0 w-full max-w-screen-2xl flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-4 pb-[calc(5.75rem+env(safe-area-inset-bottom,0px))] pt-5 sm:px-6 lg:px-8 lg:pb-10 lg:pt-8">
          {children}
        </main>

        {/* Translucent iOS-style bottom tab bar on mobile */}
        <nav
          aria-label="Primary mobile navigation"
          className="glass-chrome fixed inset-x-0 bottom-0 z-30 border-t border-border/80 px-2 pb-[calc(0.45rem+env(safe-area-inset-bottom,0px))] pt-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.04)] lg:hidden"
        >
          <div className="mx-auto grid max-w-lg grid-cols-4 gap-1">
            {mobileItems.map((item) => {
              const active =
                item.href === "/superadmin"
                  ? pathname === "/superadmin"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "pressable tab flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-medium transition-colors duration-150",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-7 w-11 items-center justify-center rounded-full transition-colors duration-150",
                      active ? "bg-primary/14 text-primary" : "text-muted-foreground",
                    )}
                  >
                    {item.icon}
                  </span>
                  <span className="truncate leading-none">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
