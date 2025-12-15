import React, { useState } from "react";
import axios from "axios";
import Logo from "../../img/logo.png";
import bg from "../../img/bg.png";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setErro("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        {
          email,
          password,
        }
      );

      console.log("LOGIN OK:", response.data);

      localStorage.setItem("token", response.data.access_token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      navigate("/dashboard");

    } catch (error) {
      console.error(error);
      setErro("Email ou senha incorretos!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="h-screen w-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md shadow-2xl rounded-xl bg-black/70 p-10 backdrop-blur-sm"
      >
        <div className="flex justify-center mb-8">
          <img src={Logo} alt="Logo" className="w-48" />
        </div>

        <h2 className="text-3xl font-semibold text-white border-b-2 border-[#42a5ff] inline-block mb-10">
          Login
        </h2>

        <div className="space-y-6">
          <div>
            <label className="text-gray-300 text-sm">Email</label>
            <input
              type="email"
              className="w-full mt-1 p-4 bg-white/10 text-white rounded-full outline-none"
              placeholder="Digite seu email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-gray-300 text-sm">Senha</label>
            <input
              type="password"
              className="w-full mt-1 p-4 bg-white/10 text-white rounded-full outline-none"
              placeholder="Digite sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {erro && (
            <p className="text-red-400 text-sm text-center">{erro}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#42a5ff] text-white rounded-full uppercase font-semibold hover:bg-[#2b8fe0] transition disabled:bg-gray-500"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>

          <p className="text-gray-300 text-sm text-center">
            Não tenho conta?{" "}
            <a href="/register" className="text-[#42a5ff]">
              Cadastro
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;
