import { NextRequest, NextResponse } from "next/server";
import { createUserAccount } from "@/lib/store";

export async function POST(request: NextRequest) {
  const formData = await request.formData();

  const first_name = String(formData.get("first_name") || "");
  const last_name = String(formData.get("last_name") || "");
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  const secret_code = String(formData.get("secret_code") || "");
  const phone_number = String(formData.get("phone_number") || "");

  const url = request.nextUrl.clone();
  url.pathname = "/register";
  url.search = "";

  if (!first_name || !last_name || !email || !password || !secret_code) {
    url.searchParams.set("error", "Все обязательные поля должны быть заполнены");
    return NextResponse.redirect(url, { status: 303 });
  }

  const user_id = createUserAccount(first_name, last_name, email, password, secret_code, phone_number);

  if (!user_id) {
    url.searchParams.set(
      "error",
      "Пользователь с таким email уже существует или неправильный секретный код"
    );
    return NextResponse.redirect(url, { status: 303 });
  }

  // После успешной регистрации перенаправляем на страницу входа
  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/login";
  loginUrl.search = "";
  return NextResponse.redirect(loginUrl, { status: 303 });
}
