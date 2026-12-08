"use client";

import { usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/stores/authStore";
import { Dock } from "@/components/reactbits/Dock";
import { NAV_ITEMS } from "./sidebar";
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
  })
    .slice(0, 4)
    .map((item) => ({
      ...item,
      active:
        item.href === "/superadmin"
          ? pathname === "/superadmin"
          : pathname.startsWith(item.href),
    }));

  return (
    <div className="relative flex min-h-dvh flex-col bg-background">
      {/* Subtle ambient dot-grid canvas */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none fixed inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_85%)]"
      />

      <Topbar />

      <main className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-4 pb-[calc(6.25rem+env(safe-area-inset-bottom,0px))] pt-5 sm:px-6 lg:px-8 lg:pb-12 lg:pt-7">
        {children}
      </main>

      <Dock items={mobileItems} />
    </div>
  );
}
