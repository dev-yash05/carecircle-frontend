"use client";

import { Bell, LogOut, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/stores/authStore";
import { logout } from "@/lib/api/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const PAGE_TITLES: Array<{ prefix: string; title: string; subtitle?: string }> = [
  { prefix: "/dashboard", title: "Dashboard", subtitle: "Daily care overview" },
  { prefix: "/patients/", title: "Patient Care", subtitle: "Medications, vitals & history" },
  { prefix: "/patients", title: "Patients", subtitle: "Family care profiles" },
  { prefix: "/team", title: "Team", subtitle: "Caregivers & permissions" },
  { prefix: "/settings", title: "Settings", subtitle: "Account & preferences" },
  { prefix: "/superadmin/users", title: "All users" },
  { prefix: "/superadmin/team", title: "Team admin" },
  { prefix: "/superadmin", title: "All organisations" },
];

function getPageMeta(pathname: string): { title: string; subtitle?: string } {
  for (const entry of PAGE_TITLES) {
    if (pathname === entry.prefix || pathname.startsWith(entry.prefix)) {
      return { title: entry.title, subtitle: entry.subtitle };
    }
  }
  return { title: "CareCircle" };
}

export function Topbar() {
  const { setTheme, resolvedTheme } = useTheme();
  const user = useAuthStore((s) => s.user);
  const pathname = usePathname();
  const { title, subtitle } = getPageMeta(pathname);

  if (!user) {
    return (
      <header className="glass-chrome sticky top-0 z-20 border-b border-border/75 pt-[env(safe-area-inset-top,0px)]">
        <div className="mx-auto flex h-14 max-w-screen-2xl items-center justify-between gap-2 px-4 sm:h-16 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="h-8 w-8 shrink-0 animate-pulse rounded-full bg-muted lg:hidden" />
            <div className="min-w-0">
              <h1 className="truncate text-[15px] font-semibold tracking-tight text-foreground sm:text-base">
                {title}
              </h1>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <div className="h-9 w-9 animate-pulse rounded-xl bg-muted/60" />
            <div className="h-9 w-9 animate-pulse rounded-xl bg-muted/60" />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="glass-chrome sticky top-0 z-20 border-b border-border/75 pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto flex h-14 max-w-screen-2xl items-center justify-between gap-2 px-4 sm:h-16 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar className="h-8 w-8 ring-1 ring-border lg:hidden">
            <AvatarImage src={user.avatarUrl ?? undefined} alt={user.name} />
            <AvatarFallback className="text-xs font-medium">
              {user.name?.charAt(0)?.toUpperCase() ?? "?"}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <h1 className="truncate text-[15px] font-semibold tracking-tight text-foreground sm:text-base">
              {title}
            </h1>
            {subtitle ? (
              <p className="hidden truncate text-xs text-muted-foreground sm:block">
                {subtitle}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <span className="hidden pr-2 text-xs text-muted-foreground md:inline">
            {user.email}
          </span>
          <Button variant="ghost" size="icon" aria-label="Notifications" className="text-muted-foreground">
            <Bell className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            className="text-muted-foreground"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            {resolvedTheme === "dark" ? (
              <Sun className="h-[18px] w-[18px]" strokeWidth={1.6} />
            ) : (
              <Moon className="h-[18px] w-[18px]" strokeWidth={1.6} />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={logout}
            aria-label="Sign out"
            className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </Button>
        </div>
      </div>
    </header>
  );
}
