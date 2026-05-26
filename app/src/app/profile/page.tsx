"use client";

import { useState, useEffect } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { useJobbiProgram } from "@/hooks/useJobbiProgram";

export default function ProfilePage() {
  const { publicKey, connected } = useWallet();
  const { createIdentity, updateIdentity, fetchIdentity } = useJobbiProgram();

  const [identity, setIdentity] = useState<{
    name: string;
    title: string;
    bio: string;
    avatarUri: string;
    credentialsCount: number;
    skillsCount: number;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    title: "",
    bio: "",
    avatarUri: "",
  });

  useEffect(() => {
    if (!connected) return;
    loadIdentity();
  }, [connected, publicKey]);

  async function loadIdentity() {
    setLoading(true);
    try {
      const data = await fetchIdentity();
      if (data) {
        setIdentity(data as typeof identity);
        setForm({
          name: data.name,
          title: data.title,
          bio: data.bio,
          avatarUri: data.avatarUri,
        });
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      if (identity) {
        await updateIdentity(form.name, form.title, form.bio, form.avatarUri);
      } else {
        await createIdentity(form.name, form.title, form.bio, form.avatarUri);
      }
      await loadIdentity();
    } catch (err) {
      console.error(err);
      alert("Error al guardar la identidad");
    }
    setSaving(false);
  }

  if (!connected) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold text-white">
            Conecta tu Wallet
          </h2>
          <p className="text-gray-400">
            Necesitas conectar tu wallet de Solana para crear tu identidad
            profesional.
          </p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-jobbi-purple border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 pt-28 pb-16">
      <h1 className="mb-2 text-3xl font-bold text-white">
        {identity ? "Mi Identidad Profesional" : "Crear Identidad"}
      </h1>
      <p className="mb-8 text-gray-400">
        {identity
          ? "Tu perfil soberano y portátil en la blockchain de Solana."
          : "Crea tu perfil único, verificable y portátil on chain."}
      </p>

      {identity && (
        <div className="mb-8 grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-jobbi-border bg-jobbi-card p-4">
            <p className="text-sm text-gray-400">Certificaciones</p>
            <p className="text-2xl font-bold text-jobbi-purple">
              {identity.credentialsCount}
            </p>
          </div>
          <div className="rounded-xl border border-jobbi-border bg-jobbi-card p-4">
            <p className="text-sm text-gray-400">Skills Verificadas</p>
            <p className="text-2xl font-bold text-jobbi-cyan">
              {identity.skillsCount}
            </p>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-jobbi-border bg-jobbi-card p-8"
      >
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Nombre
          </label>
          <input
            type="text"
            maxLength={64}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-jobbi-border bg-jobbi-dark px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-jobbi-purple"
            placeholder="Tu nombre completo"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Título Profesional
          </label>
          <input
            type="text"
            maxLength={64}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-xl border border-jobbi-border bg-jobbi-dark px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-jobbi-purple"
            placeholder="Ej: Senior Developer, Diseñador UX..."
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Bio
          </label>
          <textarea
            maxLength={256}
            rows={4}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            className="w-full rounded-xl border border-jobbi-border bg-jobbi-dark px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-jobbi-purple resize-none"
            placeholder="Cuéntanos sobre ti y tu experiencia..."
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Avatar URI
          </label>
          <input
            type="url"
            maxLength={200}
            value={form.avatarUri}
            onChange={(e) => setForm({ ...form, avatarUri: e.target.value })}
            className="w-full rounded-xl border border-jobbi-border bg-jobbi-dark px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-jobbi-purple"
            placeholder="https://arweave.net/..."
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-xl bg-gradient-to-r from-jobbi-purple to-jobbi-cyan py-3 font-semibold text-white transition-transform hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {saving
            ? "Guardando..."
            : identity
              ? "Actualizar Identidad"
              : "Crear Identidad On Chain"}
        </button>
      </form>

      {publicKey && (
        <p className="mt-4 text-center text-xs text-gray-500">
          Wallet: {publicKey.toBase58().slice(0, 8)}...
          {publicKey.toBase58().slice(-8)}
        </p>
      )}
    </div>
  );
}
