import { NextRequest, NextResponse } from "next/server";
import { findAccountForLogin } from "@/lib/store";

export async function POST(request: NextRequest) {
  const formData = await request.formData();

  const email = String(formData.get("email") || "");
  const phone_number = String(formData.get("phone_number") || "");
  const password = String(formData.get("password") || "");

  const url = request.nextUrl.clone();
  url.pathname = "/login";
  url.search = "";

  const { account, exists } = findAccountForLogin(email, phone_number);

  if (exists && account && password === account.password) {
    const chatUrl = request.nextUrl.clone();
    chatUrl.pathname = "/chat";
    chatUrl.search = "";
    const response = NextResponse.redirect(chatUrl, { status: 303 });
    // Установка cookie с номером телефона пользователя (как в оригинале)
    response.cookies.set("current_user", account.phone_number, {
      path: "/",
      httpOnly: false,
      sameSite: "lax",
    });
    return response;
  }

  if (!exists) {
    url.searchParams.set("error", "Аккаунт не найден");
    return NextResponse.redirect(url, { status: 303 });
  }

  url.searchParams.set("error", "Неправильный пароль");
  return NextResponse.redirect(url, { status: 303 });
}
