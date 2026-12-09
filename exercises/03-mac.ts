// Latihan 03 — MAC / HMAC (artikel bagian 3)
import { timingSafeEqual } from "node:crypto";
import { bytesToHex, hexToBytes, utf8ToBytes } from "./_utils";

/**
 * HMAC-SHA256, hasil dalam hex.
 * Petunjuk: `importKey("raw", keyBytes, { name: "HMAC", hash: "SHA-256" }, false, ["sign"])`,
 * lalu `crypto.subtle.sign("HMAC", key, messageBytes)`.
 */
export async function hmacSha256Hex(key: string, message: string): Promise<string> {
  throw new Error("TODO");
}

/**
 * Verifikasi signature webhook (seperti GitHub/Stripe).
 * - Hitung HMAC yang seharusnya, lalu bandingkan dengan `timingSafeEqual`, jangan `===`.
 * - `timingSafeEqual` melempar error jika panjangnya beda: tangani dan kembalikan false.
 * - `signatureHex` dari luar bisa bukan hex yang valid: kembalikan false juga.
 */
export async function verifyWebhook(secret: string, body: string, signatureHex: string): Promise<boolean> {
  throw new Error("TODO");
}
