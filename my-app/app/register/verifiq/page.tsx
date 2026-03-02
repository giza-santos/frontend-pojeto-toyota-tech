"use client";

import { useState } from "react";

export default function VerifyPage() {
  const [code, setCode] = useState(["", "", "", ""]);

  const handleChange = (value: string, index: number) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Código:", code.join(""));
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
        <h2 className="text-sm font-medium text-gray-700 text-center mb-6">
          VERIFIQUE SEU E-MAIL
        </h2>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Inputs do código */}
          <div className="flex justify-center gap-3">
            {code.map((digit, index) => (
              <input
                key={index}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                className="w-12 h-12 text-center text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            ))}
          </div>

          {/* Botão */}
          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Verificar →
          </button>

        </form>

        {/* Rodapé */}
        <p className="text-xs text-gray-500 text-center mt-6">
          Enviamos um código para seu e-mail.
        </p>

      </div>
    </div>
  );
}