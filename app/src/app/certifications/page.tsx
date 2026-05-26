"use client";

import { useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";
import { useJobbiProgram } from "@/hooks/useJobbiProgram";

export default function CertificationsPage() {
  const { connected } = useWallet();
  const { issueCertification } = useJobbiProgram();

  const [issuing, setIssuing] = useState(false);
  const [form, setForm] = useState({
    recipient: "",
    title: "",
    description: "",
    metadataUri: "",
    skillTags: "",
  });

  async function handleIssue(e: React.FormEvent) {
    e.preventDefault();
    setIssuing(true);
    try {
      const recipientPubkey = new PublicKey(form.recipient);
      const tags = form.skillTags
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      await issueCertification(
        recipientPubkey,
        form.title,
        form.description,
        form.metadataUri,
        tags
      );

      alert("Certificación emitida exitosamente!");
      setForm({
        recipient: "",
        title: "",
        description: "",
        metadataUri: "",
        skillTags: "",
      });
    } catch (err) {
      console.error(err);
      alert("Error al emitir certificación");
    }
    setIssuing(false);
  }

  if (!connected) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold text-white">
            Conecta tu Wallet
          </h2>
          <p className="text-gray-400">
            Necesitas conectar tu wallet para emitir certificaciones.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 pt-28 pb-16">
      <h1 className="mb-2 text-3xl font-bold text-white">
        Certificaciones NFT
      </h1>
      <p className="mb-8 text-gray-400">
        Emite certificados digitales verificables en la blockchain de Solana.
      </p>

      <form
        onSubmit={handleIssue}
        className="space-y-6 rounded-2xl border border-jobbi-border bg-jobbi-card p-8"
      >
        <h2 className="text-xl font-bold text-white">Emitir Certificación</h2>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Wallet del Destinatario
          </label>
          <input
            type="text"
            value={form.recipient}
            onChange={(e) => setForm({ ...form, recipient: e.target.value })}
            className="w-full rounded-xl border border-jobbi-border bg-jobbi-dark px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-jobbi-purple font-mono text-sm"
            placeholder="Dirección de wallet Solana del destinatario"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Título de la Certificación
          </label>
          <input
            type="text"
            maxLength={64}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-xl border border-jobbi-border bg-jobbi-dark px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-jobbi-purple"
            placeholder="Ej: Desarrollo Web Full Stack"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Descripción
          </label>
          <textarea
            maxLength={256}
            rows={3}
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            className="w-full rounded-xl border border-jobbi-border bg-jobbi-dark px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-jobbi-purple resize-none"
            placeholder="Descripción del logro o certificación..."
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Metadata URI
          </label>
          <input
            type="url"
            maxLength={200}
            value={form.metadataUri}
            onChange={(e) =>
              setForm({ ...form, metadataUri: e.target.value })
            }
            className="w-full rounded-xl border border-jobbi-border bg-jobbi-dark px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-jobbi-purple"
            placeholder="https://arweave.net/..."
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Skills (separadas por comas)
          </label>
          <input
            type="text"
            value={form.skillTags}
            onChange={(e) => setForm({ ...form, skillTags: e.target.value })}
            className="w-full rounded-xl border border-jobbi-border bg-jobbi-dark px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-jobbi-purple"
            placeholder="React, TypeScript, Solana"
          />
          <p className="mt-1 text-xs text-gray-500">Máximo 5 skills</p>
        </div>

        <button
          type="submit"
          disabled={issuing}
          className="w-full rounded-xl bg-gradient-to-r from-jobbi-purple to-jobbi-cyan py-3 font-semibold text-white transition-transform hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {issuing ? "Emitiendo..." : "Emitir Certificación On Chain"}
        </button>
      </form>
    </div>
  );
}
