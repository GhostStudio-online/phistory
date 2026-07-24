// Хранилище данных мессенджера.
//
// В оригинальном Python/Flask-проекте аккаунты и сообщения хранились в файлах
// accounts.json и messages.json на диске. На Vercel файловая система доступна
// только для чтения (кроме /tmp, который не переживает холодный старт функции),
// поэтому здесь используется хранилище в памяти процесса Node.js.
// Этого достаточно, чтобы проект сразу заработал после деплоя на Vercel.
// Если нужно, чтобы данные переживали переразвертывание/холодный старт,
// смотрите README.md — там описано, как подключить Vercel KV (пара строк кода).

export interface Account {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  phone_number: string;
}

export interface Message {
  user: string;
  message: string;
  time: string;
}

// Секретный код для регистрации — как и в оригинальном app.py
export const SECRET_CODE = "875938602";

interface GlobalStore {
  accounts: Record<string, Account>;
  messages: Message[];
}

// Используем globalThis, чтобы данные не терялись между hot-reload в dev-режиме
const globalForStore = globalThis as unknown as { __messengerStore?: GlobalStore };

function getStore(): GlobalStore {
  if (!globalForStore.__messengerStore) {
    globalForStore.__messengerStore = {
      accounts: {},
      messages: [],
    };
  }
  return globalForStore.__messengerStore;
}

export function loadAccounts(): Record<string, Account> {
  return getStore().accounts;
}

export function saveAccounts(accounts: Record<string, Account>) {
  getStore().accounts = accounts;
}

export function createUserAccount(
  first_name: string,
  last_name: string,
  email: string,
  password: string,
  secret_code: string,
  phone_number: string
): string | false {
  const accounts = loadAccounts();

  // Проверка уникальности email (как в оригинале — по совпадению с ключом словаря
  // это невозможно, но сохраняем ту же проверку по факту наличия email среди аккаунтов)
  for (const acc of Object.values(accounts)) {
    if (acc.email === email) {
      return false;
    }
  }

  // Проверка правильности секретного кода
  if (secret_code !== SECRET_CODE) {
    return false;
  }

  const user_id = crypto.randomUUID();

  accounts[user_id] = {
    id: user_id,
    first_name,
    last_name,
    email,
    password,
    phone_number,
  };

  saveAccounts(accounts);
  return user_id;
}

export function findAccountForLogin(
  email: string,
  phone_number: string
): { account: Account | null; exists: boolean } {
  const accounts = loadAccounts();
  for (const acc of Object.values(accounts)) {
    if ((email && email === acc.email) || (phone_number && phone_number === acc.phone_number)) {
      return { account: acc, exists: true };
    }
  }
  return { account: null, exists: false };
}

export function findAccountByPhone(phone_number: string | undefined): Account | null {
  if (!phone_number) return null;
  const accounts = loadAccounts();
  for (const acc of Object.values(accounts)) {
    if (acc.phone_number === phone_number) {
      return acc;
    }
  }
  return null;
}

export function loadMessages(): Message[] {
  return getStore().messages;
}

export function saveMessages(messages: Message[]) {
  getStore().messages = messages;
}

export function addMessage(user: string, message: string): Message {
  const time = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const entry: Message = { user, message, time };
  const messages = loadMessages();
  messages.push(entry);
  saveMessages(messages);
  return entry;
}
