export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <>
      <style>{`
        body {
            font-family: 'Arial', sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }

        form {
            width: 300px;
            padding: 20px;
            border: 1px solid #ccc;
            border-radius: 5px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }

        label {
            display: block;
            margin-bottom: 10px;
        }

        input {
            width: 100%;
            padding: 8px;
            margin-bottom: 15px;
            box-sizing: border-box;
        }

        .error-message {
            color: red;
            margin-bottom: 15px;
        }

        input[type="submit"] {
            background-color: #4caf50;
            color: white;
            cursor: pointer;
        }

        input[type="submit"]:hover {
            background-color: #45a049;
        }

        .success-message {
            color: #4caf50;
            margin-top: 15px;
        }

        .login-link {
            color: blue;
            cursor: pointer;
            text-decoration: underline;
        }
      `}</style>
      <form action="/api/register" method="post">
        <h1>Регистрация</h1>

        <label htmlFor="first_name">Имя:</label>
        <input type="text" name="first_name" required />

        <label htmlFor="last_name">Фамилия:</label>
        <input type="text" name="last_name" required />

        <label htmlFor="phone_number">Номер телефона:</label>
        <input type="tel" name="phone_number" required />

        <label htmlFor="email">Почта:</label>
        <input type="email" name="email" required />

        <label htmlFor="password">Пароль:</label>
        <input type="password" name="password" required />

        <label htmlFor="secret_code">Секретный код:</label>
        <input type="text" name="secret_code" required />

        <input type="submit" value="Зарегистрироваться" />

        <p>
          У вас уже есть аккаунт? Тогда{" "}
          <a className="login-link" href="/login">
            войдите
          </a>
        </p>

        {error && <p className="error-message">{error}</p>}
      </form>
    </>
  );
}
