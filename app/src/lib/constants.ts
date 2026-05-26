import { PublicKey } from "@solana/web3.js";

// TODO: Reemplazar con el program ID real despues de `anchor keys list`
export const PROGRAM_ID = new PublicKey(
  "AYcZfVgRXxEB6h7dzeUt1MbvEpB71LuEYMAjZNBzD4tE"
);

export const IDENTITY_SEED = "identity";
export const CERT_SEED = "cert";
export const SKILL_SEED = "skill";
export const JOB_SEED = "job";
export const APPLICATION_SEED = "application";
