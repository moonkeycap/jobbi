"use client";

import { useWallet } from "@solana/wallet-adapter-react";
import { useEffect, useState } from "react";

export function WalletDebug() {
  const { wallets } = useWallet();
  const [phantomDetected, setPhantomDetected] = useState<boolean | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const win = window as unknown as { phantom?: { solana?: { isPhantom?: boolean } } };
    setPhantomDetected(!!win.phantom?.solana?.isPhantom);
  }, []);

  if (process.env.NODE_ENV === "production") return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border border-jobbi-border bg-jobbi-card p-3 text-xs">
      <p className="mb-2 font-bold text-white">🔍 Wallet Debug</p>
      <p className="text-gray-400">
        window.phantom.solana:{" "}
        <span className={phantomDetected ? "text-green-400" : "text-red-400"}>
          {phantomDetected === null ? "checking..." : phantomDetected ? "found" : "NOT FOUND"}
        </span>
      </p>
      <p className="mt-1 text-gray-400">Adapters registrados: {wallets.length}</p>
      <ul className="mt-1 space-y-0.5 text-gray-500">
        {wallets.map((w) => (
          <li key={w.adapter.name}>
            {w.adapter.name}:{" "}
            <span
              className={
                w.readyState === "Installed"
                  ? "text-green-400"
                  : w.readyState === "Loadable"
                    ? "text-yellow-400"
                    : "text-red-400"
              }
            >
              {w.readyState}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
