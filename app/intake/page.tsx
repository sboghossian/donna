"use client";

import { useState } from "react";
import Link from "next/link";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function IntakePage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "I'm Donna. Walk me through your new client. What's the matter type? Divorce, SAPCR or custody mod, adoption, CPS defense, or other?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function send() {
    const text = input.trim();
    if (!text) return;
    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setError(null);
    setIsLoading(true);
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = (await res.json()) as {
        reply?: string;
        error?: string;
        offline?: boolean;
      };
      if (!res.ok) {
        setError(data.error ?? `HTTP ${res.status}`);
        return;
      }
      setMessages([
        ...next,
        { role: "assistant", content: data.reply ?? "(no reply)" },
      ]);
    } catch (err) {
      setError(String(err));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="mx-auto flex h-screen max-w-2xl flex-col px-4 py-6">
      <header className="mb-4 flex items-center justify-between">
        <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-900">
          ← Back
        </Link>
        <h1 className="text-lg font-semibold">Donna · Client Intake</h1>
        <Link
          href="/draft"
          className="text-sm text-zinc-500 hover:text-zinc-900"
        >
          Draft →
        </Link>
      </header>

      <div className="flex-1 overflow-y-auto rounded-xl border border-zinc-200 bg-zinc-50 p-4">
        <ul className="space-y-3">
          {messages.map((m, i) => (
            <li
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${
                  m.role === "user"
                    ? "bg-zinc-900 text-white"
                    : "bg-white text-zinc-800 border border-zinc-200"
                }`}
              >
                <pre className="whitespace-pre-wrap font-sans">{m.content}</pre>
              </div>
            </li>
          ))}
          {isLoading && (
            <li className="text-sm italic text-zinc-500">Donna is thinking…</li>
          )}
        </ul>
      </div>

      {error && (
        <div className="mt-2 rounded border border-rose-300 bg-rose-50 px-3 py-2 text-sm text-rose-800">
          {error}
        </div>
      )}

      <div className="mt-3 flex gap-2">
        <input
          className="flex-1 rounded border border-zinc-300 px-3 py-2 text-sm"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          placeholder="Answer Donna's question…"
          disabled={isLoading}
        />
        <button
          type="button"
          onClick={send}
          disabled={isLoading || !input.trim()}
          className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:bg-zinc-400"
        >
          Send
        </button>
      </div>

      <p className="mt-2 text-xs text-zinc-500">
        Donna will end with a JSON block once she has enough to populate a
        matter record. Copy that to the Draft page.
      </p>
    </main>
  );
}
