"use client";

import { useRouter } from "next/navigation";
import { sendMessage } from "@/app/actions/messages";
import { Send } from "lucide-react";

export function MessageForm({ conversationId }: { conversationId: string }) {
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = (form.elements.namedItem("body") as HTMLTextAreaElement).value;
    const result = await sendMessage(conversationId, body);
    if (result?.error) {
      return;
    }
    form.reset();
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-slate-100 p-4 flex gap-2 bg-white"
    >
      <textarea
        name="body"
        placeholder="Type a message..."
        rows={2}
        className="flex-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm resize-none focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-shadow"
        required
      />
      <button
        type="submit"
        className="btn-primary inline-flex items-center gap-2 shrink-0 self-end"
      >
        <Send className="size-4" strokeWidth={2} />
        Send
      </button>
    </form>
  );
}
