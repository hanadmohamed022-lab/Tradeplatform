import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { MessageForm } from "./MessageForm";

export default async function ConversationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getSession();
  if (!session) return null;

  const conv = await prisma.conversation.findUnique({
    where: { id },
    include: {
      buyer: { select: { id: true, name: true, email: true } },
      supplier: {
        select: { id: true, companyName: true },
        include: { user: { select: { id: true } } },
      },
      messages: {
        orderBy: { createdAt: "asc" },
        include: { sender: { select: { id: true, name: true, email: true } } },
      },
    },
  });

  if (!conv) notFound();

  const isBuyer = conv.buyerId === session.id;
  const isSupplier = conv.supplier.userId === session.id;
  if (!isBuyer && !isSupplier) notFound();

  const otherName =
    session.role === "BUYER" ? conv.supplier.companyName : conv.buyer.name || conv.buyer.email;

  return (
    <div className="max-w-2xl flex flex-col h-[calc(100vh-8rem)]">
      <Link href="/messages" className="text-slate-600 hover:underline text-sm mb-2 inline-block">
        ← Inbox
      </Link>
      <h1 className="text-xl font-bold text-slate-900 mb-4">Conversation with {otherName}</h1>

      <div className="flex-1 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {conv.messages.length === 0 ? (
            <p className="text-slate-500 text-sm">No messages yet. Say hello.</p>
          ) : (
            conv.messages.map((m) => {
              const isMe = m.senderId === session.id;
              return (
                <div
                  key={m.id}
                  className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg px-3 py-2 ${
                      isMe ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-800"
                    }`}
                  >
                    <p className="text-sm">{m.body}</p>
                    <p className={`text-xs mt-1 ${isMe ? "text-slate-300" : "text-slate-500"}`}>
                      {m.sender.name || m.sender.email} · {m.createdAt.toLocaleString()}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>
        <MessageForm conversationId={conv.id} />
      </div>
    </div>
  );
}
