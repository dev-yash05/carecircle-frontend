"use client";

import { Bell, LogOut, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/stores/authStore";
import { logout } from "@/lib/api/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/patients": "Patients",
  "/settings": "Settings",
  "/team": "Team",
  "/superadmin": "All organisations",
  "/superadmin/users": "All users",
  "/superadmin/team": "Team admin",
};

function getPageTitle(pathname: string): string {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  for (const [key, title] of Object.entries(PAGE_TITLES)) {
    if (pathname.startsWith(key)) return title;
  }
  return "CareCircle";
}

export function Topbar() {
  const { setTheme, resolvedTheme } = useTheme();
  const user = useAuthStore((s) => s.user);
  const pathname = usePathname();

  if (!user) return null;

  const pageTitle = getPageTitle(pathname);

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-card">
      <div className="mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-4 md:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar className="h-8 w-8 lg:hidden">
            <AvatarImage src={user.avatarUrl ?? undefined} alt={user.name} />
            <AvatarFallback className="text-xs">
              {user.name?.charAt(0)?.toUpperCase() ?? "?"}
            </AvatarFallback>
          </Avatar>

          <h1 className="truncate text-base font-medium text-foreground">
            {pageTitle}
          </h1>
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <span className="hidden pr-2 text-xs text-muted-foreground md:inline">
            {user.email}
          </span>
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            {resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
            ) : (
              <Moon className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={logout}
            aria-label="Sign out"
            className="hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.5} />
          </Button>
        </div>
      </div>
    </header>
  );
}
