# 🟧 Jobbi — Protocolo de Identidad Laboral On-Chain

> Construyendo juntos con [Solana](https://solana.com) el protocolo de identidad profesional digital, verificable y portátil.

[![Solana](https://img.shields.io/badge/Solana-Devnet-9945FF?style=flat&logo=solana)](https://solana.com)
[![Anchor](https://img.shields.io/badge/Anchor-0.31.1-blue?style=flat)](https://anchor-lang.com)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat&logo=next.js)](https://nextjs.org)

---

## ¿Qué es Jobbi?

Jobbi es un protocolo on-chain sobre Solana para gestionar la identidad profesional de forma soberana, verificable y portátil.

### Features

| Feature | Descripción |
|---|---|
| 📜 **Certificaciones NFT** | Emite y recibe certificados digitales verificables en cadena |
| 👤 **Identidad Profesional** | Un perfil único, soberano y portátil para toda tu carrera |
| ✅ **Skills Verificadas** | Habilidades respaldadas por credenciales on-chain |
| 💼 **Matching Laboral** | Conecta talento y oportunidades con confianza y transparencia |

---

## Stack

- **Smart Contracts**: Anchor 0.31.1 (Rust) sobre Solana
- **Frontend**: Next.js 15 + TypeScript + Tailwind CSS
- **Wallet**: `@solana/wallet-adapter` (Phantom, Solflare)
- **Red**: Solana Devnet

---

## Estructura del proyecto

```
jobbi/
├── programs/jobbi/         # Smart contract Anchor (Rust)
│   └── src/
│       ├── lib.rs              # Entry point del programa
│       ├── state.rs            # Cuentas on-chain
│       ├── errors.rs           # Errores tipados
│       └── instructions/       # Instrucciones del programa
├── app/                    # Frontend Next.js
│   └── src/
│       ├── app/                # Pages (App Router)
│       ├── components/         # Componentes UI
│       ├── hooks/              # Hook useJobbiProgram
│       └── lib/                # IDL + constants
├── Anchor.toml             # Config Anchor
└── Cargo.toml              # Workspace Rust
```

---

## Instalación

### Requisitos

- Node.js 18+
- Rust + Cargo
- Solana CLI 1.18+
- Anchor CLI 0.31+

### Setup

```bash
# Smart contract
anchor build
anchor deploy --provider.cluster devnet

# Frontend
cd app
npm install
npm run dev
```

La app corre en http://localhost:3000

---

## Instrucciones del programa

| Instrucción | Descripción |
|---|---|
| `create_identity` | Crea un perfil profesional on-chain |
| `update_identity` | Actualiza nombre/título/bio/avatar |
| `issue_certification` | Emite una certificación a un destinatario |
| `revoke_certification` | Revoca una certificación previamente emitida |
| `verify_skill` | Verifica una skill con un nivel (Beginner → Expert) |
| `create_job_posting` | Publica una oferta laboral |
| `apply_to_job` | Aplica a una oferta laboral con tu identidad |
| `close_job_posting` | Cierra una oferta laboral |

---

## Roadmap

- [x] Smart contract core (identidad, certificaciones, skills, jobs)
- [x] Frontend con landing y dashboard
- [ ] Integración con Metaplex para NFTs
- [ ] Búsqueda y matching basado en credenciales
- [ ] Sistema de reputación on-chain
- [ ] Mainnet deploy

---

## Licencia

MIT

---

**El futuro del trabajo es on-chain.** Jobbi × Solana
