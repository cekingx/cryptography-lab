# cryptography-lab

Latihan praktik untuk artikel [`cryptography.md`](../../try-amem/cryptography.md). Satu latihan per bagian artikel.

## Cara pakai

1. Buka `exercises/0X-*.ts`, ganti setiap `throw new Error("TODO")` dengan implementasi Anda. Petunjuk ada di komentar.
2. Jalankan test latihan itu sampai hijau:

   ```sh
   bun test 01
   ```

3. Baca output `console.log` di test. Beberapa test sengaja menampilkan angka (avalanche, waktu, ukuran) untuk diamati.

Jalankan semua: `bun test`.

## Urutan

| # | File | Artikel | Yang dipelajari |
|---|---|---|---|
| 01 | `01-hashing.ts` | 2 | SHA-256, Keccak-256, avalanche, kenapa hash cepat mudah dibongkar |
| 02 | `02-password.ts` | 2.1 | Argon2id, salt, PBKDF2, mengukur "sengaja lambat" |
| 03 | `03-mac.ts` | 3 | HMAC, verifikasi webhook constant-time |
| 04 | `04-signature.ts` | 4 | Ed25519, address Ethereum, `ecrecover` di TypeScript |
| 05 | `05-key-exchange.ts` | 5 | X25519, HKDF |
| 06 | `06-encryption.ts` | 6 | AES-GCM, IV acak, AEAD menolak data yang diubah |
| 07 | `07-mini-tls.ts` | 7 | Capstone: handshake mini yang tahan MITM (butuh 04–06 selesai) |
| 08 | `08-post-quantum.ts` | 8 | ML-KEM-768, ML-DSA-44, membandingkan ukurannya |

## Library

- API bawaan Bun: `crypto.subtle` (Web Crypto), `node:crypto`, `Bun.password`, `Bun.CryptoHasher`.
- [`@noble/*`](https://github.com/paulmillr/noble-curves) untuk yang tidak ada bawaannya: Keccak-256, secp256k1, post-quantum. Source-nya TypeScript murni dan enak dibaca jika ingin melihat isi algoritmanya.

Kode di sini untuk belajar. Untuk produksi, pakai API bawaan atau library yang sudah diaudit; jangan mengimplementasikan algoritma sendiri.
