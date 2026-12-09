// Latihan 08 — Post-quantum: ML-KEM dan ML-DSA (artikel bagian 8)
import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";
import { ml_dsa44 } from "@noble/post-quantum/ml-dsa.js";
import { utf8ToBytes } from "./_utils";

/**
 * KEM bekerja beda dari X25519: Bob "membungkus" secret untuk Alice.
 *   1. Alice: `ml_kem768.keygen()` → { publicKey, secretKey }
 *   2. Bob:   `ml_kem768.encapsulate(alice.publicKey)` → { cipherText, sharedSecret }
 *   3. Alice: `ml_kem768.decapsulate(cipherText, alice.secretKey)` → sharedSecret
 */
export function mlKemExchange(): { aliceShared: Uint8Array; bobShared: Uint8Array; publicKeyBytes: number; cipherTextBytes: number } {
  throw new Error("TODO");
}

/**
 * Tanda tangani `message` dengan ML-DSA-44, lalu verifikasi pesan asli dan pesan yang diubah (`message + "!"`).
 * Petunjuk: `ml_dsa44.keygen()`, `ml_dsa44.sign(msg, secretKey)`, `ml_dsa44.verify(sig, msg, publicKey)`.
 */
export function mlDsaSignVerify(message: string): { valid: boolean; tamperedValid: boolean; signatureBytes: number } {
  throw new Error("TODO");
}
