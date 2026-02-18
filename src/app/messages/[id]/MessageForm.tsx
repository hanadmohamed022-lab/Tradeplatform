"use client";

import { useRouter } from "next/navigation";
import { sendMessage } from "@/app/actions/messages";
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
      className="border-t border-slate-200 p-4 flex gap-2"
    >
      <input type="hidden" name="conversationId" value={conversationId} />
      <textarea
        name="body"
        placeholder="Type a message..."
        rows={2}
        className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm resize-none focus:ring-2 focus:ring-slate-400 focus:border-slate-400"
        required
      />
      <button
        type="submit"
        className="bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700 text-sm font-medium shrink-0"
      >
        Send
      </button>
    </form>
  );
}
