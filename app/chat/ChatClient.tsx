"use client";

import { useEffect, useRef, useState } from "react";
import type { Message } from "@/lib/store";

export default function ChatClient({ initialMessages }: { initialMessages: Message[] }) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [text, setText] = useState("");
  const knownCount = useRef(initialMessages.length);

  // Поллинг вместо socket.io: раз в 1.5 сек забираем список сообщений.
  // На Vercel (serverless) держать постоянное WebSocket-соединение как в
  // оригинале на Flask-SocketIO нельзя, поэтому обновления сообщений — это
  // единственное, что здесь отличается от исходного проекта.
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch("/api/messages", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        const list: Message[] = data.messages || [];
        if (list.length !== knownCount.current) {
          knownCount.current = list.length;
          setMessages(list);
        }
      } catch {
        // тихо игнорируем сетевые сбои поллинга
      }
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  async function sendMessage() {
    const value = text.trim();
    if (value === "") return;

    setText("");
    const res = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: value }),
    });

    if (res.ok) {
      const data = await res.json();
      setMessages((prev) => {
        const next = [...prev, data.message];
        knownCount.current = next.length;
        return next;
      });
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      sendMessage();
    }
  }

  return (
    <div id="chat-container">
      <ul id="messages">
        {messages.map((m, i) => (
          <li className="message" key={i}>
            <span className="user">{m.user}:</span> {m.message}{" "}
            <span className="time">{m.time}</span>
          </li>
        ))}
      </ul>
      <div id="message-input">
        <input
          type="text"
          id="message"
          placeholder="Type your message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button id="send-button" onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}
