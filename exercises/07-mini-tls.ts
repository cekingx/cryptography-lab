// Latihan 07 — Capstone: mini TLS (artikel bagian 7)
// Gabungkan latihan 04 (signature), 05 (key exchange + HKDF), dan 06 (dipakai oleh test).
import { concatBytes } from "./_utils";
import { generateX25519, sharedSecret, deriveAesKey } from "./05-key-exchange";

export type ServerHello = { ephemeralPub: Uint8Array; signature: Uint8Array };

// Plumbing siap pakai: ubah public key X25519 ke/dari 32 byte.
const exportPub = async (k: CryptoKey) => new Uint8Array(await crypto.subtle.exportKey("raw", k));
const importPub = (b: Uint8Array) => crypto.subtle.importKey("raw", b, { name: "X25519" }, true, []);

const INFO = "mini-tls v1";

/**
 * Sisi server. Server punya identitas jangka panjang (kunci Ed25519).
 *   1. Buat pasangan kunci X25519 *ephemeral* (baru tiap koneksi).
 *   2. transcript = clientEphemeralPub || serverEphemeralPub
 *   3. Tanda tangani transcript dengan identityPrivateKey (Ed25519).
 *   4. Hitung shared secret dengan public key client, lalu `deriveAesKey(secret, INFO)`.
 *   5. Kembalikan { hello: { ephemeralPub, signature }, key }.
 */
export async function serverHandshake(identityPrivateKey: CryptoKey, clientEphemeralPub: Uint8Array): Promise<{ hello: ServerHello; key: CryptoKey }> {
  throw new Error("TODO");
}

/**
 * Sisi client. Client sudah tahu public key identitas server (di TLS asli: lewat sertifikat).
 *   1. Susun ulang transcript yang sama.
 *   2. Verifikasi signature server. Jika tidak valid, `throw`: ini yang menggagalkan MITM.
 *   3. Hitung shared secret dan kunci AES dengan cara yang sama.
 * Pertanyaan untuk direnungkan: apa yang terjadi jika langkah 2 dilewati?
 */
export async function clientFinish(serverIdentityPublicKey: CryptoKey, clientEphemeral: CryptoKeyPair, hello: ServerHello): Promise<CryptoKey> {
  throw new Error("TODO");
}
