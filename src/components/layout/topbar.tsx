"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import {
  ArrowRightStartOnRectangleIcon,
  BellIcon,
  HeartPulseIcon,
  MoonIcon,
  SunIcon,
} from "@/components/icons/heroicons";
import { useAuthStore } from "@/lib/stores/authStore";
import { logout } from "@/lib/api/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ShinyText } from "@/components/reactbits/ShinyText";
import { TopPillNav } from "./sidebar";

export function Topbar() {
  const { setTheme, resolvedTheme } = useTheme();
  const user = useAuthStore((s) => s.user);

  return (
    <header className="sticky top-0 z-30 px-3 pt-[calc(0.6rem+env(safe-area-inset-top,0px))] sm:px-6 lg:px-8">
      <div className="glass-chrome mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 rounded-2xl border border-border/80 px-3 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.12)] sm:h-16 sm:px-4 dark:shadow-[0_12px_36px_-12px_rgba(0,0,0,0.5)]">
        {/* Left: Brand */}
        <Link href="/dashboard" className="pressable flex shrink-0 items-center gap-2.5 rounded-xl pr-1">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-sm">
            <HeartPulseIcon className="h-[18px] w-[18px]" />
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight text-foreground sm:text-[15px]">
              CareCircle
            </span>
            <span className="hidden items-center gap-1.5 text-[11px] font-medium text-muted-foreground sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <ShinyText text="Live Care Sync" />
            </span>
          </div>
        </Link>

        {/* Center: Floating Pill Nav on desktop */}
        <TopPillNav />

        {/* Right: Actions + User */}
        {!user ? (
          <div className="flex shrink-0 items-center gap-1.5">
            <div className="h-9 w-9 animate-pulse rounded-xl bg-muted/70" />
            <div className="h-9 w-9 animate-pulse rounded-xl bg-muted/70" />
          </div>
        ) : (
          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              className="h-9 w-9 rounded-xl text-muted-foreground"
            >
              <BellIcon className="h-[18px] w-[18px]" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle theme"
              className="h-9 w-9 rounded-xl text-muted-foreground"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            >
              {resolvedTheme === "dark" ? (
                <SunIcon className="h-[18px] w-[18px]" />
              ) : (
                <MoonIcon className="h-[18px] w-[18px]" />
              )}
            </Button>

            <Link
              href="/settings"
              className="pressable hidden items-center gap-2 rounded-xl border border-border/70 bg-secondary/50 py-1 pl-1.5 pr-2.5 transition-colors hover:bg-secondary sm:flex"
            >
              <Avatar className="h-7 w-7 ring-1 ring-border">
                <AvatarImage src={user.avatarUrl ?? undefined} alt={user.name} />
                <AvatarFallback className="text-[11px] font-semibold">
                  {user.name?.charAt(0)?.toUpperCase() ?? "?"}
                </AvatarFallback>
              </Avatar>
              <span className="max-w-[110px] truncate text-xs font-medium text-foreground">
                {user.name.split(" ")[0]}
              </span>
            </Link>

            <Button
              variant="ghost"
              size="icon"
              onClick={logout}
              aria-label="Sign out"
              className="h-9 w-9 rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
            >
              <ArrowRightStartOnRectangleIcon className="h-[18px] w-[18px]" />
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
