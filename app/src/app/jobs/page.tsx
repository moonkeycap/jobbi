"use client";

import { useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { useJobbiProgram } from "@/hooks/useJobbiProgram";

export default function JobsPage() {
  const { connected } = useWallet();
  const { createJobPosting } = useJobbiProgram();

  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    company: "",
    requiredSkills: "",
  });

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    try {
      const skills = form.requiredSkills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      await createJobPosting(
        form.title,
        form.description,
        form.company,
        skills
      );

      alert("Oferta laboral creada exitosamente!");
      setForm({ title: "", description: "", company: "", requiredSkills: "" });
    } catch (err) {
      console.error(err);
      alert("Error al crear oferta laboral");
    }
    setCreating(false);
  }

  if (!connected) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold text-white">
            Conecta tu Wallet
          </h2>
          <p className="text-gray-400">
            Necesitas conectar tu wallet para publicar ofertas laborales.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 pt-28 pb-16">
      <h1 className="mb-2 text-3xl font-bold text-white">
        Matching Laboral
      </h1>
      <p className="mb-8 text-gray-400">
        Conecta talento y oportunidades basado en credenciales verificadas on
        chain.
      </p>

      <form
        onSubmit={handleCreate}
        className="space-y-6 rounded-2xl border border-jobbi-border bg-jobbi-card p-8"
      >
        <h2 className="text-xl font-bold text-white">
          Publicar Oferta Laboral
        </h2>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Título del Puesto
          </label>
          <input
            type="text"
            maxLength={64}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-xl border border-jobbi-border bg-jobbi-dark px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-jobbi-purple"
            placeholder="Ej: Desarrollador Blockchain Senior"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Empresa
          </label>
          <input
            type="text"
            maxLength={64}
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className="w-full rounded-xl border border-jobbi-border bg-jobbi-dark px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-jobbi-purple"
            placeholder="Nombre de la empresa"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Descripción
          </label>
          <textarea
            maxLength={512}
            rows={5}
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            className="w-full rounded-xl border border-jobbi-border bg-jobbi-dark px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-jobbi-purple resize-none"
            placeholder="Describe el puesto, responsabilidades y requisitos..."
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Skills Requeridas (separadas por comas)
          </label>
          <input
            type="text"
            value={form.requiredSkills}
            onChange={(e) =>
              setForm({ ...form, requiredSkills: e.target.value })
            }
            className="w-full rounded-xl border border-jobbi-border bg-jobbi-dark px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-jobbi-purple"
            placeholder="Rust, Solana, Anchor, TypeScript"
          />
          <p className="mt-1 text-xs text-gray-500">Máximo 5 skills</p>
        </div>

        <button
          type="submit"
          disabled={creating}
          className="w-full rounded-xl bg-gradient-to-r from-jobbi-purple to-jobbi-cyan py-3 font-semibold text-white transition-transform hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {creating ? "Publicando..." : "Publicar Oferta On Chain"}
        </button>
      </form>
    </div>
  );
}
