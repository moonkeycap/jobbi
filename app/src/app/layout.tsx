import type { Metadata } from "next";
import "./globals.css";
import { WalletProviderWrapper } from "@/components/providers/WalletProvider";
import { Navbar } from "@/components/Navbar";
import { WalletDebug } from "@/components/WalletDebug";

export const metadata: Metadata = {
  title: "Jobbi - Protocolo de Identidad Laboral On Chain",
  description:
    "Construyendo el protocolo de identidad profesional digital, verificable y portátil sobre Solana.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="font-sans antialiased">
        <WalletProviderWrapper>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <WalletDebug />
        </WalletProviderWrapper>
      </body>
    </html>
  );
}
