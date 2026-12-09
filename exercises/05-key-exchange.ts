// Latihan 05 — Key exchange X25519 + HKDF (artikel bagian 5)
import { utf8ToBytes } from "./_utils";

/** Petunjuk: `crypto.subtle.generateKey({ name: "X25519" }, true, ["deriveBits"])`. */
export function generateX25519(): Promise<CryptoKeyPair> {
  throw new Error("TODO");
}

/**
 * Shared secret 32 byte.
 * Petunjuk: `crypto.subtle.deriveBits({ name: "X25519", public: theirPublicKey }, myPrivateKey, 256)`.
 */
export async function sharedSecret(myPrivateKey: CryptoKey, theirPublicKey: CryptoKey): Promise<Uint8Array> {
  throw new Error("TODO");
}

/**
 * Olah secret menjadi kunci AES-GCM 256-bit dengan HKDF-SHA256 (salt kosong, `info` sebagai label).
 * Petunjuk:
 *   1. `importKey("raw", secret, "HKDF", false, ["deriveKey"])`
 *   2. `deriveKey({ name: "HKDF", hash: "SHA-256", salt, info }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"])`
 */
export async function deriveAesKey(secret: Uint8Array, info: string): Promise<CryptoKey> {
  throw new Error("TODO");
}
