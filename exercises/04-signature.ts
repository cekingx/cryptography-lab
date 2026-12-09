// Latihan 04 — Signature: Ed25519 dan secp256k1 (artikel bagian 4)
import { secp256k1 } from "@noble/curves/secp256k1.js";
import { keccak_256 } from "@noble/hashes/sha3.js";
import { bytesToHex, hexToBytes, utf8ToBytes } from "./_utils";

// ---------- Ed25519 lewat Web Crypto ----------

/** Petunjuk: `crypto.subtle.generateKey({ name: "Ed25519" }, true, ["sign", "verify"])`. */
export function generateEd25519(): Promise<CryptoKeyPair> {
  throw new Error("TODO");
}

/** Petunjuk: `crypto.subtle.sign("Ed25519", privateKey, bytes)`; bungkus hasilnya dengan `new Uint8Array(...)`. */
export async function signEd25519(privateKey: CryptoKey, message: string): Promise<Uint8Array> {
  throw new Error("TODO");
}

/** Petunjuk: `crypto.subtle.verify("Ed25519", publicKey, signature, bytes)`. */
export function verifyEd25519(publicKey: CryptoKey, message: string, signature: Uint8Array): Promise<boolean> {
  throw new Error("TODO");
}

// ---------- secp256k1 seperti di Ethereum ----------

/**
 * Address Ethereum (huruf kecil, diawali "0x") dari private key hex.
 * Langkah:
 *   1. `secp256k1.getPublicKey(privBytes, false)` → public key 65 byte (0x04 || x || y)
 *   2. buang byte pertama (0x04), sisanya 64 byte
 *   3. `keccak_256(...)`, ambil 20 byte terakhir
 */
export function ethAddress(privateKeyHex: string): string {
  throw new Error("TODO");
}

/**
 * Tanda tangani hash 32 byte seperti wallet Ethereum, hasil 65 byte (recovery byte + r + s).
 * Petunjuk: `secp256k1.sign(hash, privBytes, { prehash: false, format: "recovered" })`.
 * `prehash: false` karena hash-nya sudah keccak_256; default noble memakai SHA-256.
 */
export function signEthHash(hash: Uint8Array, privateKeyHex: string): Uint8Array {
  throw new Error("TODO");
}

/**
 * Versi TypeScript dari `ecrecover`: dari hash + signature, kembalikan address penanda tangan.
 * Petunjuk: `secp256k1.recoverPublicKey(signature, hash, { prehash: false })` menghasilkan
 * public key *compressed* (33 byte). Ubah ke 65 byte dengan
 * `secp256k1.Point.fromBytes(pub).toBytes(false)`, lalu lanjutkan seperti `ethAddress`.
 */
export function recoverEthAddress(hash: Uint8Array, signature: Uint8Array): string {
  throw new Error("TODO");
}
