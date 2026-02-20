"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Package,
  MessageSquare,
  User,
  PackageOpen,
  Shield,
  ShoppingCart,
  BarChart3,
  BadgeCheck,
  Settings,
  FileQuestion,
} from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
  roles?: ("BUYER" | "SUPPLIER" | "ADMIN")[];
}

const navItems: NavItem[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/suppliers", label: "Suppliers", icon: Building2 },
  { href: "/products", label: "Products", icon: Package },
  { href: "/messages", label: "Messages", icon: MessageSquare },
  // Supplier portal
  { href: "/dashboard/profile", label: "Profile", icon: User, roles: ["SUPPLIER"] },
  { href: "/dashboard/products", label: "Products", icon: PackageOpen, roles: ["SUPPLIER"] },
  { href: "/dashboard/inquiries", label: "Inquiries", icon: FileQuestion, roles: ["SUPPLIER"] },
  { href: "/dashboard/orders", label: "Orders", icon: ShoppingCart, roles: ["SUPPLIER"] },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3, roles: ["SUPPLIER"] },
  { href: "/dashboard/verification", label: "Verification", icon: BadgeCheck, roles: ["SUPPLIER"] },
  { href: "/dashboard/settings", label: "Settings", icon: Settings, roles: ["SUPPLIER"] },
  { href: "/dashboard/admin", label: "Admin", icon: Shield, roles: ["ADMIN"] },
];

export function DashboardNav({
  role,
}: {
  role: "BUYER" | "SUPPLIER" | "ADMIN";
}) {
  const pathname = usePathname();
  const filtered = navItems.filter(
    (item) => !item.roles || item.roles.includes(role)
  );

  return (
    <nav className="flex-1 p-4 space-y-1">
      {filtered.map(({ href, label, icon: Icon }) => {
        const isActive =
          href === pathname ||
          (href !== "/dashboard" && pathname.startsWith(href));
        return (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              isActive
                ? "bg-accent-50 text-accent-700"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <Icon className="size-4 shrink-0" strokeWidth={1.5} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
