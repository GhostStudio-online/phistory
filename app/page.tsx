import { redirect } from "next/navigation";

// При заходе на корневой адрес перенаправляем на страницу регистрации
// (полностью повторяет поведение index() в оригинальном app.py)
export default function Home() {
  redirect("/register");
}
