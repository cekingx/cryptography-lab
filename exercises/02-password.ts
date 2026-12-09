// Latihan 02 — Hashing password (artikel bagian 2.1)
import { bytesToHex, utf8ToBytes } from "./_utils";

/** Hash password dengan Argon2id. Petunjuk: `Bun.password.hash(..., { algorithm })`. */
export function hashPassword(password: string): Promise<string> {
  throw new Error("TODO");
}

/** Cocokkan password dengan hash. Petunjuk: `Bun.password.verify`. */
export function verifyPassword(password: string, hash: string): Promise<boolean> {
  throw new Error("TODO");
}

/**
 * PBKDF2-HMAC-SHA256, hasil dalam hex.
 * Petunjuk (Web Crypto, dua langkah):
 *   1. `crypto.subtle.importKey("raw", passwordBytes, "PBKDF2", false, ["deriveBits"])`
 *   2. `crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations }, key, panjangDalamBIT)`
 */
export async function pbkdf2Sha256Hex(password: string, salt: string, iterations: number, lengthBytes: number): Promise<string> {
  throw new Error("TODO");
}
