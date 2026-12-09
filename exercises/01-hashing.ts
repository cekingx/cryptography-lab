// Latihan 01 — Hashing (artikel bagian 2)
import { keccak_256 } from "@noble/hashes/sha3.js";
import { bytesToHex, utf8ToBytes } from "./_utils";

/** SHA-256 dari teks, dalam hex. Petunjuk: `new Bun.CryptoHasher("sha256")`. */
export function sha256Hex(text: string): string {
  throw new Error("TODO");
}

/** Keccak-256 (hash Ethereum) dari teks, dalam hex. Petunjuk: `keccak_256(bytes)`. */
export function keccak256Hex(text: string): string {
  throw new Error("TODO");
}

/**
 * Jumlah bit yang berbeda antara dua array berukuran sama.
 * Petunjuk: XOR tiap byte, lalu hitung bit 1 pada hasilnya.
 * Dipakai test untuk melihat *avalanche effect*.
 */
export function bitDiff(a: Uint8Array, b: Uint8Array): number {
  throw new Error("TODO");
}

/**
 * Bongkar PIN 4 digit ("0000"–"9999") dari hash SHA-256-nya.
 * Inilah alasan hash cepat tidak boleh dipakai untuk password.
 */
export function crackPin(targetSha256Hex: string): string {
  throw new Error("TODO");
}
