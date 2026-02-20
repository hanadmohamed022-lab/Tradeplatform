"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Package, LogIn, UserPlus } from "lucide-react";

const navLinks = [
  { href: "/suppliers", label: "Suppliers", icon: Building2 },
  { href: "/products", label: "Products", icon: Package },
  { href: "/login", label: "Log in", icon: LogIn },
];

export function PublicHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link
          href="/"
          className="font-display font-bold text-xl text-primary-navy hover:text-emerald-600 transition-colors"
        >
          SuuqExchange
        </Link>
        <nav className="flex gap-1 items-center">
          {navLinks.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-600 hover:text-primary-navy hover:bg-slate-100"
                }`}
              >
                <Icon className="size-4" strokeWidth={1.5} />
                {label}
              </Link>
            );
          })}
          <Link
            href="/register"
            className="flex items-center gap-2 ml-2 btn-primary text-sm"
          >
            <UserPlus className="size-4" strokeWidth={1.5} />
            Sign up
          </Link>
        </nav>
      </div>
    </header>
  );
}
