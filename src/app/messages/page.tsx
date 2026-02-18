import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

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
        select: { companyName: true },
        include: { user: { select: { name: true, email: true } } },
      },
      messages: { orderBy: { createdAt: "desc" }, take: 1 },
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="max-w-2xl">
      <Link href="/dashboard" className="text-slate-600 hover:underline text-sm mb-4 inline-block">
        ← Dashboard
      </Link>
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Messages</h1>
      <p className="text-slate-600 mb-6">Your conversations with {session.role === "BUYER" ? "suppliers" : "buyers"}.</p>

      {conversations.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-lg p-8 text-center text-slate-500">
          No conversations yet. Browse suppliers and click “Message supplier” to start.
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
                  className="block bg-white border border-slate-200 rounded-lg p-4 hover:bg-slate-50"
                >
                  <div className="font-medium text-slate-900">{other}</div>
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
