import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ArrowLeft } from "lucide-react";

export default async function MessagesInboxPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const conversations = await prisma.conversation.findMany({
    where:
      session.role === "BUYER"
        ? { buyerId: session.id }
        : { supplier: { userId: session.id } },
    include: {
      buyer: { select: { name: true, email: true } },
      supplier: {
        select: {
          companyName: true,
          user: { select: { name: true, email: true } },
        },
      },
      messages: { orderBy: { createdAt: "desc" }, take: 1 },
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="max-w-2xl">
      <Link
        href="/dashboard"
        className="md:hidden inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 text-sm font-medium mb-6 transition-colors"
      >
        <ArrowLeft className="size-4" strokeWidth={1.5} />
        Back to dashboard
      </Link>
      <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">Messages</h1>
      <p className="text-slate-600 mb-8">
        Your conversations with {session.role === "BUYER" ? "suppliers" : "buyers"}.
      </p>

      {conversations.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 py-16 px-6 text-center">
          <p className="text-slate-600 font-medium">No conversations yet</p>
          <p className="text-slate-500 text-sm mt-1">
            Browse suppliers and click “Message supplier” to start.
          </p>
        </div>
      ) : (
        <ul className="space-y-2">
          {conversations.map((c) => {
            const other =
              session.role === "BUYER"
                ? c.supplier.companyName
                : c.buyer.name || c.buyer.email;
            const last = c.messages[0];
            return (
              <li key={c.id}>
                <Link
                  href={`/messages/${c.id}`}
                  className="block card p-4 group"
                >
                  <div className="font-medium text-slate-900 group-hover:text-accent-600 transition-colors">
                    {other}
                  </div>
                  {last && (
                    <p className="text-sm text-slate-500 mt-0.5 line-clamp-1">
                      {last.body}
                    </p>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
