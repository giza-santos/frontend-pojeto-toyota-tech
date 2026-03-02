"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, remember });
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-[350px] border border-gray-200 rounded-lg shadow-sm p-6">

        {/* Logo */}
        <h1 className="text-center text-xl font-semibold mb-6">
          <span className="text-red-600">Toyota</span>
          <span className="text-gray-800">Tech</span>
        </h1>

        {/* Botão Google */}
        <button
          className="w-full border border-gray-300 rounded py-2 text-sm flex items-center justify-center gap-2 hover:bg-gray-50 transition"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-4 h-4"
          />
          Entrar com o Google
        </button>

        {/* Separador */}
        <div className="flex items-center my-4">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="px-2 text-xs text-gray-400">OU</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="text-xs text-gray-600">
              ENDEREÇO DE E-MAIL
            </label>
            <input
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-600">
            <input
              type="checkbox"
              checked={remember}
              onChange={() => setRemember(!remember)}
              className="accent-red-600"
            />
            <span>Salvar informações</span>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-2 rounded text-sm font-semibold hover:bg-red-700 transition"
          >
            Prosseguir →
          </button>
        </form>

        {/* Rodapé */}
        <p className="text-[10px] text-center text-gray-400 mt-6">
          Suporte para assistência técnica
        </p>

      </div>
    </div>
  );
}