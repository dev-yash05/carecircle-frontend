"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  HeartPulse,
  LayoutDashboard,
  Settings,
  Shield,
  UserCog,
  Users,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/stores/authStore";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  roles?: string[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: <LayoutDashboard className="h-[18px] w-[18px]" strokeWidth={1.6} />,
  },
  {
    label: "Patients",
    href: "/patients",
    icon: <Users className="h-[18px] w-[18px]" strokeWidth={1.6} />,
  },
  {
    label: "Team",
    href: "/team",
    icon: <UserCog className="h-[18px] w-[18px]" strokeWidth={1.6} />,
    roles: ["ADMIN", "SUPER_ADMIN"],
  },
  {
    label: "Settings",
    href: "/settings",
    icon: <Settings className="h-[18px] w-[18px]" strokeWidth={1.6} />,
  },
  {
    label: "All orgs",
    href: "/superadmin",
    icon: <Building2 className="h-[18px] w-[18px]" strokeWidth={1.6} />,
    roles: ["SUPER_ADMIN"],
  },
  {
    label: "All users",
    href: "/superadmin/users",
    icon: <Users className="h-[18px] w-[18px]" strokeWidth={1.6} />,
    roles: ["SUPER_ADMIN"],
  },
  {
    label: "Team admin",
    href: "/superadmin/team",
    icon: <Shield className="h-[18px] w-[18px]" strokeWidth={1.6} />,
    roles: ["SUPER_ADMIN"],
  },
];

function formatRole(role: string) {
  return role
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function Sidebar() {
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);

  const visibleItems = NAV_ITEMS.filter(
    (item) => !item.roles || (user && item.roles.includes(user.role)),
  );

  return (
    <aside className="hidden h-dvh w-[var(--sidebar-width)] shrink-0 flex-col border-r border-border/80 bg-card/85 lg:flex">
      {/* Brand */}
      <div className="flex h-16 items-center justify-between border-b border-border/70 px-5">
        <Link href="/dashboard" className="pressable flex items-center gap-2.5 rounded-lg">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <HeartPulse className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <div className="leading-tight">
            <span className="block text-[15px] font-semibold tracking-tight text-foreground">
              CareCircle
            </span>
            <span className="block text-[10px] font-medium text-muted-foreground">
              Family Care
            </span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav aria-label="Sidebar navigation" className="flex-1 overflow-y-auto overscroll-contain px-3 py-4">
        <p className="mb-2 px-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground/80">
          Workspace
        </p>
        <div className="space-y-1">
          {visibleItems.map((item) => {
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
                  "pressable group relative flex h-10 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors duration-150",
                  active
                    ? "bg-primary/10 text-foreground"
                    : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground",
                )}
              >
                {active ? (
                  <span
                    className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary"
                    aria-hidden="true"
                  />
                ) : null}
                <span
                  className={cn(
                    "flex w-4 shrink-0 items-center justify-center transition-colors",
                    active ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
                  )}
                >
                  {item.icon}
                </span>
                <span className="flex-1 truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* User footer */}
      {user ? (
        <div className="border-t border-border/70 p-3">
          <Link
            href="/settings"
            className="pressable flex items-center gap-3 rounded-xl border border-transparent p-2 transition-colors hover:border-border/70 hover:bg-secondary/50"
          >
            <Avatar className="h-9 w-9 ring-1 ring-border">
              <AvatarImage src={user.avatarUrl ?? undefined} alt={user.name} />
              <AvatarFallback className="text-xs font-medium">
                {user.name?.charAt(0)?.toUpperCase() ?? "?"}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">
                {user.name}
              </p>
              <div className="mt-0.5 flex items-center gap-1.5">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
                  aria-hidden="true"
                />
                <span className="truncate text-xs text-muted-foreground">
                  {formatRole(user.role)}
                </span>
              </div>
            </div>
          </Link>
        </div>
      ) : null}
    </aside>
  );
}
