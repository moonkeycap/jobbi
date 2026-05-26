"use client";

import dynamic from "next/dynamic";
import { useWallet } from "@solana/wallet-adapter-react";
import Link from "next/link";

const WalletMultiButton = dynamic(
  () =>
    import("@solana/wallet-adapter-react-ui").then(
      (mod) => mod.WalletMultiButton
    ),
  { ssr: false }
);

export function Hero() {
  const { connected } = useWallet();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-jobbi-purple/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-jobbi-cyan/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <div className="mb-6 flex items-center justify-center gap-4">
          <span className="rounded-full border border-jobbi-purple/30 bg-jobbi-purple/10 px-4 py-1.5 text-sm font-medium text-jobbi-purple">
            Solana
          </span>
          <span className="text-gray-500">x</span>
          <span className="rounded-full border border-jobbi-orange/30 bg-jobbi-orange/10 px-4 py-1.5 text-sm font-medium text-jobbi-orange">
            Jobbi
          </span>
        </div>

        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-400">
          Construyendo juntos
        </p>

        <h1 className="mb-6 text-5xl font-black leading-tight tracking-tight md:text-7xl">
          <span className="gradient-text">El Protocolo</span>
          <br />
          <span className="text-white">de Identidad Laboral</span>
          <br />
          <span className="text-jobbi-cyan">On Chain</span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-400">
          En Jobbi y Solana estamos revolucionando el futuro del trabajo con{" "}
          <span className="text-jobbi-cyan">identidad profesional digital</span>
          , verificable y portátil.
        </p>

        <div className="flex items-center justify-center gap-4">
          {connected ? (
            <Link
              href="/profile"
              className="rounded-xl bg-gradient-to-r from-jobbi-purple to-jobbi-cyan px-8 py-3 font-semibold text-white transition-transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-jobbi-purple/25"
            >
              Crear Mi Identidad
            </Link>
          ) : (
            <WalletMultiButton />
          )}
        </div>
      </div>
    </section>
  );
}
