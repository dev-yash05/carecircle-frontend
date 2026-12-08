"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BuildingOffice2Icon,
  Cog6ToothIcon,
  ShieldCheckIcon,
  Squares2X2Icon,
  UserGroupIcon,
  UsersIcon,
} from "@/components/icons/heroicons";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/stores/authStore";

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
    icon: <Squares2X2Icon className="h-[18px] w-[18px]" />,
  },
  {
    label: "Patients",
    href: "/patients",
    icon: <UsersIcon className="h-[18px] w-[18px]" />,
  },
  {
    label: "Team",
    href: "/team",
    icon: <UserGroupIcon className="h-[18px] w-[18px]" />,
    roles: ["ADMIN", "SUPER_ADMIN"],
  },
  {
    label: "Settings",
    href: "/settings",
    icon: <Cog6ToothIcon className="h-[18px] w-[18px]" />,
  },
  {
    label: "All orgs",
    href: "/superadmin",
    icon: <BuildingOffice2Icon className="h-[18px] w-[18px]" />,
    roles: ["SUPER_ADMIN"],
  },
  {
    label: "All users",
    href: "/superadmin/users",
    icon: <UsersIcon className="h-[18px] w-[18px]" />,
    roles: ["SUPER_ADMIN"],
  },
  {
    label: "Team admin",
    href: "/superadmin/team",
    icon: <ShieldCheckIcon className="h-[18px] w-[18px]" />,
    roles: ["SUPER_ADMIN"],
  },
];

export function TopPillNav() {
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);

  const visibleItems = NAV_ITEMS.filter(
    (item) => !item.roles || (user && item.roles.includes(user.role)),
  );

  return (
    <nav
      aria-label="Primary workspace navigation"
      className="hidden items-center gap-1 rounded-full border border-border/80 bg-secondary/65 p-1 lg:flex"
    >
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
              "pressable flex h-8 items-center gap-2 rounded-full px-3.5 text-xs font-medium transition-all duration-150",
              active
                ? "bg-card text-foreground shadow-sm ring-1 ring-border/70"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <span className={cn(active ? "text-primary" : "text-muted-foreground")}>
              {item.icon}
            </span>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
