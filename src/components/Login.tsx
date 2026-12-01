import { saveToken } from "@/lib/token";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { type FormEvent } from "react";

const api = "https://test-swagger-2ph6.onrender.com";

type LoginData = {
  email: string;
  password: string;
};

const Login = () => {
  const navigate = useNavigate();

  async function LoginFn(obj: LoginData) {
  try {
    const { data } = await axios.post(api + "/auth/login", obj);

    if (data.token) {
      saveToken(data.token);
      localStorage.setItem("role", data.user.role);

      navigate(data.user.role === "admin" ? "/admin" : "/");
    }
  } catch (error) {
    console.log(error);
  }
}

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    let obj = {
      email: e.currentTarget.email.value,
      password: e.currentTarget.password.value,
    };

    LoginFn(obj);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-5 rounded-2xl bg-white p-8 shadow-xl"
      >
        <h1 className="text-center text-3xl font-bold text-gray-800">
          Welcome Back
        </h1>

        <p className="text-center text-sm text-gray-500">
          Login to your account
        </p>

        <input type="email" placeholder="Email" name="email" className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <input type="password" placeholder="Password" name="password" className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <button type="submit" className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-95"
        >
          Submit
        </button>
      </form>
    </div>
  )
}

export default Login