// Latihan 06 — Encryption AES-GCM / AEAD (artikel bagian 6)
import { concatBytes, utf8ToBytes } from "./_utils";

/**
 * Enkripsi teks. Format keluaran: IV (12 byte) || ciphertext+tag.
 * - IV wajib acak dan baru tiap enkripsi: `crypto.getRandomValues(new Uint8Array(12))`.
 * - `crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, bytes)` sudah menyertakan tag 16 byte di ujung.
 */
export async function encrypt(key: CryptoKey, plaintext: string): Promise<Uint8Array> {
  throw new Error("TODO");
}

/** Kebalikan `encrypt`. Jika data atau kunci salah, `crypto.subtle.decrypt` akan melempar error. Biarkan. */
export async function decrypt(key: CryptoKey, data: Uint8Array): Promise<string> {
  throw new Error("TODO");
}
