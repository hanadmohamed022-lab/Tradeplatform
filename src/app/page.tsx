import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <span className="font-semibold text-xl text-slate-800">SuuqBridge</span>
          <nav className="flex gap-4">
            <Link
              href="/login"
              className="text-slate-600 hover:text-slate-900"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700"
            >
              Sign up
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4 text-center">
          B2B Trade Marketplace
        </h1>
        <p className="text-slate-600 text-lg max-w-xl text-center mb-10">
          Connect with verified suppliers. List your products. Trade with confidence.
        </p>
        <div className="flex gap-4">
          <Link
            href="/register"
            className="bg-slate-800 text-white px-6 py-3 rounded-lg hover:bg-slate-700 font-medium"
          >
            Get started
          </Link>
          <Link
            href="/suppliers"
            className="border border-slate-300 text-slate-700 px-6 py-3 rounded-lg hover:bg-slate-50"
          >
            Browse suppliers
          </Link>
        </div>
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-slate-500 text-sm">
        SuuqBridge &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
