import Link from "next/link";
import { PublicHeader } from "@/components/PublicHeader";
import { PageTransition } from "@/components/PageTransition";

export const dynamic = "force-dynamic";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-light-stone">
      <PublicHeader />
      <main className="flex-1 w-full">
        <PageTransition>{children}</PageTransition>
      </main>
      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Link href="/" className="font-display font-bold text-lg text-primary-navy hover:text-emerald-600 transition-colors">
              SuuqExchange
            </Link>
            <nav className="flex gap-6 text-sm text-slate-600">
              <Link href="/suppliers" className="hover:text-primary-navy transition-colors font-medium">Suppliers</Link>
              <Link href="/products" className="hover:text-primary-navy transition-colors font-medium">Products</Link>
              <Link href="/login" className="hover:text-primary-navy transition-colors font-medium">Log in</Link>
              <Link href="/register" className="hover:text-primary-navy transition-colors font-medium">Sign up</Link>
            </nav>
          </div>
          <p className="text-center sm:text-left text-slate-500 text-sm mt-6">
            SuuqExchange &copy; {new Date().getFullYear()} — Connect buyers and suppliers
          </p>
        </div>
      </footer>
    </div>
  );
}
