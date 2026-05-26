"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useWallet } from "@solana/wallet-adapter-react";

const WalletMultiButton = dynamic(
  () =>
    import("@solana/wallet-adapter-react-ui").then(
      (mod) => mod.WalletMultiButton
    ),
  { ssr: false }
);

export function Navbar() {
  const { connected } = useWallet();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-jobbi-border bg-jobbi-dark/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-jobbi-orange font-bold text-white text-lg">
            J
          </div>
          <span className="text-xl font-bold text-white">jobbi</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {connected && (
            <>
              <Link
                href="/profile"
                className="text-sm text-gray-400 transition-colors hover:text-white"
              >
                Mi Identidad
              </Link>
              <Link
                href="/certifications"
                className="text-sm text-gray-400 transition-colors hover:text-white"
              >
                Certificaciones
              </Link>
              <Link
                href="/jobs"
                className="text-sm text-gray-400 transition-colors hover:text-white"
              >
                Empleos
              </Link>
            </>
          )}
        </div>

        <WalletMultiButton />
      </div>
    </nav>
  );
}
