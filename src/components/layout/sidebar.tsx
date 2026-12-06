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
    icon: <LayoutDashboard className="h-4 w-4" strokeWidth={1.5} />,
  },
  {
    label: "Patients",
    href: "/patients",
    icon: <Users className="h-4 w-4" strokeWidth={1.5} />,
  },
  {
    label: "Team",
    href: "/team",
    icon: <UserCog className="h-4 w-4" strokeWidth={1.5} />,
    roles: ["ADMIN", "SUPER_ADMIN"],
  },
  {
    label: "Settings",
    href: "/settings",
    icon: <Settings className="h-4 w-4" strokeWidth={1.5} />,
  },
  {
    label: "All orgs",
    href: "/superadmin",
    icon: <Building2 className="h-4 w-4" strokeWidth={1.5} />,
    roles: ["SUPER_ADMIN"],
  },
  {
    label: "All users",
    href: "/superadmin/users",
    icon: <Users className="h-4 w-4" strokeWidth={1.5} />,
    roles: ["SUPER_ADMIN"],
  },
  {
    label: "Team admin",
    href: "/superadmin/team",
    icon: <Shield className="h-4 w-4" strokeWidth={1.5} />,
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
    <aside className="hidden h-dvh w-[var(--sidebar-width)] shrink-0 flex-col border-r border-border bg-card lg:flex">
      {/* Brand */}
      <div className="flex h-16 items-center gap-2.5 border-b border-border px-4">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <HeartPulse className="h-4 w-4" strokeWidth={1.5} />
          </span>
          <span className="text-base font-semibold tracking-tight text-foreground">
            CareCircle
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-3">
        {visibleItems.map((item) => {
          const active =
            item.href === "/superadmin"
              ? pathname === "/superadmin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex h-9 items-center gap-2.5 rounded-lg px-3 text-sm font-medium transition-colors duration-150",
                active
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
              )}
            >
              <span
                className={cn(
                  "flex w-4 shrink-0 items-center justify-center",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                {item.icon}
              </span>
              <span className="flex-1 truncate">{item.label}</span>
              {active ? (
                <span
                  className="h-1.5 w-1.5 rounded-full bg-primary"
                  aria-hidden="true"
                />
              ) : null}
            </Link>
          );
        })}
      </nav>

      {/* User footer */}
      {user ? (
        <div className="border-t border-border p-3">
          <div className="flex items-center gap-3 rounded-lg p-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.avatarUrl ?? undefined} alt={user.name} />
              <AvatarFallback className="text-xs">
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
                <span className="text-xs text-muted-foreground">
                  {formatRole(user.role)}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </aside>
  );
}
