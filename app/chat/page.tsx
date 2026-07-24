import { cookies } from "next/headers";
import { loadMessages } from "@/lib/store";
import ChatClient from "./ChatClient";

export default async function ChatPage() {
  const cookieStore = await cookies();
  // current_user cookie не используется напрямую в разметке (как и в
  // оригинале current_user передавался в шаблон, но нигде не выводился),
  // но оставляем ту же логику чтения cookie, что и в app.py.
  void cookieStore.get("current_user")?.value;

  const messages = loadMessages();

  return (
    <>
      <style>{`
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            margin: 0;
            padding: 0;
        }

        #chat-container {
            max-width: 800px;
            margin: 20px auto;
            background-color: #fff;
            padding: 20px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            border-radius: 8px;
        }

        #messages {
            list-style: none;
            padding: 0;
            margin: 0;
        }

        .message {
            margin-bottom: 10px;
            padding: 10px;
            border-radius: 8px;
            background-color: #e6f7ff;
        }

        .message .user {
            font-weight: bold;
            color: #007bff;
        }

        .message .time {
            font-size: 0.8em;
            color: #888;
        }

        #message-input {
            margin-top: 20px;
        }

        #send-button {
            padding: 10px;
            background-color: #007bff;
            color: #fff;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        }

        #send-button:hover {
            background-color: #0056b3;
        }
      `}</style>
      <ChatClient initialMessages={messages} />
    </>
  );
}
