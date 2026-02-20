import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { MessageForm } from "./MessageForm";
import { ArrowLeft } from "lucide-react";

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
        select: { id: true, companyName: true, userId: true },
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
      <Link
        href="/messages"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 text-sm font-medium mb-4 transition-colors"
      >
        <ArrowLeft className="size-4" strokeWidth={1.5} />
        Inbox
      </Link>
      <h1 className="font-display text-xl font-bold text-slate-900 mb-4">
        Conversation with {otherName}
      </h1>

      <div className="flex-1 card overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {conv.messages.length === 0 ? (
            <p className="text-slate-500 text-sm text-center py-8">No messages yet. Say hello.</p>
          ) : (
            conv.messages.map((m) => {
              const isMe = m.senderId === session.id;
              return (
                <div
                  key={m.id}
                  className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                      isMe ? "bg-accent-600 text-white" : "bg-slate-100 text-slate-800"
                    }`}
                  >
                    <p className="text-sm">{m.body}</p>
                    <p className={`text-xs mt-1 ${isMe ? "text-accent-100" : "text-slate-500"}`}>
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
