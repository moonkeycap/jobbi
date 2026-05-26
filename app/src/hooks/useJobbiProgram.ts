"use client";

import { useCallback, useEffect, useState } from "react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { Program, AnchorProvider, BN, Idl } from "@coral-xyz/anchor";
import { PublicKey, SystemProgram } from "@solana/web3.js";
import { IDL } from "@/lib/idl";
import { PROGRAM_ID, IDENTITY_SEED, CERT_SEED, SKILL_SEED, JOB_SEED, APPLICATION_SEED } from "@/lib/constants";

export function useJobbiProgram() {
  const { connection } = useConnection();
  const wallet = useWallet();
  const [program, setProgram] = useState<Program | null>(null);

  useEffect(() => {
    if (!wallet.publicKey || !wallet.signTransaction) return;

    const provider = new AnchorProvider(
      connection,
      wallet as never,
      { commitment: "confirmed" }
    );
    const idl = { ...IDL, address: PROGRAM_ID.toBase58() } as unknown as Idl;
    const prog = new Program(idl, provider);
    setProgram(prog);
  }, [connection, wallet]);

  const getIdentityPDA = useCallback(
    (authority: PublicKey) =>
      PublicKey.findProgramAddressSync(
        [Buffer.from(IDENTITY_SEED), authority.toBuffer()],
        PROGRAM_ID
      ),
    []
  );

  const getCertPDA = useCallback(
    (identityPDA: PublicKey, certCount: number) =>
      PublicKey.findProgramAddressSync(
        [
          Buffer.from(CERT_SEED),
          identityPDA.toBuffer(),
          new BN(certCount).toArrayLike(Buffer, "le", 4),
        ],
        PROGRAM_ID
      ),
    []
  );

  const getSkillPDA = useCallback(
    (identityPDA: PublicKey, skillName: string) =>
      PublicKey.findProgramAddressSync(
        [
          Buffer.from(SKILL_SEED),
          identityPDA.toBuffer(),
          Buffer.from(skillName),
        ],
        PROGRAM_ID
      ),
    []
  );

  const getJobPDA = useCallback(
    (employer: PublicKey, jobId: number) =>
      PublicKey.findProgramAddressSync(
        [
          Buffer.from(JOB_SEED),
          employer.toBuffer(),
          new BN(jobId).toArrayLike(Buffer, "le", 8),
        ],
        PROGRAM_ID
      ),
    []
  );

  const getApplicationPDA = useCallback(
    (jobPDA: PublicKey, identityPDA: PublicKey) =>
      PublicKey.findProgramAddressSync(
        [
          Buffer.from(APPLICATION_SEED),
          jobPDA.toBuffer(),
          identityPDA.toBuffer(),
        ],
        PROGRAM_ID
      ),
    []
  );

  const createIdentity = useCallback(
    async (name: string, title: string, bio: string, avatarUri: string) => {
      if (!program || !wallet.publicKey) throw new Error("Wallet not connected");

      const [identityPDA] = getIdentityPDA(wallet.publicKey);

      const tx = await program.methods
        .createIdentity(name, title, bio, avatarUri)
        .accounts({
          identity: identityPDA,
          authority: wallet.publicKey,
          systemProgram: SystemProgram.programId,
        })
        .rpc();

      return tx;
    },
    [program, wallet.publicKey, getIdentityPDA]
  );

  const updateIdentity = useCallback(
    async (
      name: string | null,
      title: string | null,
      bio: string | null,
      avatarUri: string | null
    ) => {
      if (!program || !wallet.publicKey) throw new Error("Wallet not connected");

      const [identityPDA] = getIdentityPDA(wallet.publicKey);

      const tx = await program.methods
        .updateIdentity(name, title, bio, avatarUri)
        .accounts({
          identity: identityPDA,
          authority: wallet.publicKey,
        })
        .rpc();

      return tx;
    },
    [program, wallet.publicKey, getIdentityPDA]
  );

  const fetchIdentity = useCallback(
    async (authority?: PublicKey) => {
      if (!program) return null;
      const key = authority || wallet.publicKey;
      if (!key) return null;

      const [identityPDA] = getIdentityPDA(key);

      try {
        const account = await (program.account as Record<string, { fetch: (key: PublicKey) => Promise<unknown> }>)
          .professionalIdentity.fetch(identityPDA);
        return account as {
          name: string;
          title: string;
          bio: string;
          avatarUri: string;
          credentialsCount: number;
          skillsCount: number;
        };
      } catch {
        return null;
      }
    },
    [program, wallet.publicKey, getIdentityPDA]
  );

  const issueCertification = useCallback(
    async (
      recipientWallet: PublicKey,
      title: string,
      description: string,
      metadataUri: string,
      skillTags: string[]
    ) => {
      if (!program || !wallet.publicKey) throw new Error("Wallet not connected");

      const [recipientIdentityPDA] = getIdentityPDA(recipientWallet);
      const identity = await (program.account as Record<string, { fetch: (key: PublicKey) => Promise<{ credentialsCount: number }> }>)
        .professionalIdentity.fetch(recipientIdentityPDA);
      const [certPDA] = getCertPDA(recipientIdentityPDA, identity.credentialsCount);

      const tx = await program.methods
        .issueCertification(title, description, metadataUri, skillTags)
        .accounts({
          certification: certPDA,
          recipientIdentity: recipientIdentityPDA,
          recipient: recipientWallet,
          issuer: wallet.publicKey,
          systemProgram: SystemProgram.programId,
        })
        .rpc();

      return tx;
    },
    [program, wallet.publicKey, getIdentityPDA, getCertPDA]
  );

  const createJobPosting = useCallback(
    async (
      title: string,
      description: string,
      company: string,
      requiredSkills: string[]
    ) => {
      if (!program || !wallet.publicKey) throw new Error("Wallet not connected");

      const jobId = Date.now();
      const [jobPDA] = getJobPDA(wallet.publicKey, jobId);

      const tx = await program.methods
        .createJobPosting(title, description, company, requiredSkills, new BN(jobId))
        .accounts({
          jobPosting: jobPDA,
          employer: wallet.publicKey,
          systemProgram: SystemProgram.programId,
        })
        .rpc();

      return tx;
    },
    [program, wallet.publicKey, getJobPDA]
  );

  const applyToJob = useCallback(
    async (jobPDA: PublicKey) => {
      if (!program || !wallet.publicKey) throw new Error("Wallet not connected");

      const [identityPDA] = getIdentityPDA(wallet.publicKey);
      const [applicationPDA] = getApplicationPDA(jobPDA, identityPDA);

      const tx = await program.methods
        .applyToJob()
        .accounts({
          application: applicationPDA,
          jobPosting: jobPDA,
          applicantIdentity: identityPDA,
          applicant: wallet.publicKey,
          systemProgram: SystemProgram.programId,
        })
        .rpc();

      return tx;
    },
    [program, wallet.publicKey, getIdentityPDA, getApplicationPDA]
  );

  return {
    program,
    createIdentity,
    updateIdentity,
    fetchIdentity,
    issueCertification,
    createJobPosting,
    applyToJob,
    getIdentityPDA,
    getCertPDA,
    getSkillPDA,
    getJobPDA,
  };
}
