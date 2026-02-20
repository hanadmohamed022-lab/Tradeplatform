import { redirect } from "next/navigation";
import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { logout } from "@/app/actions/auth";
import { DashboardNav } from "@/components/DashboardNav";
import { PageTransition } from "@/components/PageTransition";
import { LogOut } from "lucide-react";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAuth();

  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="w-60 border-r border-slate-200 bg-white flex flex-col shadow-sm">
        <div className="p-5 border-b border-slate-100">
          <Link
            href="/dashboard"
            className="font-display font-semibold text-lg text-slate-800 hover:text-accent-600 transition-colors"
          >
            SuuqExchange
          </Link>
        </div>
        <DashboardNav role={session.role} />
        <div className="p-4 border-t border-slate-100">
          <span className="block text-sm text-slate-600 truncate font-medium">{session.email}</span>
          <span className="block text-xs text-slate-400 capitalize mt-0.5">{session.role.toLowerCase()}</span>
          <form action={logout} className="mt-3">
            <button
              type="submit"
              className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition-colors"
            >
              <LogOut className="size-3.5" strokeWidth={1.5} />
              Log out
            </button>
          </form>
        </div>
      </aside>
      <main className="flex-1 p-6 overflow-auto">
        <PageTransition>{children}</PageTransition>
      </main>
    </div>
  );
}
