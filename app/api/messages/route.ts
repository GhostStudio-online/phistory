import { NextRequest, NextResponse } from "next/server";
import { addMessage, findAccountByPhone, loadMessages } from "@/lib/store";

// GET — вернуть все сообщения (используется клиентом для опроса/поллинга
// вместо socket.io, который не работает в serverless-окружении Vercel)
export async function GET() {
  const messages = loadMessages();
  return NextResponse.json({ messages });
}

// POST — отправить новое сообщение (аналог socketio.on('send_message') в app.py)
export async function POST(request: NextRequest) {
  const current_user_number = request.cookies.get("current_user")?.value;
  const account = findAccountByPhone(current_user_number);

  if (!account) {
    return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const message = body?.message ? String(body.message) : "";

  if (!message.trim()) {
    return NextResponse.json({ error: "Пустое сообщение" }, { status: 400 });
  }

  const entry = addMessage(account.first_name, message);
  return NextResponse.json({ message: entry });
}
