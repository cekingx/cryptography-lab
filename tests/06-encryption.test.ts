import { test, expect } from "bun:test";
import { encrypt, decrypt } from "../exercises/06-encryption";

const newKey = () => crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);

test("AES-GCM: enkripsi lalu dekripsi kembali ke teks asli", async () => {
  const key = await newKey();
  expect(await decrypt(key, await encrypt(key, "pesan rahasia"))).toBe("pesan rahasia");
});

test("format: IV 12 byte + ciphertext + tag 16 byte", async () => {
  const key = await newKey();
  const data = await encrypt(key, "abc");
  expect(data.length).toBe(12 + 3 + 16);
});

test("IV acak: teks sama, ciphertext berbeda", async () => {
  const key = await newKey();
  expect(await encrypt(key, "abc")).not.toEqual(await encrypt(key, "abc"));
});

test("AEAD: ciphertext diubah 1 bit, dekripsi gagal", async () => {
  const key = await newKey();
  const data = await encrypt(key, "transfer 10");
  data[14] ^= 1;
  expect(decrypt(key, data)).rejects.toThrow();
});

test("kunci salah, dekripsi gagal", async () => {
  const data = await encrypt(await newKey(), "abc");
  expect(decrypt(await newKey(), data)).rejects.toThrow();
});
