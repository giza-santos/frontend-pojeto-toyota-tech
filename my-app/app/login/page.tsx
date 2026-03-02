"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email:", email);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      
      {/* Container estilo web */}
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-lg shadow-sm p-10">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold">
            <span className="text-red-600">Toyota</span>
            <span className="text-black">Tech</span>
          </h1>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block text-sm text-gray-600 mb-2">
              Endereço de e-mail
            </label>
            <input
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 rounded font-semibold hover:bg-red-700 transition"
          >
            Fazer login →
          </button>

        </form>

        <p className="text-xs text-gray-500 text-center mt-6">
          Ao continuar, você concorda com os termos da plataforma.
        </p>

      </div>
    </div>
  );
}