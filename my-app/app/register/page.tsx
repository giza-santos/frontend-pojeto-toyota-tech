"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Criar conta:", email);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">

      {/* Card Padronizado */}
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-xl shadow-sm p-8">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold">
            <span className="text-red-600">Toyota</span>
            <span className="text-black">Tech</span>
          </h1>
        </div>

        {/* Título */}
        <h2 className="text-sm font-medium text-gray-700 mb-6 text-center">
          BEM-VINDO(A)
        </h2>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block text-xs text-gray-600 mb-2">
              ENDEREÇO DE E-MAIL
            </label>
            <input
              type="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Criar conta →
          </button>

        </form>

        {/* Texto inferior */}
        <p className="text-xs text-gray-500 text-center mt-6">
          Ao criar uma conta, você concorda com nossos termos.
        </p>

      </div>
    </div>
  );
}