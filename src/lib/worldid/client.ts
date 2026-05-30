export type WorldIdVerification = {
  nullifier_hash: string;
};

export async function verifyWorldId(): Promise<WorldIdVerification> {
  // TODO: replace with real IDKit integration once backend verification is finalized.
  return { nullifier_hash: "mock-nullifier" };
}
