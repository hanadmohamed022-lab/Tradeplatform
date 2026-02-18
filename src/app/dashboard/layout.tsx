import { redirect } from "next/navigation";
import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { logout } from "@/app/actions/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAuth();

  return (
    <div className="min-h-screen flex">
      <aside className="w-56 border-r border-slate-200 bg-white flex flex-col">
        <div className="p-4 border-b border-slate-200">
          <Link href="/dashboard" className="font-semibold text-slate-800">
            SuuqBridge
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <Link
            href="/dashboard"
            className="block px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100"
          >
            Dashboard
          </Link>
          <Link
            href="/suppliers"
            className="block px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100"
          >
            Suppliers
          </Link>
          <Link
            href="/products"
            className="block px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100"
          >
            Products
          </Link>
          <Link
            href="/messages"
            className="block px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100"
          >
            Messages
          </Link>
          {session.role === "SUPPLIER" && (
            <>
              <Link
                href="/dashboard/supplier-profile"
                className="block px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100"
              >
                My profile
              </Link>
              <Link
                href="/dashboard/products"
                className="block px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100"
              >
                My products
              </Link>
            </>
          )}
          {session.role === "ADMIN" && (
            <Link
              href="/dashboard/admin"
              className="block px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100"
            >
              Admin
            </Link>
          )}
        </nav>
        <div className="p-4 border-t border-slate-200">
          <span className="block text-sm text-slate-500 truncate">{session.email}</span>
          <span className="block text-xs text-slate-400 capitalize">{session.role.toLowerCase()}</span>
          <form action={logout} className="mt-2">
            <button type="submit" className="text-sm text-slate-600 hover:text-slate-900">
              Log out
            </button>
          </form>
        </div>
      </aside>
      <main className="flex-1 bg-slate-50 p-6 overflow-auto">{children}</main>
    </div>
  );
}
